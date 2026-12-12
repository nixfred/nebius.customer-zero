/* ==========================================================================
   nebius.nixfred.com — Interactive 3-Tier Hybrid AI Fabric + FinOps Cockpit
   ========================================================================== */
(() => {
  // ── 1. COSMIC STARFIELD BACKGROUND ────────────────────────────────────────
  const starCanvas = document.getElementById('starfield');
  if (starCanvas) {
    const sctx = starCanvas.getContext('2d');
    let stars = [];
    const resizeStars = () => {
      starCanvas.width = window.innerWidth;
      starCanvas.height = window.innerHeight;
      stars = Array.from({ length: 110 }, () => ({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.6 + 0.2,
        vy: Math.random() * 0.12 + 0.03,
      }));
    };
    resizeStars();
    window.addEventListener('resize', resizeStars);

    const drawStars = () => {
      sctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      for (const st of stars) {
        st.y += st.vy;
        if (st.y > starCanvas.height) {
          st.y = 0;
          st.x = Math.random() * starCanvas.width;
        }
        sctx.fillStyle = `rgba(220, 235, 255, ${st.a})`;
        sctx.beginPath();
        sctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        sctx.fill();
      }
      requestAnimationFrame(drawStars);
    };
    drawStars();
  }

  // ── 2. MONDAY 4PM EST COUNTDOWN ───────────────────────────────────────────
  const cdEl = document.getElementById('monday-countdown');
  if (cdEl) {
    const target = new Date('2026-12-14T16:00:00-05:00').getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        cdEl.textContent = 'LIVE CALL WINDOW';
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      cdEl.textContent = `T-${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // ── 3. INTERACTIVE 3-TIER HYBRID AI + QUANTUM-2 INFINIBAND CANVAS ─────────
  const fCanvas = document.getElementById('fabric-canvas');
  const fctx = fCanvas ? fCanvas.getContext('2d') : null;

  const sim = {
    scale8x: false,
    packets: [],
    counts: { t0: 142, t1: 89, t2: 64 },
    frame: 0,
  };

  const elSilicon = document.getElementById('ft-silicon');
  const elHbm = document.getElementById('ft-hbm');
  const elFabric = document.getElementById('ft-fabric');
  const elRouted = document.getElementById('ft-routed');

  function updateFabricStats() {
    if (elSilicon) elSilicon.textContent = sim.scale8x ? '8x H200 SXM (HGX)' : '1x H200 SXM';
    if (elHbm) elHbm.textContent = sim.scale8x ? '1,128 GB HBM3e' : '141 GB HBM3e';
    if (elFabric) elFabric.textContent = sim.scale8x ? '400 Gb/s IB + 900 GB/s NVL' : 'PCIe / VPC (No IB)';
    const total = sim.counts.t0 + sim.counts.t1 + sim.counts.t2;
    const sov = Math.round((sim.counts.t0 / total) * 100);
    if (elRouted) elRouted.textContent = `${total} reqs (${sov}% local)`;
  }

  function spawnPacket(tier, burst = 4) {
    const colors = { t0: '#ffb347', t1: '#38bdf8', t2: '#a3e635' };
    for (let i = 0; i < burst; i++) {
      sim.packets.push({
        tier,
        t: -i * 0.14,
        speed: 0.018 + Math.random() * 0.006,
        color: colors[tier],
      });
    }
    sim.counts[tier] += burst;
    updateFabricStats();
  }

  if (fCanvas && fctx) {
    const resizeFabric = () => {
      const rect = fCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fCanvas.width = Math.max(300, Math.floor(rect.width * dpr));
      fCanvas.height = Math.floor(360 * dpr);
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeFabric();
    window.addEventListener('resize', resizeFabric);

    // Periodic ambient traffic so canvas is alive on first paint
    setInterval(() => {
      const r = Math.random();
      spawnPacket(r < 0.45 ? 't0' : r < 0.75 ? 't1' : 't2', 1);
    }, 1500);

    const drawNode = (x, y, w, h, border, glow, title, sub, badge) => {
      fctx.save();
      fctx.shadowColor = glow;
      fctx.shadowBlur = 18;
      fctx.fillStyle = 'rgba(10, 15, 28, 0.92)';
      fctx.strokeStyle = border;
      fctx.lineWidth = 1.5;
      fctx.beginPath();
      fctx.roundRect(x, y, w, h, 10);
      fctx.fill();
      fctx.stroke();
      fctx.restore();

      fctx.fillStyle = border;
      fctx.font = '700 10px "JetBrains Mono", monospace';
      fctx.fillText(badge, x + 12, y + 18);

      fctx.fillStyle = '#eef3fb';
      fctx.font = '700 13px "Kanit", sans-serif';
      fctx.fillText(title, x + 12, y + 36);

      fctx.fillStyle = '#9eb0c9';
      fctx.font = '400 10.5px "IBM Plex Sans", sans-serif';
      fctx.fillText(sub, x + 12, y + 53);
    };

    const drawCurve = (x1, y1, x2, y2, color, active) => {
      const cx1 = x1 + (x2 - x1) * 0.5;
      fctx.save();
      fctx.strokeStyle = color;
      fctx.lineWidth = active ? 2.2 : 1.3;
      fctx.globalAlpha = active ? 0.55 : 0.25;
      fctx.beginPath();
      fctx.moveTo(x1, y1);
      fctx.bezierCurveTo(cx1, y1, cx1, y2, x2, y2);
      fctx.stroke();
      fctx.restore();
    };

    const bezierPoint = (t, x1, y1, x2, y2) => {
      const cx1 = x1 + (x2 - x1) * 0.5;
      const u = 1 - t;
      const x = u*u*u*x1 + 3*u*u*t*cx1 + 3*u*t*t*cx1 + t*t*t*x2;
      const y = u*u*u*y1 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y2;
      return { x, y };
    };

    const renderFabric = () => {
      sim.frame += 1;
      const W = fCanvas.getBoundingClientRect().width || 640;
      const H = 360;
      fctx.clearRect(0, 0, W, H);

      // Subtle cyber grid
      fctx.strokeStyle = 'rgba(255,255,255,0.03)';
      fctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 36) {
        fctx.beginPath(); fctx.moveTo(gx, 0); fctx.lineTo(gx, H); fctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 36) {
        fctx.beginPath(); fctx.moveTo(0, gy); fctx.lineTo(W, gy); fctx.stroke();
      }

      const routerX = 24;
      const routerY = H / 2 - 42;
      const routerW = Math.min(176, W * 0.28);
      const routerH = 84;
      const srcX = routerX + routerW;
      const srcY = routerY + routerH / 2;

      const destW = Math.min(238, W * 0.39);
      const destX = W - destW - 22;

      const t0Y = 26;
      const t1Y = 128;
      const t2Y = 230;

      // Connection curves
      drawCurve(srcX, srcY, destX, t0Y + 34, '#ffb347', true);
      drawCurve(srcX, srcY, destX, t1Y + 34, '#38bdf8', true);
      drawCurve(srcX, srcY, destX, t2Y + 48, '#a3e635', true);

      // Draw packets
      sim.packets = sim.packets.filter((p) => p.t <= 1.02);
      for (const p of sim.packets) {
        p.t += p.speed;
        if (p.t < 0 || p.t > 1) continue;
        const ty = p.tier === 't0' ? t0Y + 34 : p.tier === 't1' ? t1Y + 34 : t2Y + 48;
        const pt = bezierPoint(p.t, srcX, srcY, destX, ty);
        fctx.save();
        fctx.shadowColor = p.color;
        fctx.shadowBlur = 14;
        fctx.fillStyle = p.color;
        fctx.beginPath();
        fctx.arc(pt.x, pt.y, 4.2, 0, Math.PI * 2);
        fctx.fill();
        fctx.restore();
      }

      // Left: Hybrid Router
      drawNode(
        routerX, routerY, routerW, routerH,
        '#5ef2c0', 'rgba(94, 242, 192, 0.30)',
        'NixNet AI Router',
        'Single OpenAI-compat API',
        'INGRESS // POLICY'
      );

      // Tier 0: Local hex
      drawNode(
        destX, t0Y, destW, 68,
        '#ffb347', 'rgba(255, 179, 71, 0.28)',
        'Tier 0: Local hex (128 GB)',
        'PII / Sensitive stays 100% on-prem',
        'SOVEREIGN // $0 EGRESS'
      );

      // Tier 1: Token Factory
      drawNode(
        destX, t1Y, destW, 68,
        '#38bdf8', 'rgba(56, 189, 248, 0.28)',
        'Tier 1: Nebius Token Factory',
        'Serverless burst ($0 idle, pay/token)',
        'BURST ARCHITECTURE'
      );

      // Tier 2: Nebius MK8s H200 SXM (+ 8x InfiniBand mesh visualization!)
      drawNode(
        destX, t2Y, destW, 102,
        '#a3e635', 'rgba(163, 230, 53, 0.35)',
        sim.scale8x ? 'Tier 2: MK8s 8x H200 HGX' : 'Tier 2: MK8s 1x H200 SXM',
        sim.scale8x ? 'Quantum-2 400 Gb/s IB + NVSwitch' : '141 GB HBM3e ($5.40/hr est.)',
        sim.scale8x ? 'us-central1-a // RDMA MESH' : 'us-central1 // PLAN VERIFIED'
      );

      // Render GPU silicon chips inside Tier 2 card
      const chipCount = sim.scale8x ? 8 : 1;
      const chipY = t2Y + 66;
      const chipW = sim.scale8x ? Math.floor((destW - 24 - 7 * 4) / 8) : 54;
      for (let i = 0; i < chipCount; i++) {
        const cx = destX + 12 + i * (chipW + 4);
        const pulse = 0.55 + 0.45 * Math.sin(sim.frame * 0.08 + i * 0.7);
        fctx.fillStyle = `rgba(163, 230, 53, ${0.22 + pulse * 0.45})`;
        fctx.strokeStyle = '#a3e635';
        fctx.lineWidth = 1;
        fctx.beginPath();
        fctx.roundRect(cx, chipY, chipW, 22, 4);
        fctx.fill();
        fctx.stroke();

        // Draw glowing NVLink/IB interconnect bar across 8x GPUs
        if (sim.scale8x && i < 7) {
          fctx.strokeStyle = `rgba(167, 139, 250, ${0.5 + pulse * 0.5})`;
          fctx.lineWidth = 2;
          fctx.beginPath();
          fctx.moveTo(cx + chipW, chipY + 11);
          fctx.lineTo(cx + chipW + 4, chipY + 11);
          fctx.stroke();
        }
      }

      requestAnimationFrame(renderFabric);
    };

    updateFabricStats();
    renderFabric();
  }

  document.getElementById('btn-sim-t0')?.addEventListener('click', () => spawnPacket('t0', 5));
  document.getElementById('btn-sim-t1')?.addEventListener('click', () => spawnPacket('t1', 5));
  document.getElementById('btn-sim-t2')?.addEventListener('click', () => spawnPacket('t2', 5));
  const btnScale = document.getElementById('btn-toggle-scale');
  btnScale?.addEventListener('click', () => {
    sim.scale8x = !sim.scale8x;
    btnScale.classList.toggle('active', sim.scale8x);
    btnScale.textContent = sim.scale8x ? 'Scale: 8x H200 + IB (Active)' : 'Scale: 1x -> 8x H200 + IB';
    updateFabricStats();
    spawnPacket('t2', 6);
  });

  // ── 4. INTERACTIVE $100 PREPAID FINOPS GUARDRAIL SIMULATOR ────────────────
  const fin = {
    preset: '1gpu-16vcpu-200gb',
    gpus: 1,
    spot: false,
    nodes: 1,
    hours: 2,
    budget: 100,
    onDemandPerGpu: 5.40,
    spotCapPerGpu: 2.50,
  };

  const elNodesVal = document.getElementById('fin-nodes-val');
  const elHoursVal = document.getElementById('fin-hours-val');
  const elVerdictBox = document.getElementById('fin-verdict-box');
  const elVerdictTitle = document.getElementById('fin-verdict-title');
  const elVerdictDesc = document.getElementById('fin-verdict-desc');
  const elBarFill = document.getElementById('fin-bar-fill');
  const elHourly = document.getElementById('fin-hourly');
  const elProjected = document.getElementById('fin-projected');
  const elCmd = document.getElementById('fin-cmd');

  function updateFinops() {
    const ratePerGpu = fin.spot ? fin.spotCapPerGpu : fin.onDemandPerGpu;
    const hourly = ratePerGpu * fin.gpus * fin.nodes;
    const projected = hourly * fin.hours;
    const pct = Math.min(100, (projected / fin.budget) * 100);
    const over = projected > fin.budget;

    if (elNodesVal) elNodesVal.textContent = `${fin.nodes} node(s) (${fin.nodes * fin.gpus} GPU)`;
    if (elHoursVal) elHoursVal.textContent = `${fin.hours} hour(s)`;
    if (elHourly) elHourly.textContent = `$${hourly.toFixed(2)}/hr`;
    if (elProjected) elProjected.textContent = `$${projected.toFixed(2)} / $${fin.budget}`;

    if (elBarFill) {
      elBarFill.style.width = `${pct}%`;
      elBarFill.classList.toggle('over', over);
    }
    if (elVerdictBox) elVerdictBox.classList.toggle('refused', over);
    if (elVerdictTitle) {
      elVerdictTitle.textContent = over
        ? 'REFUSED BEFORE TOFU RUNS (EXCEEDS $100 PREPAID CAP)'
        : `APPROVED — ARMS ${fin.hours}h AUTO-DESTROY TIMER`;
    }
    if (elVerdictDesc) {
      elVerdictDesc.textContent = over
        ? `Projected $${projected.toFixed(2)} exceeds BUDGET_USD=$${fin.budget}. Lower HOURS, switch to 1x H200, or enable Preemptible Max Price.`
        : `Projected $${projected.toFixed(2)} fits inside $${fin.budget} cap. Preflight passes, apply runs, and systemd-run schedules nebius-customer-zero-autodestroy.timer.`;
    }
    if (elCmd) {
      elCmd.textContent = `make apply HOURS=${fin.hours} BUDGET_USD=${fin.budget}  # ${fin.preset} x${fin.nodes} (${fin.spot ? 'spot cap $2.500/GPU-hr' : 'on-demand'})`;
    }
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      fin.preset = btn.dataset.preset;
      fin.gpus = Number(btn.dataset.gpus);
      updateFinops();
    });
  });

  document.querySelectorAll('[data-pricing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pricing]').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      fin.spot = btn.dataset.pricing === 'spot';
      updateFinops();
    });
  });

  document.getElementById('fin-nodes')?.addEventListener('input', (e) => {
    fin.nodes = Number(e.target.value);
    updateFinops();
  });
  document.getElementById('fin-hours')?.addEventListener('input', (e) => {
    fin.hours = Number(e.target.value);
    updateFinops();
  });

  updateFinops();
})();
