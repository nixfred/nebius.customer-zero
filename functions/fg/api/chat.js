// Cloudflare Pages Function: POST /fg/api/chat
// Proxies public Nebius SA Field Guide chat queries to our custom-trained
// `nebius-fg-sa` Qwen3-14B (trained on Nebius NVIDIA H200 SXM 141GB HBM3e)
// running via authenticated Cloudflare Tunnel -> hex CT 300 RAG Gateway (Priority-0).

const ALLOWED_ORIGINS = new Set([
  'https://nebius.nixfred.com',
  'https://nebius-nixfred-com.pages.dev',
]);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  const allow = ALLOWED_ORIGINS.has(origin) || origin.endsWith('.nebius-nixfred-com.pages.dev')
    ? origin
    : 'https://nebius.nixfred.com';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function jsonResp(obj, status, request) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(request),
    },
  });
}

export async function onRequestOptions({ request }) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function onRequestGet({ request, env }) {
  const origin = env.NEBIUS_FG_ORIGIN || 'https://fg-api.nixfred.com/v1/chat/completions';
  const healthUrl = origin.replace(/\/v1\/chat\/completions\/?$/, '/health');
  try {
    const r = await fetch(healthUrl, { signal: AbortSignal.timeout(5000) });
    const d = await r.json();
    return jsonResp(
      {
        ok: Boolean(r.ok && d.ok),
        endpoint: '/fg/api/chat',
        model: 'nebius-fg-sa (Qwen3-14B • Trained on Nebius H200 SXM)',
        chunks_loaded: d.chunks_loaded || 183,
        priority_over_radio: Boolean(d.priority_over_radio),
      },
      200,
      request
    );
  } catch (_) {
    return jsonResp({ ok: false, endpoint: '/fg/api/chat', status: 'origin_unreachable' }, 503, request);
  }
}

export async function onRequestPost({ request, env }) {
  const secret = (env.NEBIUS_FG_SECRET || '').trim();
  const origin = (env.NEBIUS_FG_ORIGIN || 'https://fg-api.nixfred.com/v1/chat/completions').trim();
  if (!secret) {
    return jsonResp({ error: 'Chat backend secret not configured', fallback: true }, 503, request);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResp({ error: 'Invalid JSON request body' }, 400, request);
  }

  // Extract either {question, history} or OpenAI {messages}
  const payload = {};
  if (typeof body?.question === 'string' && body.question.trim()) {
    payload.question = body.question.trim().slice(0, 1500);
    if (Array.isArray(body.messages)) {
      payload.messages = body.messages.slice(-6);
    }
  } else if (Array.isArray(body?.messages) && body.messages.length > 0) {
    payload.messages = body.messages
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  } else {
    return jsonResp({ error: 'Missing question or messages' }, 400, request);
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || '';
  try {
    const upstream = await fetch(origin, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-FG-Auth': secret,
        ...(clientIp ? { 'X-Forwarded-For': clientIp } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(28000),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return jsonResp({ error: data?.error || 'Upstream error', fallback: true }, upstream.status, request);
    }

    return jsonResp(
      {
        ...data,
        model_display: 'nebius-fg-sa (Qwen3-14B • Trained on Nebius H200 SXM)',
      },
      200,
      request
    );
  } catch (_) {
    return jsonResp({ error: 'Inference gateway timeout', fallback: true }, 504, request);
  }
}
