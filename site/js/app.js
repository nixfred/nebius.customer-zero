/* ==========================================================================
   nebius.nixfred.com | Coupled 3-Tier Hybrid AI Fabric + $100 FinOps Cockpit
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

  // ── 2. ONE SHARED COUPLED STATE (FABRIC CANVAS + FINOPS SIMULATOR) ────────
  const state = {
    preset: '1gpu-16vcpu-200gb',
    gpus: 1,
    spot: false,
    nodes: 1,
    hours: 2,
    budget: 100,
    onDemandPerGpu: 5.40,
    spotCapPerGpu: 2.50,
    hostRebooted: false,
    focusTier: null,
    packets: [],
    impacts: [],
    counts: { t0: 142, t1: 0, t2: 64 },
    frame: 0,
  };

  const elSilicon = document.getElementById('ft-silicon');
  const elHbm = document.getElementById('ft-hbm');
  const elFabric = document.getElementById('ft-fabric');
  const elRouted = document.getElementById('ft-routed');
  const btnScale = document.getElementById('btn-toggle-scale');
  const btnTopoAdd7 = document.getElementById('topo-add-7gpus-btn');
  const btnReboot = document.getElementById('btn-sim-reboot');
  const btnRebootFin = document.getElementById('btn-sim-reboot-fin');
  const btnCloudTtl = document.getElementById('btn-cloud-ttl');
  const btnCloudTtlFin = document.getElementById('btn-cloud-ttl-fin');

  const elNodesVal = document.getElementById('fin-nodes-val');
  const elHoursVal = document.getElementById('fin-hours-val');
  const elVerdictBox = document.getElementById('fin-verdict-box');
  const elVerdictTitle = document.getElementById('fin-verdict-title');
  const elVerdictDesc = document.getElementById('fin-verdict-desc');
  const elBarFill = document.getElementById('fin-bar-fill');
  const elHourly = document.getElementById('fin-hourly');
  const elProjected = document.getElementById('fin-projected');
  const elCmd = document.getElementById('fin-cmd');

  function syncUI() {
    const is8x = state.gpus === 8;
    const unprotectedReboot = Boolean(state.hostRebooted && !state.cloudTtl);
    const protectedReboot = Boolean(state.hostRebooted && state.cloudTtl);
    const ratePerGpu = state.spot ? state.spotCapPerGpu : state.onDemandPerGpu;
    const hourly = ratePerGpu * state.gpus * state.nodes;
    const projected = unprotectedReboot ? state.budget + hourly * 6 : hourly * state.hours;
    const pct = Math.min(100, (projected / state.budget) * 100);
    const over = projected > state.budget;

    // Fabric telemetry bar
    if (elSilicon) elSilicon.textContent = is8x ? `${state.nodes}x 8-GPU H200 HGX` : `${state.nodes}x 1-GPU H200 SXM`;
    if (elHbm) elHbm.textContent = `${(141 * state.gpus * state.nodes).toLocaleString()} GB HBM3e`;
    if (elFabric) elFabric.textContent = is8x ? '400 Gb/s IB + 900 GB/s NVL' : 'PCIe / VPC (No IB)';
    const total = state.counts.t0 + state.counts.t1 + state.counts.t2;
    const sov = total > 0 ? Math.round((state.counts.t0 / total) * 100) : 0;
    if (elRouted) elRouted.textContent = `${total} reqs (${sov}% local)`;

    if (btnScale) {
      btnScale.classList.toggle('active', is8x);
      btnScale.textContent = is8x ? 'Scale: 8x H200 + IB (Active)' : 'Scale: 1x -> 8x H200 + IB';
    }
    if (btnTopoAdd7) {
      btnTopoAdd7.classList.toggle('active', is8x);
      btnTopoAdd7.setAttribute('aria-pressed', is8x ? 'true' : 'false');
      btnTopoAdd7.textContent = is8x ? '8x H200 + IB (Reset 1x)' : '+ Add 7 GPUs';
    }
    [btnReboot, btnRebootFin].forEach((b) => {
      if (!b) return;
      b.classList.toggle('active', Boolean(state.hostRebooted));
      b.textContent = state.hostRebooted ? 'Restore Host (Reset Reboot)' : 'Simulate Host Reboot (F3)';
      b.style.background = state.hostRebooted ? 'rgba(248,113,113,0.22)' : 'rgba(255,255,255,0.04)';
    });
    [btnCloudTtl, btnCloudTtlFin].forEach((b) => {
      if (!b) return;
      b.classList.toggle('active', Boolean(state.cloudTtl));
      b.textContent = state.cloudTtl ? 'Nebius F3 Cloud TTL: ON' : 'With Nebius F3 Fix (Cloud TTL)';
      b.style.background = state.cloudTtl ? 'rgba(94,242,192,0.22)' : 'rgba(255,255,255,0.04)';
    });

    // Sync GPU preset buttons only (never match 3D camera presets!)
    document.querySelectorAll('[data-preset][data-gpus]').forEach((b) => {
      b.classList.toggle('selected', b.dataset.preset === state.preset);
    });

    // FinOps panel
    if (elNodesVal) elNodesVal.textContent = `${state.nodes} node(s) (${state.nodes * state.gpus} GPU)`;
    if (elHoursVal) elHoursVal.textContent = `${state.hours} hour(s)`;
    if (elHourly) elHourly.textContent = `$${hourly.toFixed(2)}/hr`;
    if (elProjected) {
      elProjected.textContent = unprotectedReboot
        ? `DRAINING ($${projected.toFixed(2)} > $${state.budget})`
        : `$${projected.toFixed(2)} / $${state.budget}`;
    }

    if (elBarFill) {
      elBarFill.style.width = `${pct}%`;
      elBarFill.classList.toggle('over', over || unprotectedReboot);
    }
    if (elVerdictBox) elVerdictBox.classList.toggle('refused', over || unprotectedReboot);

    if (unprotectedReboot) {
      if (elVerdictTitle) elVerdictTitle.textContent = 'FINDING F3: HOST REBOOTED | TRANSIENT TIMER LOST!';
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `systemd-run timer vanished on reboot while H200 nodes stayed lit ($${hourly.toFixed(2)}/hr). Click "With Nebius F3 Fix (Cloud TTL)" to see how my proposed cloud-side TTL solves this.`;
      }
      if (elCmd) elCmd.textContent = '# MANUAL RECOVERY REQUIRED: make destroy   (local timer lost on host reboot)';
    } else if (protectedReboot) {
      if (elVerdictTitle) elVerdictTitle.textContent = `FINDING F3 FIXED: NEBIUS CLOUD TTL KILLED GPU @ ${state.hours}h ($0 BURN)`;
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `Local workstation rebooted, but Nebius native cloud-side max_lifetime_hours=${state.hours} auto-destroyed the H200 node group on schedule. Spend stopped cleanly at $${projected.toFixed(2)}.`;
      }
      if (elCmd) elCmd.textContent = `nebius_mk8s_v1_node_group { max_lifetime_hours = ${state.hours} }  # Proposed Nebius F3 cloud-side TTL`;
    } else if (over) {
      if (elVerdictTitle) elVerdictTitle.textContent = `REFUSED BEFORE TOFU RUNS (EXCEEDS $${state.budget.toLocaleString()} BUDGET CAP)`;
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `Projected $${projected.toFixed(2)} exceeds BUDGET_USD=$${state.budget}. Lower HOURS, raise budget, or enable Preemptible Max Price.`;
      }
      if (elCmd) {
        elCmd.textContent = `# BLOCKED: make apply HOURS=${state.hours} BUDGET_USD=${state.budget}  ($${projected.toFixed(2)} > $${state.budget})`;
      }
    } else {
      if (elVerdictTitle) {
        elVerdictTitle.textContent = state.cloudTtl
          ? `APPROVED: NEBIUS CLOUD TTL ARMED FOR ${state.hours}h (REBOOT-PROOF)`
          : `APPROVED: ARMS ${state.hours}h AUTO-DESTROY TIMER`;
      }
      if (elVerdictDesc) {
        elVerdictDesc.textContent = state.cloudTtl
          ? `Projected $${projected.toFixed(2)} fits inside $${state.budget} cap. Cloud-side max_lifetime_hours=${state.hours} guarantees $0 idle burn even if your laptop reboots.`
          : `Projected $${projected.toFixed(2)} fits inside $${state.budget} cap. Preflight passes, apply runs, and systemd-run schedules nebius-customer-zero-autodestroy.timer.`;
      }
      if (elCmd) {
        elCmd.textContent = state.cloudTtl
          ? `nebius_mk8s_v1_node_group { max_lifetime_hours = ${state.hours} }  # BUDGET_USD=${state.budget} (reboot-proof F3 fix)`
          : `make apply HOURS=${state.hours} BUDGET_USD=${state.budget}  # ${state.preset} x${state.nodes} (${state.spot ? 'spot cap $2.500/GPU-hr' : 'on-demand'})`;
      }
    }
  }

  function spawnPacket(tier, burst = 6) {
    const colors = { t0: '#ffb347', t1: '#38bdf8', t2: '#a3e635' };
    for (let i = 0; i < burst; i++) {
      state.packets.push({
        tier,
        t: -i * 0.065,
        speed: 0.022 + Math.random() * 0.014,
        lane: (Math.random() - 0.5) * 9,
        size: 2.6 + Math.random() * 2.1,
        color: colors[tier],
      });
    }
    state.counts[tier] += burst;
    syncUI();
  }

  window.setFabricFocusTier = (tier) => {
    state.focusTier = tier || null;
    if (tier) {
      // Clear stale packets from other tiers so the voice-locked stream is unmistakable immediately
      state.packets = state.packets.filter((p) => p.tier === tier);
      spawnPacket(tier, 18);
    }
  };

  // ── 4. CYBERPUNK 3-TIER PLASMA FABRIC RENDERER ────────────────────────────
  const fCanvas = document.getElementById('fabric-canvas');
  const fctx = fCanvas ? fCanvas.getContext('2d') : null;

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

    // High-volume data engine: 100% voice-locked when focusTier is set, rich multi-tier ambient otherwise
    setInterval(() => {
      if (state.focusTier) {
        if (!(state.hostRebooted && state.focusTier === 't2')) spawnPacket(state.focusTier, 3);
      } else if (state.hostRebooted) {
        // Host rebooted -> zero traffic sent to orphaned Tier 2 H200 (0 tok/s idle burn!)
        spawnPacket('t0', 2);
      } else {
        spawnPacket(Math.random() < 0.52 ? 't0' : 't2', 2);
      }
    }, 180);

    const drawChamferRect = (x, y, w, h, cut = 9) => {
      fctx.beginPath();
      fctx.moveTo(x + cut, y);
      fctx.lineTo(x + w - cut, y);
      fctx.lineTo(x + w, y + cut);
      fctx.lineTo(x + w, y + h - cut);
      fctx.lineTo(x + w - cut, y + h);
      fctx.lineTo(x + cut, y + h);
      fctx.lineTo(x, y + h - cut);
      fctx.lineTo(x, y + cut);
      fctx.closePath();
    };

    const drawNode = (x, y, w, h, border, glow, title, sub, badge, opts = {}) => {
      const { dashed = false, focused = false, dimmed = false, rate = '', util = 0.6 } = opts;
      fctx.save();
      fctx.globalAlpha = dimmed ? 0.36 : 1;
      fctx.shadowColor = glow;
      fctx.shadowBlur = focused ? 30 : (dashed ? 8 : 16);
      const grad = fctx.createLinearGradient(x, y, x, y + h);
      grad.addColorStop(0, focused ? 'rgba(18, 29, 52, 0.98)' : 'rgba(9, 15, 29, 0.94)');
      grad.addColorStop(1, 'rgba(5, 9, 18, 0.98)');
      fctx.fillStyle = grad;
      fctx.strokeStyle = border;
      fctx.lineWidth = focused ? 2.4 : 1.4;
      if (dashed && !focused) fctx.setLineDash([5, 4]);
      drawChamferRect(x, y, w, h, 9);
      fctx.fill();
      fctx.stroke();
      fctx.restore();

      // Top energy rail
      fctx.save();
      fctx.globalAlpha = dimmed ? 0.25 : 1;
      fctx.fillStyle = border;
      fctx.fillRect(x + 12, y + 1, w - 24, focused ? 3 : 2);

      // Pulsing status LED
      const pulse = 0.55 + 0.45 * Math.sin(state.frame * (focused ? 0.18 : 0.08));
      fctx.fillStyle = border;
      fctx.globalAlpha = dimmed ? 0.25 : pulse;
      fctx.beginPath();
      fctx.arc(x + 14, y + 15, focused ? 4 : 3, 0, Math.PI * 2);
      fctx.fill();

      fctx.globalAlpha = dimmed ? 0.40 : 1;
      fctx.fillStyle = border;
      fctx.font = '700 9.5px "JetBrains Mono", monospace';
      fctx.fillText(badge, x + 23, y + 18);

      if (rate) {
        fctx.textAlign = 'right';
        fctx.fillStyle = focused ? '#ffffff' : border;
        fctx.font = '700 9.5px "JetBrains Mono", monospace';
        fctx.fillText(rate, x + w - 12, y + 18);
        fctx.textAlign = 'left';
      }

      fctx.fillStyle = '#f8fafc';
      fctx.font = '700 13px "Kanit", sans-serif';
      fctx.fillText(title, x + 12, y + 36);

      fctx.fillStyle = focused ? '#e2e8f0' : '#9eb0c9';
      fctx.font = '500 10px "IBM Plex Sans", sans-serif';
      fctx.fillText(sub, x + 12, y + 51);

      // Live throughput meter strip inside card
      if (h <= 76) {
        const mw = w - 24;
        const liveUtil = Math.max(0.08, Math.min(1, util + Math.sin(state.frame * 0.14) * (focused ? 0.12 : 0.04)));
        fctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
        fctx.fillRect(x + 12, y + h - 8, mw, 3.5);
        fctx.fillStyle = border;
        fctx.fillRect(x + 12, y + h - 8, mw * (focused ? Math.max(0.78, liveUtil) : liveUtil), 3.5);
      }
      fctx.restore();
    };

    const drawCurve = (x1, y1, x2, y2, color, dashed = false, focused = false, dimmed = false) => {
      const cx1 = x1 + (x2 - x1) * 0.5;
      // Outer plasma aura
      fctx.save();
      fctx.strokeStyle = color;
      fctx.lineWidth = focused ? 10 : (dashed ? 2 : 5);
      fctx.globalAlpha = dimmed ? 0.04 : (focused ? 0.24 : 0.10);
      fctx.beginPath();
      fctx.moveTo(x1, y1);
      fctx.bezierCurveTo(cx1, y1, cx1, y2, x2, y2);
      fctx.stroke();

      // Core fiber conduit
      fctx.lineWidth = focused ? 3.0 : (dashed ? 1.3 : 1.9);
      fctx.globalAlpha = dimmed ? 0.14 : (focused ? 0.92 : (dashed ? 0.34 : 0.58));
      if (dashed && !focused) fctx.setLineDash([5, 5]);
      fctx.beginPath();
      fctx.moveTo(x1, y1);
      fctx.bezierCurveTo(cx1, y1, cx1, y2, x2, y2);
      fctx.stroke();
      fctx.restore();
    };

    const bezierPoint = (t, x1, y1, x2, y2) => {
      const cx1 = x1 + (x2 - x1) * 0.5;
      const u = 1 - t;
      return {
        x: u*u*u*x1 + 3*u*u*t*cx1 + 3*u*t*t*cx1 + t*t*t*x2,
        y: u*u*u*y1 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y2,
      };
    };

    const renderFabric = () => {
      state.frame += 1;
      const W = fCanvas.getBoundingClientRect().width || 640;
      const H = 360;
      fctx.clearRect(0, 0, W, H);

      // Blueprint grid + sweeping holographic scanline
      fctx.strokeStyle = 'rgba(56,189,248,0.05)';
      fctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 32) { fctx.beginPath(); fctx.moveTo(gx, 0); fctx.lineTo(gx, H); fctx.stroke(); }
      for (let gy = 0; gy < H; gy += 32) { fctx.beginPath(); fctx.moveTo(0, gy); fctx.lineTo(W, gy); fctx.stroke(); }

      const scanX = ((state.frame * 2.2) % (W + 140)) - 70;
      const scanG = fctx.createLinearGradient(scanX - 50, 0, scanX + 50, 0);
      scanG.addColorStop(0, 'rgba(56,189,248,0)');
      scanG.addColorStop(0.5, 'rgba(56,189,248,0.07)');
      scanG.addColorStop(1, 'rgba(56,189,248,0)');
      fctx.fillStyle = scanG;
      fctx.fillRect(scanX - 50, 0, 100, H);

      const routerX = 20;
      const routerY = H / 2 - 46;
      const routerW = Math.min(182, W * 0.29);
      const routerH = 92;
      const srcX = routerX + routerW;
      const srcY = routerY + routerH / 2;

      const destW = Math.min(256, W * 0.42);
      const destX = W - destW - 18;

      const t0Y = 22;
      const t1Y = 122;
      const t2Y = 222;

      const is8x = state.gpus === 8;
      const t2Color = state.hostRebooted ? '#f87171' : '#a3e635';
      const ft = state.focusTier;

      // Active tier ambient radial glow pool
      if (ft) {
        const fy = ft === 't0' ? t0Y + 36 : ft === 't1' ? t1Y + 36 : t2Y + 52;
        const fc = ft === 't0' ? '#ffb347' : ft === 't1' ? '#38bdf8' : t2Color;
        const rad = fctx.createRadialGradient(destX + destW * 0.5, fy, 12, destX + destW * 0.5, fy, 175);
        rad.addColorStop(0, `${fc}28`);
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        fctx.fillStyle = rad;
        fctx.beginPath(); fctx.arc(destX + destW * 0.5, fy, 175, 0, Math.PI * 2); fctx.fill();
      }

      drawCurve(srcX, srcY, destX, t0Y + 36, '#ffb347', false, ft === 't0', Boolean(ft && ft !== 't0'));
      drawCurve(srcX, srcY, destX, t1Y + 36, '#38bdf8', true,  ft === 't1', Boolean(ft && ft !== 't1'));
      drawCurve(srcX, srcY, destX, t2Y + 52, t2Color,   false, ft === 't2', Boolean(ft && ft !== 't2'));

      // Arrival shockwave impacts
      for (let i = state.impacts.length - 1; i >= 0; i--) {
        const im = state.impacts[i];
        im.r += 1.6;
        im.a *= 0.91;
        if (im.a < 0.03) { state.impacts.splice(i, 1); continue; }
        fctx.save();
        fctx.strokeStyle = im.color;
        fctx.globalAlpha = im.a;
        fctx.lineWidth = 1.8;
        fctx.beginPath(); fctx.arc(im.x, im.y, im.r, 0, Math.PI * 2); fctx.stroke();
        fctx.restore();
      }

      // High-density comet-tail photon packets
      const nextPackets = [];
      for (const p of state.packets) {
        p.t += p.speed;
        const ty = p.tier === 't0' ? t0Y + 36 : p.tier === 't1' ? t1Y + 36 : t2Y + 52;
        if (p.t >= 1) {
          if (state.impacts.length < 18) {
            state.impacts.push({ x: destX, y: ty + p.lane * 0.4, r: 4, a: 0.72, color: p.color });
          }
          continue;
        }
        nextPackets.push(p);
        if (p.t < 0) continue;

        // 5-segment glowing comet tail
        for (let s = 4; s >= 0; s--) {
          const tu = Math.max(0, p.t - s * 0.024);
          const pt = bezierPoint(tu, srcX, srcY, destX, ty);
          const py = pt.y + p.lane * Math.sin(tu * Math.PI);
          fctx.save();
          fctx.fillStyle = s === 0 ? '#ffffff' : p.color;
          fctx.globalAlpha = s === 0 ? 1 : (0.62 - s * 0.12);
          if (s === 0) {
            fctx.shadowColor = p.color;
            fctx.shadowBlur = 14;
          }
          fctx.beginPath();
          fctx.arc(pt.x, py, s === 0 ? p.size : Math.max(1, p.size - s * 0.42), 0, Math.PI * 2);
          fctx.fill();
          fctx.restore();
        }
      }
      state.packets = nextPackets;

      drawNode(
        routerX, routerY, routerW, routerH,
        '#5ef2c0', 'rgba(94, 242, 192, 0.36)',
        'NixNet AI Router',
        '2ms PII Firewall + Policy',
        'INGRESS // API',
        { focused: Boolean(ft), rate: ft ? ft.toUpperCase() + ' LOCK' : 'LIVE', util: 0.72 }
      );

      drawNode(
        destX, t0Y, destW, 72,
        '#ffb347', 'rgba(255, 179, 71, 0.34)',
        'Tier 0: Local hex (128 GB)',
        'Flagged PII routed locally (demo policy)',
        'LOCAL-FIRST // POLICY ROUTE',
        { focused: ft === 't0', dimmed: Boolean(ft && ft !== 't0'), rate: '55 tok/s', util: 0.44 }
      );

      drawNode(
        destX, t1Y, destW, 72,
        '#38bdf8', 'rgba(56, 189, 248, 0.30)',
        'Tier 1: Nebius Token Factory',
        'Serverless burst ($0 idle, pay/token)',
        ft === 't1' ? 'SERVERLESS BURST LIVE' : 'BURST // $0 IDLE',
        { dashed: true, focused: ft === 't1', dimmed: Boolean(ft && ft !== 't1'), rate: 'BURST', util: 0.25 }
      );

      const totalGpus = Math.max(1, (state.gpus || 1) * (state.nodes || 1));
      const estTps = 1505 * totalGpus;
      const t2RebootFixed = Boolean(state.hostRebooted && state.cloudTtl);
      const t2RebootBurn = Boolean(state.hostRebooted && !state.cloudTtl);
      const t2CardColor = t2RebootFixed ? '#5ef2c0' : (t2RebootBurn ? '#f87171' : t2Color);
      const t2Rate = t2RebootFixed
        ? '0 tok/s · $0.00 IDLE'
        : (t2RebootBurn ? '0 tok/s · IDLE BURN' : (totalGpus === 1 ? '1,505 tok/s' : (estTps >= 10000 ? `~${(estTps / 1000).toFixed(1)}k tok/s` : `~${estTps.toLocaleString()} tok/s`)));
      drawNode(
        destX, t2Y, destW, 108,
        t2CardColor, t2RebootFixed ? 'rgba(94, 242, 192, 0.45)' : (t2RebootBurn ? 'rgba(248, 113, 113, 0.48)' : 'rgba(163, 230, 53, 0.40)'),
        is8x ? `Tier 2: MK8s 8x H200 (x${state.nodes})` : `Tier 2: MK8s 1x H200 (x${state.nodes})`,
        t2RebootFixed
          ? 'HOST REBOOTED -> NEBIUS CLOUD TTL KILLED GPU!'
          : (t2RebootBurn ? 'HOST REBOOTED | TIMER GONE, BILLING LIVE!' : (is8x ? 'Quantum-2 400 Gb/s IB + NVSwitch' : `141 GB HBM3e ($${(state.spot ? 2.5 : 5.4).toFixed(2)}/GPU-hr)`)),
        t2RebootFixed ? 'CLOUD TTL FIXED' : (t2RebootBurn ? 'NO CLOUD TTL' : (is8x ? 'us-central1-a // IB' : 'us-central1 // H200')),
        { focused: ft === 't2', dimmed: Boolean(ft && ft !== 't2'), rate: t2Rate, util: state.hostRebooted ? 0 : 0.92 }
      );

      const chipCount = is8x ? 8 : 1;
      const chipY = t2Y + 68;
      const chipW = is8x ? Math.floor((destW - 24 - 7 * 4) / 8) : 64;
      fctx.save();
      fctx.globalAlpha = (ft && ft !== 't2') ? 0.32 : 1;
      for (let i = 0; i < chipCount; i++) {
        const cx = destX + 12 + i * (chipW + 4);
        const pulse = 0.55 + 0.45 * Math.sin(state.frame * (ft === 't2' ? 0.18 : 0.08) + i * 0.7);
        fctx.fillStyle = state.hostRebooted
          ? `rgba(248, 113, 113, ${0.28 + pulse * 0.45})`
          : `rgba(163, 230, 53, ${0.24 + pulse * 0.50})`;
        fctx.strokeStyle = t2Color;
        fctx.lineWidth = 1.2;
        fctx.beginPath();
        fctx.roundRect(cx, chipY, chipW, 24, 5);
        fctx.fill();
        fctx.stroke();

        if (!is8x) {
          fctx.fillStyle = '#071108';
          fctx.font = '800 9px "JetBrains Mono", monospace';
          fctx.fillText('H200', cx + 18, chipY + 15);
        }

        if (is8x && i < 7) {
          fctx.strokeStyle = `rgba(167, 139, 250, ${0.5 + pulse * 0.5})`;
          fctx.lineWidth = 2;
          fctx.beginPath();
          fctx.moveTo(cx + chipW, chipY + 12);
          fctx.lineTo(cx + chipW + 4, chipY + 12);
          fctx.stroke();
        }
      }
      fctx.restore();

      requestAnimationFrame(renderFabric);
    };

    syncUI();
    renderFabric();
  }

  // Wire all interactive controls to the ONE shared state
  document.getElementById('btn-sim-t0')?.addEventListener('click', () => spawnPacket('t0', 18));
  document.getElementById('btn-sim-t1')?.addEventListener('click', () => spawnPacket('t1', 18));
  document.getElementById('btn-sim-t2')?.addEventListener('click', () => spawnPacket('t2', 18));

  btnScale?.addEventListener('click', () => {
    const next8x = state.gpus !== 8;
    state.preset = next8x ? '8gpu-128vcpu-1600gb' : '1gpu-16vcpu-200gb';
    state.gpus = next8x ? 8 : 1;
    syncUI();
    spawnPacket('t2', 6);
  });

  const toggleReboot = () => {
    state.hostRebooted = !state.hostRebooted;
    if (state.hostRebooted) {
      state.packets = state.packets.filter((p) => p.tier !== 't2');
    }
    syncUI();
  };
  btnReboot?.addEventListener('click', toggleReboot);
  btnRebootFin?.addEventListener('click', toggleReboot);

  const toggleCloudTtl = () => {
    state.cloudTtl = !state.cloudTtl;
    syncUI();
  };
  btnCloudTtl?.addEventListener('click', toggleCloudTtl);
  btnCloudTtlFin?.addEventListener('click', toggleCloudTtl);

  document.querySelectorAll('[data-preset][data-gpus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = Number(btn.dataset.gpus);
      if (!Number.isFinite(g) || g <= 0) return;
      state.preset = btn.dataset.preset;
      state.gpus = g;
      syncUI();
      spawnPacket('t2', 4);
    });
  });

  document.querySelectorAll('[data-pricing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pricing]').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.spot = btn.dataset.pricing === 'spot';
      syncUI();
    });
  });

  document.getElementById('fin-nodes')?.addEventListener('input', (e) => {
    state.nodes = Number(e.target.value);
    syncUI();
  });
  document.getElementById('fin-hours')?.addEventListener('input', (e) => {
    state.hours = Number(e.target.value);
    syncUI();
  });

  const elBudgetInput = document.getElementById('fin-budget');
  const elBudgetVal = document.getElementById('fin-budget-val');
  const applyBudget = (val) => {
    const clean = Math.max(10, Math.min(100000, Math.round(Number(val) || 100)));
    state.budget = clean;
    if (elBudgetInput && Number(elBudgetInput.value) !== clean) elBudgetInput.value = String(clean);
    if (elBudgetVal) elBudgetVal.textContent = `$${clean.toLocaleString()}`;
    document.querySelectorAll('[data-budget-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.budgetPreset) === clean);
    });
    syncUI();
  };
  elBudgetInput?.addEventListener('input', (e) => {
    const raw = Number(e.target.value);
    if (!Number.isFinite(raw) || raw < 10) return;
    state.budget = Math.min(100000, Math.round(raw));
    if (elBudgetVal) elBudgetVal.textContent = `$${state.budget.toLocaleString()}`;
    document.querySelectorAll('[data-budget-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.budgetPreset) === state.budget);
    });
    syncUI();
  });
  document.querySelectorAll('[data-budget-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyBudget(btn.dataset.budgetPreset));
  });

  syncUI();

  // ── 5. IMAX 3D WEBGL CELESTIAL SPHERE (PORTED FROM GRAF.NIXNET.DEV) ───────
  if (!window.GrafCharts) {
    window.GrafCharts = {
      fmtBytesRate(bps, asBits = true) {
        const val = Math.max(0, Number(bps) || 0) * (asBits ? 8 : 1);
        const u = asBits ? ['bps', 'Kbps', 'Mbps', 'Gbps'] : ['B/s', 'KB/s', 'MB/s', 'GB/s'];
        let i = 0, v = val;
        while (v >= 1000 && i < u.length - 1) { v /= 1000; i++; }
        return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${u[i]}`;
      },
    };
  }

  const topoCanvas = document.getElementById('topology-canvas');
  const topoTooltip = document.getElementById('topo-tooltip');
  let webglTopo = null;

  function buildNebiusFleet(tick = 0) {
    const is8x = state.gpus === 8;
    const mult = is8x ? 8 : 1;
    const wave = 1 + 0.08 * Math.sin(tick * 0.7);
    return [
      {
        id: 'hex',
        label: is8x ? '8x H200 HGX' : 'H200 SXM',
        role: is8x ? '8x NVIDIA H200 SXM + 400G Quantum-2 IB' : 'NVIDIA H200 SXM (141 GB HBM3e · CUDA 13.0)',
        tier: 'core',
        accent: state.hostRebooted ? '#f87171' : '#a3e635',
        cpuPct: is8x ? 96 : 91,
        memPct: 90,
        latencyMs: 0,
        meshRxBps: 420_000_000 * mult * wave,
        meshTxBps: 680_000_000 * mult * wave,
        physRxBps: 180_000_000 * mult,
        physTxBps: 240_000_000 * mult,
      },
      {
        id: 'ai',
        label: 'vllm-h200',
        role: 'Qwen2.5-32B-AWQ · 1,505.2 tok/s @ c=32 ($0.997/1M)',
        tier: 'workstation',
        accent: '#5ef2c0',
        cpuPct: 94,
        memPct: 90,
        latencyMs: 0.19,
        meshRxBps: 310_000_000 * mult * wave,
        meshTxBps: 540_000_000 * mult * wave,
      },
      {
        id: 'graf',
        label: 'grafana',
        role: 'LGTM+P Stack · graf.nixnet.dev (62 H200 reqs live)',
        tier: 'hex-guest',
        accent: '#ff8a2b',
        cpuPct: 48,
        memPct: 62,
        latencyMs: 1.8,
        meshRxBps: 140_000_000 * wave,
        meshTxBps: 95_000_000,
      },
      {
        id: 'larry',
        label: 'mk8s-cp',
        role: 'Nebius MK8s v1.36.6 · Cilium + Hubble · 1m54s boot',
        tier: 'hex-guest',
        accent: '#38bdf8',
        cpuPct: 64,
        memPct: 54,
        latencyMs: 0.65,
        meshRxBps: 210_000_000 * wave,
        meshTxBps: 175_000_000,
      },
      {
        id: 'fnix',
        label: 'tier0-hex',
        role: 'Local AI Box · 55.0 tok/s · Demo PII Local Policy Route',
        tier: 'workstation',
        accent: '#c084fc',
        cpuPct: 72,
        memPct: 68,
        latencyMs: 1.2,
        meshRxBps: 165_000_000,
        meshTxBps: 195_000_000 * wave,
      },
      {
        id: 'nixnet',
        label: 's3-bucket',
        role: 'nixnet-customer-zero-2026 · 500 GiB Cap · PUT/GET 200',
        tier: 'hex-guest',
        accent: '#ffb347',
        cpuPct: 38,
        memPct: 44,
        latencyMs: 2.4,
        meshRxBps: 120_000_000 * wave,
        meshTxBps: 110_000_000,
      },
      {
        id: 'whi',
        label: 'infisical',
        role: 'Secrets Vault · 12 Nebius Keys SHA-256 Verified (0 in Git)',
        tier: 'hex-guest',
        accent: '#a78bfa',
        cpuPct: 24,
        memPct: 35,
        latencyMs: 3.1,
        meshRxBps: 45_000_000,
        meshTxBps: 38_000_000,
      },
      {
        id: 'gus',
        label: 'finops-guard',
        role: '4-Layer $100 Cap · Failure-Safe Auto-Destroy Timer',
        tier: 'workstation',
        accent: state.hostRebooted ? '#f87171' : '#a3e635',
        cpuPct: state.hostRebooted ? 98 : 31,
        memPct: 28,
        latencyMs: 1.5,
        meshRxBps: 62_000_000,
        meshTxBps: 54_000_000,
      },
      {
        id: 'vic',
        label: 'token-factory',
        role: 'Tier 1 Serverless Burst · api.tokenfactory.nebius.com (Parked F4)',
        tier: 'workstation',
        accent: '#38bdf8',
        cpuPct: 14,
        memPct: 20,
        latencyMs: 4.8,
        meshRxBps: 28_000_000,
        meshTxBps: 24_000_000,
      },
      {
        id: 'nas',
        label: 'ib-fabric',
        role: 'Quantum-2 400 Gb/s InfiniBand · GPUDirect RDMA (us-central1-a)',
        tier: 'hex-guest',
        accent: '#5ef2c0',
        cpuPct: is8x ? 88 : 42,
        memPct: 50,
        latencyMs: 0.42,
        meshRxBps: (is8x ? 950_000_000 : 185_000_000) * wave,
        meshTxBps: (is8x ? 950_000_000 : 185_000_000) * wave,
      },
    ];
  }

  function pushTopoUpdate(tick = 0) {
    if (!webglTopo) return;
    const is8x = state.gpus === 8;
    const powerW = is8x ? 4696 : 587;
    const tempC = is8x ? 62 : 35;
    const unifiGate = {
      available: true,
      wan: {
        rxBps: (is8x ? 620_000_000 : 145_000_000) * (1 + 0.06 * Math.sin(tick)),
        txBps: (is8x ? 540_000_000 : 120_000_000) * (1 + 0.06 * Math.cos(tick)),
        totalBps: (is8x ? 1_160_000_000 : 265_000_000),
      },
      lan: {
        totalBps: is8x ? 50_000_000_000 : 1_250_000_000,
      },
    };
    webglTopo.updateData(buildNebiusFleet(tick), powerW, tempC, unifiGate);
  }

  if (topoCanvas && window.THREE && window.TopologyConstellation) {
    webglTopo = new window.TopologyConstellation(topoCanvas, topoTooltip, () => {});
    let topoTick = 0;
    pushTopoUpdate(0);
    setInterval(() => {
      topoTick += 1;
      pushTopoUpdate(topoTick);
    }, 2500);

    // Re-sync 3D sphere immediately when 1x <-> 8x H200 or F3 Reboot toggles fire
    document.querySelectorAll('#btn-toggle-scale, #btn-sim-reboot, [data-preset][data-gpus]').forEach((el) => {
      el.addEventListener('click', () => setTimeout(() => {
        pushTopoUpdate(topoTick + 1);
        if (webglTopo && typeof webglTopo.setScale8x === 'function') {
          webglTopo.setScale8x(state.gpus === 8);
        }
      }, 40));
    });

    window.pulseTopoPlanet = (id) => {
      if (webglTopo && typeof webglTopo.pulsePlanet === 'function') {
        webglTopo.pulsePlanet(id || null);
      }
    };

    // Deterministic scale trigger for voice walkthrough (ignites 7 sibling H200 cores + 400G IB rings in 3D!)
    window.setNebiusScale8x = (enable8x) => {
      state.preset = enable8x ? '8gpu-128vcpu-1600gb' : '1gpu-16vcpu-200gb';
      state.gpus = enable8x ? 8 : 1;
      syncUI();
      pushTopoUpdate(topoTick + 1);
      if (webglTopo && typeof webglTopo.setScale8x === 'function') {
        webglTopo.setScale8x(Boolean(enable8x));
      }

      const vp = document.querySelector('.topo-viewport');
      if (vp) {
        vp.style.transition = 'box-shadow 0.45s ease';
        vp.style.boxShadow = enable8x
          ? 'inset 0 0 80px rgba(192, 132, 252, 0.45), 0 0 36px rgba(94, 242, 192, 0.35)'
          : '';
        const oldBanner = document.getElementById('topo-scale-banner');
        if (oldBanner) oldBanner.remove();
      }
    };
    if (btnTopoAdd7) {
      btnTopoAdd7.addEventListener('click', () => {
        if (typeof window.setNebiusScale8x === 'function') {
          window.setNebiusScale8x(state.gpus !== 8);
        }
      });
    }
  }
  // ── 6. INTERACTIVE CFO / CEO / CRO EXECUTIVE WORKBENCH (100% LOCAL) ───────
  const execOut = document.getElementById('exec-output-panel');
  if (execOut) {
    const VERTICALS = {
      fsi: {
        name: 'Financial Services (FSI)',
        stack: 'Nebius MK8s H200 + Cilium Multi-Tenant Isolation + Fine-Tuned Risk/Compliance LoRAs + cuQuantum Monte Carlo',
        useCase: 'Real-time fraud scoring, SEC/FINRA filing synthesis, and isolated client advisory models designed for tenant isolation via Cilium policies & dedicated LoRA adapters.',
        winPlay: 'Replace $15/1M frontier APIs with fine-tuned 32B AWQ on dedicated H200s ($0.997/1M burst) while routing MNPI locally on Tier 0.',
      },
      healthcare: {
        name: 'Healthcare & Behavioral Health',
        stack: 'Tier 0 Local-First Policy Routing (HIPAA / 42 CFR Part 2 reference pattern) + Nebius MK8s H200 for De-Identified Clinical & Research Inference',
        useCase: 'EHR intake triage, clinical discharge coding, prior-auth automation, and cuQuantum molecular docking on de-identified cohorts.',
        winPlay: 'Accelerate Legal & CISO architecture review with an inline local-first routing pattern designed to keep sensitive patient fields local (production requires audited DLP, signed BAA, and compliance validation).',
      },
      manufacturing: {
        name: 'Manufacturing & Industrial',
        stack: 'Nebius MK8s H200 + Multi-Tenant Vision/Telemetry LoRAs + S3 Object Storage + cuQuantum Materials Simulation',
        useCase: 'Predictive maintenance across plants, CAD/SOP copilot fine-tuned on proprietary manuals, and defect inspection at line speed.',
        winPlay: 'Fine-tune once on proprietary engineering specs and serve all factories from one shared multi-tenant Nebius GPU fleet.',
      },
      distribution: {
        name: 'Distribution & Logistics',
        stack: 'Nebius Token Factory (Peak Season Burst) + MK8s H200 Multi-Tenant Inference + cuQuantum Combinatorial Routing',
        useCase: 'Dynamic warehouse slotting, carrier contract negotiation copilots, demand forecasting, and multi-stop route optimization.',
        winPlay: 'Absorb holiday demand spikes on Token Factory ($0 idle) while running steady baseline inference on shared H200 silicon.',
      },
    };

    const execState = { role: 'cfo', vert: 'fsi' };

    const renderExec = () => {
      const users = Math.max(10, Number(document.getElementById('exec-users')?.value || 1500));
      const prompts = Math.max(1, Number(document.getElementById('exec-prompts')?.value || 25));
      const tokPerPrompt = Math.max(50, Number(document.getElementById('exec-tokens')?.value || 600));
      const apiRate = Math.max(1, Number(document.getElementById('exec-api-rate')?.value || 15));

      const monthlyTokensM = (users * prompts * 22 * tokPerPrompt) / 1e6; // 22 business days
      const frontierMonthly = monthlyTokensM * apiRate;
      const h200Nodes = Math.max(1, Math.ceil(monthlyTokensM / 1800));
      const dedicatedH200Monthly = h200Nodes * 3942; // 24/7 H200 SXM ($5.40/hr * 730h = $3,942/mo per node)
      const tokenFactoryMonthly = Math.max(15, monthlyTokensM * 0.90); // ~$0.90/1M blended serverless ($0 idle)
      const useDedicated = monthlyTokensM >= 300 && dedicatedH200Monthly < frontierMonthly;
      const nebiusMonthly = useDedicated ? dedicatedH200Monthly : tokenFactoryMonthly;
      const recommendedTier = useDedicated
        ? `${h200Nodes}x Dedicated H200 SXM (24/7 @ $5.40/hr)`
        : 'Nebius Token Factory ($0 idle; below 24/7 H200 breakeven)';
      const annualSavings = Math.max(0, (frontierMonthly - nebiusMonthly) * 12);
      const pctDrop = frontierMonthly > 0 ? Math.max(0, Math.round(((frontierMonthly - nebiusMonthly) / frontierMonthly) * 100)) : 0;
      const v = VERTICALS[execState.vert] || VERTICALS.fsi;

      let cardsHtml = '';
      if (execState.role === 'cfo') {
        cardsHtml = `
          <div class="exec-horizon-grid">
            <div class="exec-horizon"><div class="eh-t">SHORT TERM (0-90 DAYS)</div><p>Pilot fine-tuned 32B model + Token Factory burst ($0 idle) with hard $100-$2k TTL caps. Zero stranded CapEx.</p></div>
            <div class="exec-horizon"><div class="eh-t">MID TERM (3-12 MONTHS)</div><p>${useDedicated ? `Graduate steady traffic onto ${h200Nodes}x 24/7 Nebius H200 SXM ($${dedicatedH200Monthly.toLocaleString()}/mo vs $${Math.round(frontierMonthly).toLocaleString()}/mo frontier APIs).` : `Stay on Nebius Token Factory (~$${Math.round(tokenFactoryMonthly).toLocaleString()}/mo, $0 idle). A 24/7 H200 ($3,942/mo) only breaks even above ~300M+ tok/mo.`}</p></div>
            <div class="exec-horizon"><div class="eh-t">LONG TERM (12-36 MONTHS)</div><p>Multi-tenant Inference-as-a-Service across business units &amp; Customers: shared GPU fleet + LoRA adapters = compounding gross margin.</p></div>
          </div>`;
      } else if (execState.role === 'ceo') {
        cardsHtml = `
          <div class="exec-horizon-grid">
            <div class="exec-horizon"><div class="eh-t">FIRST-MOVER MOAT</div><p>Competitors renting generic chat APIs have zero moat. Fine-tuning on your proprietary data + serving on sovereign H200s builds durable IP.</p></div>
            <div class="exec-horizon"><div class="eh-t">AVOID THE ENTERPRISE CAPEX TRAP</div><p>Hyperscalers justify bespoke dedicated builds; enterprises win by sharing one secure multi-tenant Nebius GPU fabric across every division and Customer.</p></div>
            <div class="exec-horizon"><div class="eh-t">ORG READINESS</div><p>Upskill existing K8s/Platform teams into AI Ops (vLLM, DRA, evals, FinOps TTL) in weeks instead of hiring a separate siloed team.</p></div>
          </div>`;
      } else {
        cardsHtml = `
          <div class="exec-horizon-grid">
            <div class="exec-horizon"><div class="eh-t">LAND &amp; EXPAND VELOCITY</div><p>Start with a $100-$500 Customer Zero proof in 48 hours; expand to 8x H200 HGX + 400G IB with a 3-line Terraform change.</p></div>
            <div class="exec-horizon"><div class="eh-t">LEGAL / CISO UNBLOCKER</div><p>Local in-browser ROI workbench + reference inline PII/ePHI routing pattern jumpstarts enterprise security review on call one.</p></div>
            <div class="exec-horizon"><div class="eh-t">MULTI-TENANT REVENUE</div><p>Package your fine-tuned vertical model as secure multi-tenant Inference-as-a-Service for downstream Customers at software margins.</p></div>
          </div>`;
      }

      execOut.innerHTML = `
        <div class="exec-kpi-row">
          <div class="exec-kpi">
            <div class="ek-l">EST. MONTHLY VOLUME</div>
            <div class="ek-v cyan">${monthlyTokensM.toFixed(1)}M tok</div>
            <div class="ek-s">${users.toLocaleString()} seats &bull; ${prompts}/day &bull; ${tokPerPrompt} tok</div>
          </div>
          <div class="exec-kpi">
            <div class="ek-l">ANNUAL SAVINGS vs $${apiRate}/1M API</div>
            <div class="ek-v">$${Math.round(annualSavings).toLocaleString()}/yr</div>
            <div class="ek-s">${pctDrop}% drop ($${Math.round(nebiusMonthly).toLocaleString()}/mo vs $${Math.round(frontierMonthly).toLocaleString()}/mo)</div>
          </div>
          <div class="exec-kpi">
            <div class="ek-l">RIGHT-SIZED NEBIUS TIER</div>
            <div class="ek-v amber">${useDedicated ? `${h200Nodes}x H200 SXM` : 'Token Factory'}</div>
            <div class="ek-s">${recommendedTier}</div>
          </div>
        </div>
        ${cardsHtml}
        <div class="exec-vert-box">
          <strong>${v.name} Playbook | Recommended Nebius Stack:</strong> ${v.stack}.<br>
          <strong>High-ROI Use Case:</strong> ${v.useCase} <strong>Win Play:</strong> ${v.winPlay}
        </div>
      `;
    };

    document.querySelectorAll('[data-exec-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-exec-role]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        execState.role = btn.dataset.execRole;
        renderExec();
      });
    });
    document.querySelectorAll('[data-exec-vert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-exec-vert]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        execState.vert = btn.dataset.execVert;
        renderExec();
      });
    });
    const execFieldIds = ['exec-users', 'exec-prompts', 'exec-tokens', 'exec-api-rate'];
    execFieldIds.forEach((id, idx) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener('input', renderExec);
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Tab' && !e.shiftKey && idx === execFieldIds.length - 1) {
          e.preventDefault();
          renderExec();
          const first = document.getElementById(execFieldIds[0]);
          if (first) { first.focus(); first.select(); }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          renderExec();
          const next = document.getElementById(execFieldIds[(idx + 1) % execFieldIds.length]);
          if (next) { next.focus(); next.select(); }
        }
      });
    });
    renderExec();
  }
})();
