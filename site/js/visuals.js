/* ============================================================================
   nebius.nixfred.com // Interactive Section Visualizations (60fps HiDPI Canvas)
   1. FinOps Burn-Rate Oscilloscope & F3 Reboot Breach Curve (#finops-viz-canvas)
   2. Live H200 SXM Concurrency / Unit-Cost / HBM3e Studio (#h200-bench-canvas)
   3. Customer Zero Product Feedback Impact Radar (#feedback-matrix-canvas)
   ============================================================================ */
(() => {
  'use strict';

  const DPR = () => Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas(canvas, heightPx) {
    const w = Math.max(300, Math.floor(canvas.getBoundingClientRect().width || 900));
    const dpr = DPR();
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(heightPx * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(heightPx * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: w, H: heightPx };
  }

  /* ── 1. FINOPS BURN-RATE OSCILLOSCOPE (#finops-viz-canvas) ────────────────── */
  const finCanvas = document.getElementById('finops-viz-canvas');
  if (finCanvas) {
    let t = 0;
    const readFinState = () => {
      const presetBtn = document.querySelector('[data-preset].selected');
      const priceBtn = document.querySelector('[data-pricing].selected');
      const gpus = Number(presetBtn?.dataset.gpus || 1);
      const pricing = priceBtn?.dataset.pricing || 'ondemand';
      const nodes = Number(document.getElementById('fin-nodes')?.value || 1);
      const hours = Number(document.getElementById('fin-hours')?.value || 2);
      const rebooted = Boolean(document.getElementById('btn-sim-reboot')?.classList.contains('active'));
      const ratePerGpu = pricing === 'spot' ? 2.5 : 5.4;
      const hourly = gpus * nodes * ratePerGpu;
      return { gpus, pricing, nodes, hours, rebooted, hourly, projected: hourly * hours };
    };

    const drawFin = () => {
      t += 0.03;
      const { hourly, hours, projected, rebooted } = readFinState();
      const { ctx, W, H } = sizeCanvas(finCanvas, 230);
      ctx.clearRect(0, 0, W, H);

      const pad = { l: 56, r: 26, t: 28, b: 36 };
      const cw = W - pad.l - pad.r;
      const ch = H - pad.t - pad.b;
      const maxH = 24;
      const maxUsd = Math.max(130, projected * 1.15, rebooted ? hourly * 14 : 130);

      const xFor = (h) => pad.l + (h / maxH) * cw;
      const yFor = (usd) => pad.t + ch - Math.min(1, usd / maxUsd) * ch;

      // Subtle grid
      ctx.strokeStyle = 'rgba(148,163,184,0.10)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = pad.t + (ch / 4) * g;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
        const val = Math.round(maxUsd * (1 - g / 4));
        ctx.fillStyle = '#64748b';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`$${val}`, pad.l - 8, y + 3);
      }
      for (const hr of [0, 4, 8, 12, 16, 20, 24]) {
        const x = xFor(hr);
        ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ch); ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${hr}h`, x, H - 12);
      }

      // $100 Prepaid Budget Redline
      const y100 = yFor(100);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = 'rgba(248,113,113,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(pad.l, y100); ctx.lineTo(W - pad.r, y100); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#f87171';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('$100 PREPAID CAP', W - pad.r - 4, y100 - 6);

      // Guarded ramp area up to HOURS
      const stopH = Math.min(maxH, hours);
      const xStop = xFor(stopH);
      const yStop = yFor(hourly * stopH);
      const overCap = projected > 100;
      const lineCol = rebooted || overCap ? '#f87171' : '#a3e635';

      const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
      grad.addColorStop(0, rebooted || overCap ? 'rgba(248,113,113,0.34)' : 'rgba(163,230,53,0.30)');
      grad.addColorStop(1, 'rgba(5,9,18,0.02)');
      ctx.beginPath();
      ctx.moveTo(xFor(0), yFor(0));
      ctx.lineTo(xStop, yStop);
      ctx.lineTo(xStop, yFor(0));
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Glowing burn curve
      ctx.save();
      ctx.shadowColor = lineCol;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(xFor(0), yFor(0));
      ctx.lineTo(xStop, yStop);
      ctx.stroke();
      ctx.restore();

      // Animated pulse comet riding along burn ramp
      const frac = (t * 0.35) % 1;
      const px = xFor(stopH * frac);
      const py = yFor(hourly * stopH * frac);
      ctx.save();
      ctx.shadowColor = lineCol;
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (!rebooted) {
        // Auto-Destroy TTL Laser Gate
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(xStop, pad.t); ctx.lineTo(xStop, pad.t + ch); ctx.stroke();
        ctx.restore();

        // Flat $0 post-destroy line
        ctx.strokeStyle = 'rgba(94,242,192,0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(xStop, yFor(0) - 2); ctx.lineTo(W - pad.r, yFor(0) - 2); ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = xStop > W - 165 ? 'right' : 'left';
        const lx = xStop > W - 165 ? xStop - 6 : xStop + 6;
        ctx.fillText(`AUTO-DESTROY @ ${hours}h ($${projected.toFixed(0)})`, lx, pad.t + 12);
      } else {
        // F3 Runaway breach curve past HOURS!
        const pulseAlpha = 0.55 + 0.45 * Math.sin(t * 4);
        ctx.save();
        ctx.strokeStyle = `rgba(248,113,113,${pulseAlpha})`;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(xStop, yStop);
        ctx.lineTo(xFor(maxH), yFor(hourly * maxH));
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#f87171';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('F3 BREACH: TIMER LOST ON REBOOT — UNBOUNDED BURN!', pad.l + 8, pad.t + 14);
      }

      requestAnimationFrame(drawFin);
    };
    drawFin();
  }

  /* ── 2. LIVE H200 SXM BENCHMARK & ECONOMICS STUDIO (#h200-bench-canvas) ───── */
  const benchCanvas = document.getElementById('h200-bench-canvas');
  if (benchCanvas) {
    const data = [
      { c: 'c=1',  tps: 79.0,   p50: 2.20, watts: 489, cost1m: 18.99 },
      { c: 'c=4',  tps: 226.0,  p50: 3.34, watts: 510, cost1m: 6.64 },
      { c: 'c=8',  tps: 530.9,  p50: 2.78, watts: 527, cost1m: 2.83 },
      { c: 'c=16', tps: 984.0,  p50: 3.04, watts: 546, cost1m: 1.52 },
      { c: 'c=32', tps: 1505.2, p50: 3.99, watts: 587, cost1m: 0.997 },
    ];
    let mode = 'tps'; // 'tps' | 'cost' | 'vram'
    let hoverIdx = -1;
    let anim = 0;

    document.querySelectorAll('[data-bench-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-bench-mode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.benchMode;
        anim = 0;
      });
    });

    benchCanvas.addEventListener('pointermove', (e) => {
      const r = benchCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const padL = 62, padR = 62;
      const cw = r.width - padL - padR;
      const idx = Math.floor(((mx - padL) / cw) * data.length);
      hoverIdx = idx >= 0 && idx < data.length ? idx : -1;
    });
    benchCanvas.addEventListener('pointerleave', () => { hoverIdx = -1; });

    let t = 0;
    const drawBench = () => {
      t += 0.03;
      anim = Math.min(1, anim + 0.06);
      const ease = 1 - Math.pow(1 - anim, 3);
      const { ctx, W, H } = sizeCanvas(benchCanvas, 290);
      ctx.clearRect(0, 0, W, H);

      if (mode === 'vram') {
        // 143.8 GiB HBM3e Memory Map visualization
        const cx = W * 0.30, cy = H * 0.52, R = Math.min(92, H * 0.36);
        const total = 143771;
        const segments = [
          { label: 'Qwen2.5-32B-AWQ Weights', mib: 19400, color: '#38bdf8' },
          { label: 'vLLM PagedAttention KV Pool', mib: 110411, color: '#a3e635' },
          { label: 'Free Headroom (CUDA/Peak)', mib: 13960, color: '#475569' },
        ];
        let start = -Math.PI / 2;
        for (const seg of segments) {
          const sweep = (seg.mib / total) * Math.PI * 2 * ease;
          ctx.save();
          ctx.shadowColor = seg.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(cx, cy, R, start, start + sweep);
          ctx.strokeStyle = seg.color;
          ctx.lineWidth = 26;
          ctx.stroke();
          ctx.restore();
          start += sweep;
        }
        ctx.fillStyle = '#eef3fb';
        ctx.font = '800 22px "Kanit", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('143.8 GiB', cx, cy - 2);
        ctx.fillStyle = '#5ef2c0';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText('HBM3e @ 4.8 TB/s', cx, cy + 18);

        // Legend & real nvidia-smi telemetry cards on right
        const lx = Math.max(cx + R + 42, W * 0.52);
        let ly = 56;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9eb0c9';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('LIVE POD VRAM ALLOCATION (Driver 580.196.07 · CUDA 13.0)', lx, 34);
        for (const seg of segments) {
          ctx.fillStyle = seg.color;
          ctx.fillRect(lx, ly - 10, 12, 12);
          ctx.fillStyle = '#eef3fb';
          ctx.font = '700 13px "Kanit", sans-serif';
          ctx.fillText(seg.label, lx + 20, ly);
          ctx.fillStyle = '#9eb0c9';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillText(`${(seg.mib / 1024).toFixed(1)} GiB (${((seg.mib / total) * 100).toFixed(1)}%)`, lx + 20, ly + 16);
          ly += 52;
        }
        ctx.fillStyle = '#5ef2c0';
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillText('Total Used: 129,811 / 143,771 MiB (90.3%)  |  Idle Temp: 35°C  |  Peak: 587W / 700W', lx, H - 24);
        requestAnimationFrame(drawBench);
        return;
      }

      const pad = { l: 64, r: 64, t: 36, b: 44 };
      const cw = W - pad.l - pad.r;
      const ch = H - pad.t - pad.b;
      const maxVal = mode === 'tps' ? 1650 : 21;
      const slotW = cw / data.length;
      const barW = Math.min(68, slotW * 0.52);

      // Horizontal grid lines
      ctx.strokeStyle = 'rgba(148,163,184,0.10)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = pad.t + (ch / 4) * g;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
        const v = maxVal * (1 - g / 4);
        ctx.fillStyle = '#64748b';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(mode === 'tps' ? `${Math.round(v)}` : `$${v.toFixed(0)}`, pad.l - 10, y + 3);
      }

      // Right axis label (Power W)
      ctx.fillStyle = '#ffb347';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('700W TDP', W - pad.r + 8, pad.t + 8);
      ctx.fillText('450W', W - pad.r + 8, pad.t + ch);

      const powerPts = [];
      data.forEach((d, i) => {
        const cx = pad.l + slotW * (i + 0.5);
        const val = mode === 'tps' ? d.tps : d.cost1m;
        const bh = (val / maxVal) * ch * ease;
        const bx = cx - barW / 2;
        const by = pad.t + ch - bh;
        const isHov = i === hoverIdx;

        const g = ctx.createLinearGradient(0, by, 0, pad.t + ch);
        if (mode === 'tps') {
          g.addColorStop(0, i === 4 ? '#a3e635' : '#38bdf8');
          g.addColorStop(1, i === 4 ? 'rgba(163,230,53,0.14)' : 'rgba(56,189,248,0.12)');
        } else {
          g.addColorStop(0, i === 4 ? '#5ef2c0' : '#f59e0b');
          g.addColorStop(1, i === 4 ? 'rgba(94,242,192,0.16)' : 'rgba(245,158,11,0.12)');
        }

        ctx.save();
        if (isHov || i === 4) {
          ctx.shadowColor = mode === 'tps' ? '#a3e635' : '#5ef2c0';
          ctx.shadowBlur = isHov ? 20 : 12;
        }
        ctx.fillStyle = g;
        ctx.fillRect(bx, by, barW, bh);
        ctx.strokeStyle = isHov ? '#ffffff' : (i === 4 ? '#a3e635' : 'rgba(56,189,248,0.6)');
        ctx.lineWidth = isHov ? 2 : 1.2;
        ctx.strokeRect(bx, by, barW, bh);
        ctx.restore();

        // Value label above bar
        ctx.fillStyle = '#eef3fb';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(mode === 'tps' ? `${d.tps.toFixed(0)} tok/s` : `$${d.cost1m}`, cx, by - 8);

        // X-axis concurrency + p50
        ctx.fillStyle = isHov ? '#ffffff' : '#cbd5e1';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(d.c, cx, pad.t + ch + 18);
        ctx.fillStyle = '#64748b';
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillText(`${d.p50.toFixed(2)}s p50`, cx, pad.t + ch + 32);

        // Power curve coordinate (450W -> 700W)
        const py = pad.t + ch - ((d.watts - 450) / 250) * ch;
        powerPts.push({ x: cx, y: py, w: d.watts });
      });

      // Overlay animated GPU power curve (489W -> 587W)
      ctx.save();
      ctx.strokeStyle = '#ffb347';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#ffb347';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      powerPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      for (const p of powerPts) {
        ctx.fillStyle = '#ffb347';
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(5, 9, 18, 0.85)';
        ctx.fillRect(p.x - 19, p.y + 6, 38, 13);
        ctx.fillStyle = '#ffd999';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${p.w}W`, p.x, p.y + 16);
      }
      ctx.restore();

      // Top subtitle
      ctx.fillStyle = '#9eb0c9';
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        mode === 'tps'
          ? '19x THROUGHPUT SCALING (79 -> 1,505.2 tok/s) WHILE POWER MOVES ONLY 489W -> 587W'
          : 'EFFECTIVE GPU-ONLY UNIT COST COLLAPSES 19x ($18.99 -> $0.997 / 1M OUTPUT TOKENS @ $5.40/HR)',
        pad.l, 18,
      );

      requestAnimationFrame(drawBench);
    };
    drawBench();
  }

  /* ── 3. PRODUCT FEEDBACK IMPACT RADAR (#feedback-matrix-canvas) ───────────── */
  const fbCanvas = document.getElementById('feedback-matrix-canvas');
  if (fbCanvas) {
    // x = Implementation Effort (0.1 easy -> 0.9 hard), y = Customer Friction Impact (0.1 low -> 0.95 critical)
    const nodes = [
      { id: 'F1', label: 'OpenTofu Registry Mirror', x: 0.22, y: 0.68, col: '#38bdf8' },
      { id: 'F2', label: 'Spot PricingPolicy Lock',  x: 0.62, y: 0.80, col: '#ffb347' },
      { id: 'F3', label: 'Cloud-Side GPU Node TTL',  x: 0.72, y: 0.92, col: '#f87171' },
      { id: 'F4', label: 'Unified TF Billing + CLI', x: 0.54, y: 0.72, col: '#38bdf8' },
      { id: 'F5', label: 'Endpoint https:// Docs',   x: 0.14, y: 0.42, col: '#5ef2c0' },
      { id: 'F6', label: 'Single-Node GPU Taint',    x: 0.30, y: 0.84, col: '#f87171' },
      { id: 'F7', label: 'Default drivers_preset',   x: 0.26, y: 0.93, col: '#a3e635' },
      { id: 'F8', label: 'OS + CUDA 13.0 Auto-Map',  x: 0.38, y: 0.86, col: '#a78bfa' },
    ];
    let hov = null;
    let t = 0;
    const coords = [];

    fbCanvas.addEventListener('pointermove', (e) => {
      const r = fbCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      hov = null;
      for (const c of coords) {
        if (Math.hypot(mx - c.px, my - c.py) < 22) { hov = c; break; }
      }
      fbCanvas.style.cursor = hov ? 'pointer' : 'default';
    });
    fbCanvas.addEventListener('click', () => {
      if (!hov) return;
      const cards = document.querySelectorAll('.fb-card');
      const idx = parseInt(hov.id.slice(1), 10) - 1;
      const card = cards[idx];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.borderColor = hov.col;
        card.style.boxShadow = `0 0 28px ${hov.col}55`;
        setTimeout(() => { card.style.borderColor = ''; card.style.boxShadow = ''; }, 1800);
      }
    });

    const drawFb = () => {
      t += 0.025;
      const { ctx, W, H } = sizeCanvas(fbCanvas, 260);
      ctx.clearRect(0, 0, W, H);
      const pad = { l: 58, r: 24, t: 26, b: 34 };
      const cw = W - pad.l - pad.r;
      const ch = H - pad.t - pad.b;

      // Quadrant highlight (top-left = QUICK WINS)
      ctx.fillStyle = 'rgba(163,230,53,0.06)';
      ctx.fillRect(pad.l, pad.t, cw * 0.5, ch * 0.5);
      ctx.fillStyle = 'rgba(248,113,113,0.05)';
      ctx.fillRect(pad.l + cw * 0.5, pad.t, cw * 0.5, ch * 0.5);

      // Crosshairs
      ctx.strokeStyle = 'rgba(148,163,184,0.20)';
      ctx.lineWidth = 1;
      ctx.strokeRect(pad.l, pad.t, cw, ch);
      ctx.beginPath();
      ctx.moveTo(pad.l + cw * 0.5, pad.t); ctx.lineTo(pad.l + cw * 0.5, pad.t + ch);
      ctx.moveTo(pad.l, pad.t + ch * 0.5); ctx.lineTo(pad.l + cw, pad.t + ch * 0.5);
      ctx.stroke();

      // Animated radar sweep inside Quick Wins
      const rCx = pad.l + cw * 0.25, rCy = pad.t + ch * 0.25;
      ctx.save();
      ctx.strokeStyle = 'rgba(163,230,53,0.16)';
      ctx.beginPath(); ctx.arc(rCx, rCy, 38 + ((t * 18) % 52), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Quadrant titles
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#a3e635'; ctx.textAlign = 'left';
      ctx.fillText('QUICK WINS (SHIP THIS SPRINT)', pad.l + 10, pad.t + 16);
      ctx.fillStyle = '#f87171'; ctx.textAlign = 'right';
      ctx.fillText('HIGH-IMPACT ROADMAP', pad.l + cw - 10, pad.t + 16);
      ctx.fillStyle = '#64748b'; ctx.textAlign = 'left';
      ctx.fillText('DOCS & DX POLISH', pad.l + 10, pad.t + ch - 8);
      ctx.textAlign = 'right';
      ctx.fillText('LONGER-TERM PLATFORM', pad.l + cw - 10, pad.t + ch - 8);

      // Axis labels
      ctx.fillStyle = '#9eb0c9';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('IMPLEMENTATION EFFORT (LOW -> HIGH)  ·  CLICK ANY BEACON TO JUMP TO FINDING', pad.l + cw * 0.5, H - 10);

      coords.length = 0;
      nodes.forEach((n, i) => {
        const px = pad.l + n.x * cw;
        const py = pad.t + (1 - n.y) * ch;
        const isH = hov && hov.id === n.id;
        const pulse = 1 + 0.14 * Math.sin(t * 2.5 + i);
        coords.push({ ...n, px, py });

        ctx.save();
        ctx.shadowColor = n.col;
        ctx.shadowBlur = isH ? 22 : 12;
        ctx.fillStyle = n.col;
        ctx.beginPath(); ctx.arc(px, py, (isH ? 15 : 12) * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#050811';
        ctx.font = '800 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.id, px, py + 3.5);

        ctx.fillStyle = isH ? '#ffffff' : '#cbd5e1';
        ctx.font = `${isH ? '700' : '600'} 10px "JetBrains Mono", monospace`;
        ctx.textAlign = n.x > 0.65 ? 'right' : 'left';
        ctx.fillText(n.label, n.x > 0.65 ? px - 18 : px + 18, py + 3.5);
      });

      requestAnimationFrame(drawFb);
    };
    drawFb();
  }

  /* ── 4. INTERACTIVE OPENTOFU PROVISIONING DAG (#tofu-dag-canvas) ─────────── */
  const dagCanvas = document.getElementById('tofu-dag-canvas');
  if (dagCanvas) {
    const stages = [
      { id: 'preflight', label: 'make preflight', sub: 'chmod 600 + 0 git secrets', x: 0.10, y: 0.50, col: '#38bdf8' },
      { id: 'vpc',       label: 'modules/vpc',    sub: 'network + subnet (1s)',     x: 0.30, y: 0.30, col: '#38bdf8' },
      { id: 's3',        label: 'object-storage', sub: '500 GiB cap (PUT/GET 200)', x: 0.30, y: 0.72, col: '#ffb347' },
      { id: 'mk8s',      label: 'modules/mk8s',   sub: 'K8s v1.36.6 + Cilium',      x: 0.54, y: 0.30, col: '#a3e635' },
      { id: 'h200',      label: 'gpu-node-group', sub: '1x H200 SXM (1m54s boot)',  x: 0.76, y: 0.30, col: '#c084fc' },
      { id: 'vllm',      label: 'vllm + Grafana', sub: '1,505 tok/s -> $0 destroy', x: 0.90, y: 0.56, col: '#5ef2c0' },
    ];
    const links = [
      [0, 1], [0, 2], [1, 3], [3, 4], [4, 5], [2, 5],
    ];
    let phase = 0; // 0..1 continuous replay cycle
    let t = 0;
    document.getElementById('btn-dag-replay')?.addEventListener('click', () => { phase = 0; });

    const drawDag = () => {
      t += 0.025;
      phase = (phase + 0.0045) % 1.25;
      const { ctx, W, H } = sizeCanvas(dagCanvas, 210);
      ctx.clearRect(0, 0, W, H);

      const isDestroy = phase > 0.85;
      const activeIdx = isDestroy ? Math.max(-1, Math.floor((1.25 - phase) / 0.4 * stages.length)) : Math.floor((phase / 0.75) * stages.length);

      // Edges + animated photon packets
      links.forEach(([a, b], idx) => {
        const na = stages[a], nb = stages[b];
        const ax = na.x * W, ay = na.y * H;
        const bx = nb.x * W, by = nb.y * H;
        const lit = activeIdx >= b;
        ctx.strokeStyle = isDestroy ? 'rgba(248,113,113,0.45)' : (lit ? na.col : 'rgba(148,163,184,0.18)');
        ctx.lineWidth = lit ? 2.2 : 1.2;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();

        const p = (t * 0.65 + idx * 0.17) % 1;
        const px = ax + (bx - ax) * p;
        const py = ay + (by - ay) * p;
        ctx.save();
        ctx.shadowColor = isDestroy ? '#f87171' : nb.col;
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Nodes
      stages.forEach((s, i) => {
        const x = s.x * W, y = s.y * H;
        const bw = 136, bh = 46;
        const lit = activeIdx >= i;
        const border = isDestroy && !lit ? '#f87171' : (lit ? s.col : 'rgba(148,163,184,0.28)');
        ctx.save();
        if (lit) { ctx.shadowColor = s.col; ctx.shadowBlur = 14; }
        ctx.fillStyle = 'rgba(6, 10, 20, 0.94)';
        ctx.strokeStyle = border;
        ctx.lineWidth = lit ? 1.8 : 1;
        ctx.fillRect(x - bw / 2, y - bh / 2, bw, bh);
        ctx.strokeRect(x - bw / 2, y - bh / 2, bw, bh);
        ctx.restore();

        ctx.textAlign = 'center';
        ctx.fillStyle = lit ? '#eef3fb' : '#64748b';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText(s.label, x, y - 4);
        ctx.fillStyle = lit ? s.col : '#475569';
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(s.sub, x, y + 12);
      });

      // Status banner
      ctx.textAlign = 'left';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = isDestroy ? '#f87171' : '#a3e635';
      ctx.fillText(
        isDestroy ? 'PHASE: tofu destroy -> 5 DESTROYED -> $0 IDLE STATE VERIFIED' : 'PHASE: make apply HOURS=1 -> 5 RESOURCES PROVISIONED -> 1,505.2 TOK/S LIVE',
        16, H - 10,
      );

      requestAnimationFrame(drawDag);
    };
    drawDag();
  }

  /* ── 5. LIVE PII EGRESS FIREWALL SANDBOX (#pii-sandbox) ──────────────────── */
  const piiInput = document.getElementById('pii-input');
  const piiVerdict = document.getElementById('pii-verdict');
  const piiBadge = document.getElementById('pii-badge');
  const piiReason = document.getElementById('pii-reason');
  const piiMetrics = document.getElementById('pii-metrics');

  const PII_PRESETS = {
    ssn: 'CONFIDENTIAL Customer SSN 123-45-6789 account risk summary — summarize in 2 bullets.',
    hipaa: 'Patient Jane Doe (jane.doe@hospital.org) HIPAA oncology chart review for oncology consult.',
    key: 'Rotate service key sk-live-9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c before production deploy.',
    clean: 'Explain why 141 GB HBM3e (4.8 TB/s) on NVIDIA H200 SXM scales 32B AWQ serving to 1,505 tok/s at c=32.',
  };

  function evalPii() {
    if (!piiInput) return;
    const text = piiInput.value || '';
    let hit = null;
    if (/\b\d{3}-\d{2}-\d{4}\b/.test(text)) hit = 'pii_hard_lock_ssn';
    else if (/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/.test(text) || /\bHIPAA\b/i.test(text)) hit = 'pii_hard_lock_hipaa_email';
    else if (/\b(sk-[A-Za-z0-9_-]{12,}|BEGIN.*PRIVATE KEY)\b/.test(text)) hit = 'pii_hard_lock_secret_key';

    if (hit) {
      piiVerdict.classList.add('blocked');
      piiBadge.className = 'pii-badge blocked';
      piiBadge.textContent = 'INTERCEPTED -> TIER 0: LOCAL SOVEREIGN ($0 EGRESS)';
      piiReason.textContent = `reason: ${hit} // cloud egress BLOCKED despite x-nixnet-tier: h200`;
      piiMetrics.textContent = 'Target: hex Local Sovereign (gemma4:26b) • 55.0 tok/s • 0 bytes left premise';
    } else {
      piiVerdict.classList.remove('blocked');
      piiBadge.className = 'pii-badge ok';
      piiBadge.textContent = 'CLEARED -> TIER 2: NEBIUS H200 SXM';
      piiReason.textContent = 'reason: explicit_h200_tier // zero PII detected';
      piiMetrics.textContent = 'Target: vllm-h200 (us-central1) • 1,505.2 tok/s peak • $0.997/1M GPU-only';
    }
  }

  if (piiInput) {
    piiInput.addEventListener('input', evalPii);
    document.querySelectorAll('[data-pii-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-pii-preset]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        piiInput.value = PII_PRESETS[btn.dataset.piiPreset] || PII_PRESETS.clean;
        evalPii();
      });
    });
    evalPii();
  }

  /* ── 6. 3D WEBGL2 SYNAPSE TRACE FLIGHT (service-graph.js) ────────────────── */
  const sgCanvas = document.getElementById('sg-canvas');
  if (sgCanvas && window.THREE && window.ServiceGraphConstellation) {
    const sg = new window.ServiceGraphConstellation(
      sgCanvas,
      document.getElementById('sg-hud-canvas'),
      document.getElementById('sg-tooltip'),
      () => {},
    );
    const sgPayload = {
      summary: { serviceCount: 8, edgeCount: 7, avgErrorPct: 0.0, maxP95Ms: 195 },
      nodes: [
        { id: 'customer-app',   label: 'Customer App',   reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [-340, 20, 60] },
        { id: 'hybrid-router',  label: '3-Tier Router',  reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [-160, 45, -20] },
        { id: 'pii-firewall',   label: 'PII Firewall',   reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [-20, 120, 40] },
        { id: 'tier0-local',    label: 'Tier 0 Local',   reqPerSec: 4,  callsInWindow: 12,  errorRatePct: 0, anchor: [40, 210, -80] },
        { id: 'nebius-mk8s',    label: 'Nebius MK8s',    reqPerSec: 16, callsInWindow: 88,  errorRatePct: 0, anchor: [110, -25, 30] },
        { id: 'vllm-h200',      label: 'vLLM H200 SXM',  reqPerSec: 32, callsInWindow: 100, errorRatePct: 0, anchor: [270, 15, -10] },
        { id: 's3-bucket',      label: 'S3 Object Store',reqPerSec: 6,  callsInWindow: 24,  errorRatePct: 0, anchor: [220, -155, 80] },
        { id: 'grafana-lgtmp',  label: 'Grafana LGTM+P', reqPerSec: 14, callsInWindow: 64,  errorRatePct: 0, anchor: [40, -165, -90] },
      ],
      edges: [
        { id: 'customer-app->hybrid-router', source: 'customer-app', target: 'hybrid-router', reqPerSec: 18, p95Ms: 8 },
        { id: 'hybrid-router->pii-firewall', source: 'hybrid-router', target: 'pii-firewall', reqPerSec: 18, p95Ms: 2 },
        { id: 'pii-firewall->tier0-local',   source: 'pii-firewall', target: 'tier0-local',   reqPerSec: 4,  p95Ms: 320 },
        { id: 'pii-firewall->nebius-mk8s',   source: 'pii-firewall', target: 'nebius-mk8s',   reqPerSec: 16, p95Ms: 18 },
        { id: 'nebius-mk8s->vllm-h200',      source: 'nebius-mk8s',  target: 'vllm-h200',     reqPerSec: 32, p95Ms: 195 },
        { id: 'vllm-h200->s3-bucket',        source: 'vllm-h200',    target: 's3-bucket',     reqPerSec: 6,  p95Ms: 42 },
        { id: 'hybrid-router->grafana-lgtmp',source: 'hybrid-router',target: 'grafana-lgtmp', reqPerSec: 14, p95Ms: 15 },
      ],
      recentTraceReplays: [
        {
          id: 'h200-burst-c32',
          label: 'H200 SXM c=32 Burst (1,505.2 tok/s · $0.997/1M)',
          hops: [
            { from: 'customer-app', to: 'hybrid-router', ms: 6 },
            { from: 'hybrid-router', to: 'pii-firewall', ms: 2 },
            { from: 'pii-firewall', to: 'nebius-mk8s', ms: 16 },
            { from: 'nebius-mk8s', to: 'vllm-h200', ms: 195 },
            { from: 'vllm-h200', to: 's3-bucket', ms: 38 },
          ],
        },
        {
          id: 'pii-hard-lock',
          label: 'SSN PII Hard-Lock -> Tier 0 Sovereign ($0 Egress)',
          hops: [
            { from: 'customer-app', to: 'hybrid-router', ms: 5 },
            { from: 'hybrid-router', to: 'pii-firewall', ms: 2 },
            { from: 'pii-firewall', to: 'tier0-local', ms: 280 },
            { from: 'hybrid-router', to: 'grafana-lgtmp', ms: 12 },
          ],
        },
      ],
      recentSpans: [
        { traceIdShort: 'h200-c32', service: 'nebius-mk8s', peerService: 'vllm-h200', operation: 'POST /v1/chat/completions (1,505 tok/s)', durationMs: 195, status: 'ok' },
        { traceIdShort: 'pii-ssn',  service: 'pii-firewall', peerService: 'tier0-local', operation: 'pii_hard_lock_ssn ($0 egress)', durationMs: 2, status: 'ok' },
        { traceIdShort: 's3-sha',   service: 'vllm-h200', peerService: 's3-bucket', operation: 'PUT/GET SHA-256 (5,631B)', durationMs: 38, status: 'ok' },
        { traceIdShort: 'graf-pr',  service: 'hybrid-router', peerService: 'grafana-lgtmp', operation: 'Prometheus scrape (62 H200 reqs)', durationMs: 15, status: 'ok' },
      ],
    };
    sg.updateData(sgPayload);

    // Continuously fire live glowing data-service pulses across all 8 services so traffic visibly streams!
    let pulseSeq = 0;
    const fireNebiusPulse = (isPii = false) => {
      pulseSeq += 1;
      const base = isPii ? sgPayload.recentTraceReplays[1] : sgPayload.recentTraceReplays[0];
      sg.triggerLivePulse(
        {
          ...base,
          id: `live-pulse-${pulseSeq}`,
          tsMs: Date.now(),
          kind: isPii ? 'pii' : 'h200',
          blocked: isPii,
          error: false,
        },
        false,
      );
    };
    setTimeout(() => fireNebiusPulse(false), 600);
    setInterval(() => fireNebiusPulse(pulseSeq % 3 === 0), 3400);

    // Couple PII Firewall preset clicks directly to live 3D trace pulses!
    document.querySelectorAll('[data-pii-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isPii = btn.dataset.piiPreset !== 'clean';
        fireNebiusPulse(isPii);
      });
    });
  }

  /* ── 7. 3D WEBGL2 TELEMETRY DNA DOUBLE-HELIX (dna-helix.js) ──────────────── */
  const dnaCanvas = document.getElementById('dna-canvas');
  if (dnaCanvas && window.THREE && window.TelemetryDnaHelix) {
    const dna = new window.TelemetryDnaHelix(
      dnaCanvas,
      document.getElementById('dna-hud-canvas'),
      document.getElementById('dna-tooltip'),
      () => {},
    );
    const dnaFleet = [
      { id: 'h200-sxm',     tier: 'core',        accent: '#a3e635', cpuPct: 91, memPct: 90, latencyMs: 0.0,  meshRxBps: 420_000_000, meshTxBps: 680_000_000 },
      { id: 'vllm-h200',    tier: 'workstation', accent: '#5ef2c0', cpuPct: 94, memPct: 90, latencyMs: 0.19, meshRxBps: 310_000_000, meshTxBps: 540_000_000 },
      { id: 'ib-fabric',    tier: 'hex-guest',   accent: '#5ef2c0', cpuPct: 88, memPct: 50, latencyMs: 0.42, meshRxBps: 950_000_000, meshTxBps: 950_000_000 },
      { id: 'mk8s-cp',      tier: 'hex-guest',   accent: '#38bdf8', cpuPct: 64, memPct: 54, latencyMs: 0.65, meshRxBps: 210_000_000, meshTxBps: 175_000_000 },
      { id: 'tier0-hex',    tier: 'workstation', accent: '#c084fc', cpuPct: 72, memPct: 68, latencyMs: 1.20, meshRxBps: 165_000_000, meshTxBps: 195_000_000 },
      { id: 'finops-guard', tier: 'workstation', accent: '#a3e635', cpuPct: 31, memPct: 28, latencyMs: 1.50, meshRxBps: 62_000_000,  meshTxBps: 54_000_000 },
      { id: 'grafana',      tier: 'hex-guest',   accent: '#ff8a2b', cpuPct: 48, memPct: 62, latencyMs: 1.80, meshRxBps: 140_000_000, meshTxBps: 95_000_000 },
      { id: 's3-bucket',    tier: 'hex-guest',   accent: '#ffb347', cpuPct: 38, memPct: 44, latencyMs: 2.40, meshRxBps: 120_000_000, meshTxBps: 110_000_000 },
      { id: 'infisical',    tier: 'hex-guest',   accent: '#a78bfa', cpuPct: 24, memPct: 35, latencyMs: 3.10, meshRxBps: 45_000_000,  meshTxBps: 38_000_000 },
      { id: 'token-factory',tier: 'workstation', accent: '#38bdf8', cpuPct: 14, memPct: 20, latencyMs: 4.80, meshRxBps: 28_000_000,  meshTxBps: 24_000_000 },
    ];
    dna.updateData(dnaFleet, 587, 35, { available: true, wan: { totalBps: 265_000_000 }, lan: { totalBps: 1_250_000_000 } });
  }
})();
