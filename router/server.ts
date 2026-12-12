#!/usr/bin/env bun
/**
 * Nebius Customer Zero — 3-Tier Hybrid AI OpenAI-Compatible Router + Prometheus Exporter
 *
 * Tier 0 (Sovereign Local): hex (https://hex.tail0940f.ts.net/v1) — $0 egress, PII hard-locked
 * Tier 1 (Serverless Burst): Nebius Token Factory (api.tokenfactory.nebius.com) — parked unless key set
 * Tier 2 (Dedicated Silicon): Nebius MK8s H200 vLLM (NEBIUS_VLLM_URL) — 141 GB HBM3e
 *
 * Exposes:
 *   POST /v1/chat/completions  (OpenAI-compatible)
 *   GET  /v1/models
 *   GET  /metrics              (Prometheus exposition format for grafana.nixfred.com)
 *   GET  /health               (JSON status + real probed tier health + live counters)
 */

const PORT = Number(process.env.ROUTER_PORT ?? 8788);
const BIND = process.env.ROUTER_BIND ?? "127.0.0.1";
const UPSTREAM_TIMEOUT_MS = Number(process.env.UPSTREAM_TIMEOUT_MS ?? 45_000);
const PROBE_INTERVAL_MS = Number(process.env.PROBE_INTERVAL_MS ?? 15_000);

const HEX_BASE_URL = (process.env.HEX_BASE_URL ?? "https://hex.tail0940f.ts.net/v1").replace(/\/$/, "");
const HEX_DEFAULT_MODEL = process.env.HEX_DEFAULT_MODEL ?? "gemma4:26b-a4b-it-qat";

const NEBIUS_VLLM_URL = (process.env.NEBIUS_VLLM_URL ?? "").replace(/\/$/, "");
const NEBIUS_VLLM_MODEL = process.env.NEBIUS_VLLM_MODEL ?? "Qwen/Qwen2.5-32B-Instruct-AWQ";

const TOKEN_FACTORY_URL = (process.env.NEBIUS_TOKEN_FACTORY_URL ?? "https://api.tokenfactory.nebius.com/v1").replace(/\/$/, "");
const TOKEN_FACTORY_KEY = process.env.NEBIUS_TOKEN_FACTORY_KEY ?? "";
const TOKEN_FACTORY_MODEL = process.env.NEBIUS_TOKEN_FACTORY_MODEL ?? "meta-llama/Meta-Llama-3.1-70B-Instruct";

// Regex PII / sensitivity detector — forces Tier 0 (local hex) with zero cloud egress.
// Credit card regex requires 4x4 grouping (spaces or hyphens) to avoid matching Unix ms timestamps.
const PII_PATTERNS: Array<{ name: string; re: RegExp }> = [
  { name: "ssn", re: /\b\d{3}-\d{2}-\d{4}\b/ },
  { name: "credit_card", re: /\b(?:\d{4}[ -]){3}\d{4}\b/ },
  { name: "email", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/ },
  { name: "regulated_tag", re: /\b(PII|PHI|HIPAA|CONFIDENTIAL|PATIENT[_ ]ID|SSN)\b/i },
];

type Tier = "tier0_hex_local" | "tier1_token_factory" | "tier2_nebius_h200";

interface MetricsState {
  tierUp: Record<Tier, number>;
  requests: Record<string, number>;
  latencySumMs: Record<Tier, number>;
  latencyCount: Record<Tier, number>;
  tokensIn: Record<Tier, number>;
  tokensOut: Record<Tier, number>;
  estCostUsd: Record<Tier, number>;
  piiBlockedEgress: number;
  startedAt: number;
  lastProbeAt: string | null;
}

const metrics: MetricsState = {
  tierUp: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  requests: {},
  latencySumMs: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  latencyCount: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  tokensIn: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  tokensOut: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  estCostUsd: { tier0_hex_local: 0, tier1_token_factory: 0, tier2_nebius_h200: 0 },
  piiBlockedEgress: 0,
  startedAt: Date.now(),
  lastProbeAt: null,
};

async function probeUrl(url: string, headers?: Record<string, string>): Promise<number> {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(5_000),
    });
    return resp.ok ? 1 : 0;
  } catch {
    return 0;
  }
}

async function runHealthProbes() {
  const hexUp = await probeUrl(`${HEX_BASE_URL}/models`);
  const tfUp = TOKEN_FACTORY_KEY
    ? await probeUrl(`${TOKEN_FACTORY_URL}/models`, { authorization: `Bearer ${TOKEN_FACTORY_KEY}` })
    : 0;
  const h200HealthUrl = NEBIUS_VLLM_URL ? `${NEBIUS_VLLM_URL.replace(/\/v1$/, "")}/health` : "";
  const h200Up = h200HealthUrl ? await probeUrl(h200HealthUrl) : 0;

  metrics.tierUp.tier0_hex_local = hexUp;
  metrics.tierUp.tier1_token_factory = tfUp;
  metrics.tierUp.tier2_nebius_h200 = h200Up;
  metrics.lastProbeAt = new Date().toISOString();
}

function incRequest(tier: Tier, reason: string, status: number) {
  const key = `${tier}|${reason}|${status}`;
  metrics.requests[key] = (metrics.requests[key] ?? 0) + 1;
}

function detectPii(text: string): string | null {
  for (const p of PII_PATTERNS) {
    if (p.re.test(text)) return p.name;
  }
  return null;
}

function decideTier(
  req: Request,
  body: any,
): { tier: Tier; reason: string; upstreamUrl: string; model: string; authHeader?: string; piiBlocked: boolean } {
  const sensitivity = (req.headers.get("x-nixnet-sensitivity") ?? "").toLowerCase();
  const requestedTier = (req.headers.get("x-nixnet-tier") ?? "").toLowerCase();

  const messagesText = Array.isArray(body?.messages)
    ? body.messages.map((m: any) => (typeof m?.content === "string" ? m.content : JSON.stringify(m?.content ?? ""))).join("\n")
    : "";

  const piiHit = detectPii(messagesText);
  if (sensitivity === "high" || sensitivity === "pii" || piiHit) {
    return {
      tier: "tier0_hex_local",
      reason: piiHit ? `pii_hard_lock_${piiHit}` : "sensitivity_header_hard_lock",
      upstreamUrl: `${HEX_BASE_URL}/chat/completions`,
      model: body?.model && !String(body.model).startsWith("nebius/") ? body.model : HEX_DEFAULT_MODEL,
      piiBlocked: true,
    };
  }

  const wantsBurst = requestedTier === "burst" || requestedTier === "tier1";
  const wantsH200 = requestedTier === "h200" || requestedTier === "tier2";

  if (wantsBurst && TOKEN_FACTORY_KEY) {
    return {
      tier: "tier1_token_factory",
      reason: "token_factory_burst",
      upstreamUrl: `${TOKEN_FACTORY_URL}/chat/completions`,
      model: TOKEN_FACTORY_MODEL,
      authHeader: `Bearer ${TOKEN_FACTORY_KEY}`,
      piiBlocked: false,
    };
  }

  if ((wantsH200 || (!wantsBurst && messagesText.length > 2400)) && NEBIUS_VLLM_URL) {
    return {
      tier: "tier2_nebius_h200",
      reason: wantsH200 ? "explicit_h200_tier" : "sustained_context_to_h200",
      upstreamUrl: `${NEBIUS_VLLM_URL}/chat/completions`,
      model: NEBIUS_VLLM_MODEL,
      piiBlocked: false,
    };
  }

  return {
    tier: "tier0_hex_local",
    reason: NEBIUS_VLLM_URL ? "default_local_first" : "local_default_h200_standby",
    upstreamUrl: `${HEX_BASE_URL}/chat/completions`,
    model: body?.model && !String(body.model).startsWith("nebius/") ? body.model : HEX_DEFAULT_MODEL,
    piiBlocked: false,
  };
}

function renderPrometheus(): string {
  const lines: string[] = [
    "# HELP customer_zero_tier_up Real probed reachability of each inference tier (1=healthy, 0=offline/parked/standby)",
    "# TYPE customer_zero_tier_up gauge",
    `customer_zero_tier_up{tier="tier0_hex_local"} ${metrics.tierUp.tier0_hex_local}`,
    `customer_zero_tier_up{tier="tier1_token_factory"} ${metrics.tierUp.tier1_token_factory}`,
    `customer_zero_tier_up{tier="tier2_nebius_h200"} ${metrics.tierUp.tier2_nebius_h200}`,
    "",
    "# HELP customer_zero_pii_blocked_egress_total Prompts hard-locked to local hex due to PII or sensitivity policy",
    "# TYPE customer_zero_pii_blocked_egress_total counter",
    `customer_zero_pii_blocked_egress_total ${metrics.piiBlockedEgress}`,
    "",
    "# HELP customer_zero_requests_total Total OpenAI-compatible inference requests by tier, reason, and HTTP status",
    "# TYPE customer_zero_requests_total counter",
  ];

  for (const [key, count] of Object.entries(metrics.requests)) {
    const [tier, reason, status] = key.split("|");
    lines.push(`customer_zero_requests_total{tier="${tier}",reason="${reason}",status="${status}"} ${count}`);
  }

  lines.push(
    "",
    "# HELP customer_zero_latency_ms_sum Sum of end-to-end inference latency in milliseconds",
    "# TYPE customer_zero_latency_ms_sum counter",
  );
  for (const t of ["tier0_hex_local", "tier1_token_factory", "tier2_nebius_h200"] as Tier[]) {
    lines.push(`customer_zero_latency_ms_sum{tier="${t}"} ${metrics.latencySumMs[t].toFixed(2)}`);
  }

  lines.push(
    "",
    "# HELP customer_zero_latency_ms_count Count of timed inference requests",
    "# TYPE customer_zero_latency_ms_count counter",
  );
  for (const t of ["tier0_hex_local", "tier1_token_factory", "tier2_nebius_h200"] as Tier[]) {
    lines.push(`customer_zero_latency_ms_count{tier="${t}"} ${metrics.latencyCount[t]}`);
  }

  lines.push(
    "",
    "# HELP customer_zero_tokens_total Total tokens processed by tier and direction",
    "# TYPE customer_zero_tokens_total counter",
  );
  for (const t of ["tier0_hex_local", "tier1_token_factory", "tier2_nebius_h200"] as Tier[]) {
    lines.push(`customer_zero_tokens_total{tier="${t}",direction="prompt"} ${metrics.tokensIn[t]}`);
    lines.push(`customer_zero_tokens_total{tier="${t}",direction="completion"} ${metrics.tokensOut[t]}`);
  }

  lines.push(
    "",
    "# HELP customer_zero_estimated_cost_usd_total Request-amortized inference cost in USD (excludes idle GPU node billing)",
    "# TYPE customer_zero_estimated_cost_usd_total counter",
  );
  for (const t of ["tier0_hex_local", "tier1_token_factory", "tier2_nebius_h200"] as Tier[]) {
    lines.push(`customer_zero_estimated_cost_usd_total{tier="${t}"} ${metrics.estCostUsd[t].toFixed(6)}`);
  }

  return lines.join("\n") + "\n";
}

// Run initial health probe immediately and refresh every PROBE_INTERVAL_MS
runHealthProbes();
setInterval(runHealthProbes, PROBE_INTERVAL_MS);

const server = Bun.serve({
  hostname: BIND,
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/metrics") {
      return new Response(renderPrometheus(), {
        headers: { "content-type": "text/plain; version=0.0.4; charset=utf-8" },
      });
    }

    if (url.pathname === "/health" || url.pathname === "/api/status") {
      return Response.json({
        ok: true,
        service: "nebius-customer-zero-router",
        uptime_s: Math.floor((Date.now() - metrics.startedAt) / 1000),
        last_probe_at: metrics.lastProbeAt,
        tiers: {
          tier0_hex_local: { healthy: metrics.tierUp.tier0_hex_local === 1, model: HEX_DEFAULT_MODEL },
          tier1_token_factory: {
            healthy: metrics.tierUp.tier1_token_factory === 1,
            status: TOKEN_FACTORY_KEY ? "configured" : "parked_separate_billing",
          },
          tier2_nebius_h200: {
            healthy: metrics.tierUp.tier2_nebius_h200 === 1,
            status: NEBIUS_VLLM_URL ? "configured" : "standby_unapplied",
          },
        },
        pii_blocked_egress_total: metrics.piiBlockedEgress,
        requests: metrics.requests,
      });
    }

    if (url.pathname === "/v1/models" && req.method === "GET") {
      return Response.json({
        object: "list",
        data: [
          { id: HEX_DEFAULT_MODEL, object: "model", owned_by: "tier0-hex-local" },
          ...(NEBIUS_VLLM_URL ? [{ id: NEBIUS_VLLM_MODEL, object: "model", owned_by: "tier2-nebius-h200" }] : []),
          ...(TOKEN_FACTORY_KEY ? [{ id: TOKEN_FACTORY_MODEL, object: "model", owned_by: "tier1-token-factory" }] : []),
        ],
      });
    }

    if (url.pathname === "/v1/chat/completions" && req.method === "POST") {
      const t0 = performance.now();
      let body: any;
      try {
        body = await req.json();
      } catch {
        return Response.json({ error: "Invalid JSON body" }, { status: 400 });
      }

      const route = decideTier(req, body);
      if (route.piiBlocked) metrics.piiBlockedEgress += 1;

      const upstreamBody = { ...body, model: route.model, stream: false };
      const headers: Record<string, string> = { "content-type": "application/json" };
      if (route.authHeader) headers["authorization"] = route.authHeader;

      try {
        const resp = await fetch(route.upstreamUrl, {
          method: "POST",
          headers,
          body: JSON.stringify(upstreamBody),
          signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        });
        const elapsedMs = performance.now() - t0;
        const data: any = await resp.json();

        incRequest(route.tier, route.reason, resp.status);
        metrics.latencySumMs[route.tier] += elapsedMs;
        metrics.latencyCount[route.tier] += 1;

        const pTok = Number(data?.usage?.prompt_tokens ?? 0);
        const cTok = Number(data?.usage?.completion_tokens ?? 0);
        metrics.tokensIn[route.tier] += pTok;
        metrics.tokensOut[route.tier] += cTok;

        const reqCost =
          route.tier === "tier0_hex_local"
            ? 0
            : route.tier === "tier1_token_factory"
              ? ((pTok + cTok) / 1_000_000) * 0.40
              : (elapsedMs / 1000) * (5.40 / 3600);
        metrics.estCostUsd[route.tier] += reqCost;

        return new Response(JSON.stringify(data), {
          status: resp.status,
          headers: {
            "content-type": "application/json",
            "x-nixnet-routed-tier": route.tier,
            "x-nixnet-routing-reason": route.reason,
            "x-nixnet-latency-ms": elapsedMs.toFixed(1),
            "x-nixnet-est-cost-usd": reqCost.toFixed(6),
          },
        });
      } catch (err: any) {
        const elapsedMs = performance.now() - t0;
        incRequest(route.tier, route.reason, 502);
        return Response.json(
          { error: `Upstream ${route.tier} error: ${err?.message ?? String(err)}`, latency_ms: Number(elapsedMs.toFixed(1)) },
          { status: 502 },
        );
      }
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  },
});

console.log(`[customer-zero-router] listening on http://${server.hostname}:${server.port}`);
console.log(`[customer-zero-router] Tier 0 (hex): ${HEX_BASE_URL} (${HEX_DEFAULT_MODEL})`);
console.log(`[customer-zero-router] Tier 1 (Token Factory): ${TOKEN_FACTORY_KEY ? TOKEN_FACTORY_URL : "PARKED (separate billing)"}`);
console.log(`[customer-zero-router] Tier 2 (Nebius H200): ${NEBIUS_VLLM_URL || "STANDBY (unapplied)"}`);
