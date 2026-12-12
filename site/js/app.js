/* ==========================================================================
   nebius.nixfred.com — Coupled 3-Tier Hybrid AI Fabric + $100 FinOps Cockpit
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

  // ── 3. ONE SHARED COUPLED STATE (FABRIC CANVAS + FINOPS SIMULATOR) ────────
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
    packets: [],
    counts: { t0: 142, t1: 0, t2: 64 },
    frame: 0,
  };

  const elSilicon = document.getElementById('ft-silicon');
  const elHbm = document.getElementById('ft-hbm');
  const elFabric = document.getElementById('ft-fabric');
  const elRouted = document.getElementById('ft-routed');
  const btnScale = document.getElementById('btn-toggle-scale');
  const btnReboot = document.getElementById('btn-sim-reboot');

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
    const ratePerGpu = state.spot ? state.spotCapPerGpu : state.onDemandPerGpu;
    const hourly = ratePerGpu * state.gpus * state.nodes;
    const projected = state.hostRebooted ? state.budget + hourly * 6 : hourly * state.hours;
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
    if (btnReboot) {
      btnReboot.textContent = state.hostRebooted ? 'Restore Timer (Reset F3)' : 'Simulate Host Reboot (F3)';
      btnReboot.style.background = state.hostRebooted ? 'rgba(248,113,113,0.22)' : 'rgba(255,255,255,0.04)';
    }

    // Sync preset buttons
    document.querySelectorAll('[data-preset]').forEach((b) => {
      b.classList.toggle('selected', b.dataset.preset === state.preset);
    });

    // FinOps panel
    if (elNodesVal) elNodesVal.textContent = `${state.nodes} node(s) (${state.nodes * state.gpus} GPU)`;
    if (elHoursVal) elHoursVal.textContent = `${state.hours} hour(s)`;
    if (elHourly) elHourly.textContent = `$${hourly.toFixed(2)}/hr`;
    if (elProjected) {
      elProjected.textContent = state.hostRebooted
        ? `DRAINING ($${projected.toFixed(2)} > $${state.budget})`
        : `$${projected.toFixed(2)} / $${state.budget}`;
    }

    if (elBarFill) {
      elBarFill.style.width = `${pct}%`;
      elBarFill.classList.toggle('over', over || state.hostRebooted);
    }
    if (elVerdictBox) elVerdictBox.classList.toggle('refused', over || state.hostRebooted);

    if (state.hostRebooted) {
      if (elVerdictTitle) elVerdictTitle.textContent = 'FINDING F3: HOST REBOOTED — TRANSIENT TIMER LOST!';
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `systemd-run timer vanished on reboot while H200 nodes stayed lit ($${hourly.toFixed(2)}/hr). Nebius budget alerts only email — this is why Finding F3 proposes a cloud-side GPU node-group TTL.`;
      }
      if (elCmd) elCmd.textContent = '# MANUAL RECOVERY REQUIRED: make destroy   (timer did not survive host reboot)';
    } else if (over) {
      if (elVerdictTitle) elVerdictTitle.textContent = 'REFUSED BEFORE TOFU RUNS (EXCEEDS $100 PREPAID CAP)';
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `Projected $${projected.toFixed(2)} exceeds BUDGET_USD=$${state.budget}. Lower HOURS, switch to 1x H200, or enable Preemptible Max Price.`;
      }
      if (elCmd) {
        elCmd.textContent = `# BLOCKED: make apply HOURS=${state.hours} BUDGET_USD=${state.budget}  ($${projected.toFixed(2)} > $${state.budget})`;
      }
    } else {
      if (elVerdictTitle) elVerdictTitle.textContent = `APPROVED — ARMS ${state.hours}h AUTO-DESTROY TIMER`;
      if (elVerdictDesc) {
        elVerdictDesc.textContent =
          `Projected $${projected.toFixed(2)} fits inside $${state.budget} cap. Preflight passes, apply runs, and systemd-run schedules nebius-customer-zero-autodestroy.timer.`;
      }
      if (elCmd) {
        elCmd.textContent = `make apply HOURS=${state.hours} BUDGET_USD=${state.budget}  # ${state.preset} x${state.nodes} (${state.spot ? 'spot cap $2.500/GPU-hr' : 'on-demand'})`;
      }
    }
  }

  function spawnPacket(tier, burst = 4) {
    const colors = { t0: '#ffb347', t1: '#38bdf8', t2: '#a3e635' };
    for (let i = 0; i < burst; i++) {
      state.packets.push({
        tier,
        t: -i * 0.14,
        speed: 0.018 + Math.random() * 0.006,
        color: colors[tier],
      });
    }
    state.counts[tier] += burst;
    syncUI();
  }

  // ── 4. CANVAS RENDERER ────────────────────────────────────────────────────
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

    // Ambient traffic only on active tiers (T0 local + T2 MK8s; T1 is parked until preview clicked)
    setInterval(() => {
      spawnPacket(Math.random() < 0.55 ? 't0' : 't2', 1);
    }, 1700);

    const drawNode = (x, y, w, h, border, glow, title, sub, badge, dashed = false) => {
      fctx.save();
      fctx.shadowColor = glow;
      fctx.shadowBlur = dashed ? 8 : 18;
      fctx.fillStyle = dashed ? 'rgba(10, 15, 28, 0.72)' : 'rgba(10, 15, 28, 0.92)';
      fctx.strokeStyle = border;
      fctx.lineWidth = 1.5;
      if (dashed) fctx.setLineDash([5, 4]);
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

    const drawCurve = (x1, y1, x2, y2, color, dashed = false) => {
      const cx1 = x1 + (x2 - x1) * 0.5;
      fctx.save();
      fctx.strokeStyle = color;
      fctx.lineWidth = dashed ? 1.3 : 2.1;
      fctx.globalAlpha = dashed ? 0.30 : 0.55;
      if (dashed) fctx.setLineDash([5, 5]);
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

      fctx.strokeStyle = 'rgba(255,255,255,0.03)';
      fctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 36) { fctx.beginPath(); fctx.moveTo(gx, 0); fctx.lineTo(gx, H); fctx.stroke(); }
      for (let gy = 0; gy < H; gy += 36) { fctx.beginPath(); fctx.moveTo(0, gy); fctx.lineTo(W, gy); fctx.stroke(); }

      const routerX = 24;
      const routerY = H / 2 - 42;
      const routerW = Math.min(176, W * 0.28);
      const routerH = 84;
      const srcX = routerX + routerW;
      const srcY = routerY + routerH / 2;

      const destW = Math.min(242, W * 0.40);
      const destX = W - destW - 22;

      const t0Y = 26;
      const t1Y = 128;
      const t2Y = 230;

      const is8x = state.gpus === 8;
      const t2Color = state.hostRebooted ? '#f87171' : '#a3e635';

      drawCurve(srcX, srcY, destX, t0Y + 34, '#ffb347', false);
      drawCurve(srcX, srcY, destX, t1Y + 34, '#38bdf8', true);
      drawCurve(srcX, srcY, destX, t2Y + 48, t2Color, false);

      state.packets = state.packets.filter((p) => p.t <= 1.02);
      for (const p of state.packets) {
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

      drawNode(
        routerX, routerY, routerW, routerH,
        '#5ef2c0', 'rgba(94, 242, 192, 0.30)',
        'NixNet AI Router',
        'Single OpenAI-compat API',
        'INGRESS // POLICY'
      );

      drawNode(
        destX, t0Y, destW, 68,
        '#ffb347', 'rgba(255, 179, 71, 0.28)',
        'Tier 0: Local hex (128 GB)',
        'PII / Sensitive stays 100% on-prem',
        'SOVEREIGN // $0 EGRESS'
      );

      drawNode(
        destX, t1Y, destW, 68,
        '#38bdf8', 'rgba(56, 189, 248, 0.18)',
        'Tier 1: Nebius Token Factory',
        'Serverless burst ($0 idle, pay/token)',
        'PARKED // SEPARATE BILLING',
        true
      );

      drawNode(
        destX, t2Y, destW, 102,
        t2Color, state.hostRebooted ? 'rgba(248, 113, 113, 0.45)' : 'rgba(163, 230, 53, 0.35)',
        is8x ? `Tier 2: MK8s 8x H200 (x${state.nodes})` : `Tier 2: MK8s 1x H200 (x${state.nodes})`,
        state.hostRebooted
          ? 'HOST REBOOTED — TIMER GONE, BILLING LIVE!'
          : (is8x ? 'Quantum-2 400 Gb/s IB + NVSwitch' : `141 GB HBM3e ($${(state.spot ? 2.5 : 5.4).toFixed(2)}/GPU-hr)`),
        state.hostRebooted ? 'FINDING F3 // NO CLOUD TTL' : (is8x ? 'us-central1-a // RDMA MESH' : 'us-central1 // PLAN: 5 TO ADD')
      );

      const chipCount = is8x ? 8 : 1;
      const chipY = t2Y + 66;
      const chipW = is8x ? Math.floor((destW - 24 - 7 * 4) / 8) : 54;
      for (let i = 0; i < chipCount; i++) {
        const cx = destX + 12 + i * (chipW + 4);
        const pulse = 0.55 + 0.45 * Math.sin(state.frame * 0.08 + i * 0.7);
        fctx.fillStyle = state.hostRebooted
          ? `rgba(248, 113, 113, ${0.28 + pulse * 0.45})`
          : `rgba(163, 230, 53, ${0.22 + pulse * 0.45})`;
        fctx.strokeStyle = t2Color;
        fctx.lineWidth = 1;
        fctx.beginPath();
        fctx.roundRect(cx, chipY, chipW, 22, 4);
        fctx.fill();
        fctx.stroke();

        if (is8x && i < 7) {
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

    syncUI();
    renderFabric();
  }

  // Wire all interactive controls to the ONE shared state
  document.getElementById('btn-sim-t0')?.addEventListener('click', () => spawnPacket('t0', 5));
  document.getElementById('btn-sim-t1')?.addEventListener('click', () => spawnPacket('t1', 5));
  document.getElementById('btn-sim-t2')?.addEventListener('click', () => spawnPacket('t2', 5));

  btnScale?.addEventListener('click', () => {
    const next8x = state.gpus !== 8;
    state.preset = next8x ? '8gpu-128vcpu-1600gb' : '1gpu-16vcpu-200gb';
    state.gpus = next8x ? 8 : 1;
    syncUI();
    spawnPacket('t2', 6);
  });

  btnReboot?.addEventListener('click', () => {
    state.hostRebooted = !state.hostRebooted;
    syncUI();
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.preset = btn.dataset.preset;
      state.gpus = Number(btn.dataset.gpus);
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

  syncUI();

  // ── 5. 3D INTERACTIVE H200 SXM + QUANTUM-2 INFINIBAND CONSTELLATION ───────
  const c3d = document.getElementById('constellation-3d');
  const ctx3 = c3d ? c3d.getContext('2d') : null;
  const c3dModeEl = document.getElementById('c3d-mode');

  if (c3d && ctx3) {
    let yaw = 0.4;
    let pitch = 0.32;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const resize3d = () => {
      const rect = c3d.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c3d.width = Math.max(320, Math.floor(rect.width * dpr));
      c3d.height = Math.floor(440 * dpr);
      ctx3.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize3d();
    window.addEventListener('resize', resize3d);

    c3d.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.008;
      pitch = Math.max(-1.1, Math.min(1.1, pitch + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    const project = (x, y, z, cx, cy) => {
      const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = x * cyaw - z * syaw;
      const z1 = x * syaw + z * cyaw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const fov = 560;
      const scale = fov / (fov + z2 + 240);
      return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, s: scale };
    };

    const satellites = [
      { label: 'Tier 0: Local hex', sub: '128 GB Sovereign', r: 195, ang: 0.2, y: -48, color: '#ffb347' },
      { label: 'Tier 1: Token Factory', sub: 'Parked (Sep Billing)', r: 215, ang: 1.35, y: 52, color: '#38bdf8' },
      { label: 'MK8s Control Plane', sub: 'v1.36.6 // NixNet', r: 185, ang: 2.45, y: -56, color: '#5ef2c0' },
      { label: 'S3 Object Storage', sub: 'nixnet-customer-zero-2026', r: 210, ang: 3.55, y: 46, color: '#ffb347' },
      { label: 'Grafana LGTM+P', sub: 'grafana.nixfred.com', r: 190, ang: 4.65, y: -36, color: '#ff6b00' },
      { label: 'whi Infisical Vault', sub: '12 Keys SHA-256', r: 205, ang: 5.55, y: 40, color: '#a78bfa' },
    ];

    let t3 = 0;
    const render3d = () => {
      t3 += 0.008;
      if (!dragging) yaw += 0.0045;

      const W = c3d.getBoundingClientRect().width || 900;
      const H = 440;
      const cx = W / 2;
      const cy = H / 2;
      ctx3.clearRect(0, 0, W, H);

      const is8x = state.gpus === 8;
      const coreColor = state.hostRebooted ? '#f87171' : '#a3e635';
      if (c3dModeEl) {
        c3dModeEl.textContent = state.hostRebooted
          ? 'ALERT: FINDING F3 — HOST REBOOTED, H200 CORE STILL LIT!'
          : (is8x ? 'CORE: 8x H200 HGX + 400 Gb/s QUANTUM-2 INFINIBAND' : 'CORE: 1x H200 SXM (141 GB HBM3e)');
        c3dModeEl.style.color = state.hostRebooted ? '#f87171' : '#bef264';
      }

      // Orbit rings
      for (const ringR of [110, 195]) {
        ctx3.beginPath();
        for (let i = 0; i <= 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const p = project(Math.cos(a) * ringR, 0, Math.sin(a) * ringR, cx, cy);
          if (i === 0) ctx3.moveTo(p.x, p.y); else ctx3.lineTo(p.x, p.y);
        }
        ctx3.strokeStyle = ringR === 110 ? 'rgba(167,139,250,0.22)' : 'rgba(56,189,248,0.14)';
        ctx3.lineWidth = 1;
        ctx3.stroke();
      }

      // Central H200 die(s): 1 glowing core or 8-GPU HGX ring wired with NVLink + IB filaments
      const gpuPts = [];
      if (is8x) {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + t3 * 0.7;
          const yOff = (i % 2 === 0 ? -24 : 24);
          gpuPts.push(project(Math.cos(a) * 82, yOff, Math.sin(a) * 82, cx, cy));
        }
        // NVSwitch + Quantum-2 IB mesh edges between all 8 GPUs
        for (let i = 0; i < 8; i++) {
          for (let j = i + 1; j < 8; j++) {
            const adj = (j - i === 1) || (i === 0 && j === 7) || (j - i === 4);
            ctx3.beginPath();
            ctx3.moveTo(gpuPts[i].x, gpuPts[i].y);
            ctx3.lineTo(gpuPts[j].x, gpuPts[j].y);
            ctx3.strokeStyle = adj ? 'rgba(167,139,250,0.65)' : 'rgba(56,189,248,0.20)';
            ctx3.lineWidth = adj ? 1.8 : 0.8;
            ctx3.stroke();
          }
        }
      } else {
        gpuPts.push(project(0, 0, 0, cx, cy));
      }

      // Orbiting satellites + glowing filaments to core
      const satProj = satellites.map((sat, idx) => {
        const a = sat.ang + t3 * 0.25;
        const p = project(Math.cos(a) * sat.r, sat.y, Math.sin(a) * sat.r, cx, cy);
        return { ...sat, p, idx };
      });

      const centerP = project(0, 0, 0, cx, cy);
      for (const s of satProj) {
        ctx3.beginPath();
        ctx3.moveTo(centerP.x, centerP.y);
        ctx3.lineTo(s.p.x, s.p.y);
        ctx3.strokeStyle = s.color;
        ctx3.globalAlpha = 0.28;
        ctx3.lineWidth = 1.4;
        ctx3.stroke();
        ctx3.globalAlpha = 1;

        // Animated telemetry comet along filament
        const ct = (t3 * 1.4 + s.idx * 0.19) % 1;
        const comX = centerP.x + (s.p.x - centerP.x) * ct;
        const comY = centerP.y + (s.p.y - centerP.y) * ct;
        ctx3.save();
        ctx3.shadowColor = s.color;
        ctx3.shadowBlur = 12;
        ctx3.fillStyle = s.color;
        ctx3.beginPath();
        ctx3.arc(comX, comY, 3.2, 0, Math.PI * 2);
        ctx3.fill();
        ctx3.restore();
      }

      // Draw GPU core nodes
      for (let i = 0; i < gpuPts.length; i++) {
        const p = gpuPts[i];
        const rad = is8x ? 14 * p.s : 28 * p.s;
        ctx3.save();
        ctx3.shadowColor = coreColor;
        ctx3.shadowBlur = 24;
        ctx3.fillStyle = state.hostRebooted ? 'rgba(248,113,113,0.32)' : 'rgba(163,230,53,0.28)';
        ctx3.strokeStyle = coreColor;
        ctx3.lineWidth = 2;
        ctx3.beginPath();
        ctx3.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx3.fill();
        ctx3.stroke();
        ctx3.restore();

        ctx3.fillStyle = '#ffffff';
        ctx3.font = `700 ${Math.max(9, Math.round(10 * p.s))}px "JetBrains Mono", monospace`;
        ctx3.textAlign = 'center';
        ctx3.fillText(is8x ? `H200-${i}` : 'H200 SXM', p.x, p.y + 3);
      }

      // Depth-sorted satellites
      satProj.sort((a, b) => b.p.z - a.p.z);
      for (const s of satProj) {
        const r = Math.max(6, 10 * s.p.s);
        ctx3.save();
        ctx3.shadowColor = s.color;
        ctx3.shadowBlur = 16;
        ctx3.fillStyle = s.color;
        ctx3.beginPath();
        ctx3.arc(s.p.x, s.p.y, r, 0, Math.PI * 2);
        ctx3.fill();
        ctx3.restore();

        ctx3.textAlign = 'left';
        ctx3.fillStyle = '#eef3fb';
        ctx3.font = `700 ${Math.max(10, Math.round(12 * s.p.s))}px "Kanit", sans-serif`;
        ctx3.fillText(s.label, s.p.x + r + 8, s.p.y - 2);
        ctx3.fillStyle = '#9eb0c9';
        ctx3.font = `400 ${Math.max(9, Math.round(10 * s.p.s))}px "JetBrains Mono", monospace`;
        ctx3.fillText(s.sub, s.p.x + r + 8, s.p.y + 12);
      }

      requestAnimationFrame(render3d);
    };
    render3d();
  }
})();
