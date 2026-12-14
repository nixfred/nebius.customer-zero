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

  /* ── 1. FINOPS 3-CURVE RISK CONSOLE (#finops-viz-canvas) ─────────────────── */
  const finCanvas = document.getElementById('finops-viz-canvas');
  if (finCanvas) {
    let t = 0;
    const readFinState = () => {
      const presetBtn = document.querySelector('[data-preset][data-gpus].selected');
      const priceBtn = document.querySelector('[data-pricing].selected');
      const gpus = Number(presetBtn?.dataset.gpus || 1);
      const pricing = priceBtn?.dataset.pricing || 'ondemand';
      const nodes = Number(document.getElementById('fin-nodes')?.value || 1);
      const hours = Number(document.getElementById('fin-hours')?.value || 2);
      const budget = Math.max(10, Number(document.getElementById('fin-budget')?.value || 100));
      const rawReboot = Boolean(document.getElementById('btn-sim-reboot')?.classList.contains('active'));
      const cloudTtl = Boolean(document.getElementById('btn-cloud-ttl')?.classList.contains('active'));
      const rebooted = rawReboot && !cloudTtl;
      const ratePerGpu = pricing === 'spot' ? 2.5 : 5.4;
      const hourly = gpus * nodes * ratePerGpu;
      return { gpus, pricing, nodes, hours, budget, rawReboot, cloudTtl, rebooted, hourly, projected: hourly * hours };
    };

    const drawFin = () => {
      t += 0.032;
      const { hourly, hours, budget, rawReboot, cloudTtl, rebooted, projected } = readFinState();
      const { ctx, W, H } = sizeCanvas(finCanvas, 286);
      ctx.clearRect(0, 0, W, H);

      const pad = { l: 58, r: 24, t: 54, b: 36 };
      const cw = W - pad.l - pad.r;
      const ch = H - pad.t - pad.b;
      const maxH = 24;
      const maxUsd = Math.max(budget * 1.35, projected * 1.18, rebooted ? hourly * 14 : 150);

      const xFor = (h) => pad.l + (Math.min(maxH, Math.max(0, h)) / maxH) * cw;
      const yFor = (usd) => pad.t + ch - Math.min(1, Math.max(0, usd / maxUsd)) * ch;

      // 1. Top 4 Live FinOps Telemetry Pills
      const saved24 = Math.max(0, hourly * 24 - projected);
      const pills = [
        { k: 'CURRENT CLOUD STATE', v: '$0 IDLE (TORN DOWN)', c: '#a3e635' },
        { k: 'ACTIVE BUDGET CAP', v: `$${budget.toLocaleString()} HARD CAP`, c: '#38bdf8' },
        {
          k: (rawReboot && cloudTtl) ? 'SAVED BY NEBIUS CLOUD TTL' : 'SAVED vs 24h FORGOTTEN',
          v: rebooted ? '$0 (F3 BREACH!)' : `$${saved24.toFixed(2)}`,
          c: rebooted ? '#f87171' : '#5ef2c0',
        },
        { k: 'H200 COST (c=32 BURST)', v: '$0.997 / 1M TOK', c: '#c084fc' },
      ];
      const gap = 10;
      const pw = (W - pad.l - pad.r - gap * 3) / 4;
      pills.forEach((p, i) => {
        const px = pad.l + i * (pw + gap);
        ctx.fillStyle = 'rgba(10, 16, 30, 0.92)';
        ctx.strokeStyle = `${p.c}55`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(px, 6, pw, 36, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = p.c;
        ctx.fillRect(px + 8, 6, pw - 16, 2);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 8px "JetBrains Mono", monospace';
        ctx.fillText(p.k, px + 9, 19);
        ctx.fillStyle = p.c;
        ctx.font = '800 11.5px "JetBrains Mono", monospace';
        ctx.fillText(p.v, px + 9, 34);
      });

      // 2. Danger zone shading above active budget cap
      const y100 = yFor(budget);
      const dangerGrad = ctx.createLinearGradient(0, pad.t, 0, y100);
      dangerGrad.addColorStop(0, 'rgba(248, 113, 113, 0.22)');
      dangerGrad.addColorStop(1, 'rgba(248, 113, 113, 0.04)');
      ctx.fillStyle = dangerGrad;
      ctx.fillRect(pad.l, pad.t, cw, Math.max(0, y100 - pad.t));

      // Subtle grid + sweeping scanline
      ctx.strokeStyle = 'rgba(148,163,184,0.10)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = pad.t + (ch / 4) * g;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
        const val = Math.round(maxUsd * (1 - g / 4));
        ctx.fillStyle = '#64748b';
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`$${val}`, pad.l - 8, y + 3);
      }
      for (const hr of [0, 4, 8, 12, 16, 20, 24]) {
        const x = xFor(hr);
        ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ch); ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${hr}h`, x, H - 12);
      }

      // Sweeping holographic scanner
      const scanX = pad.l + ((t * 48) % cw);
      const sg = ctx.createLinearGradient(scanX - 35, 0, scanX + 35, 0);
      sg.addColorStop(0, 'rgba(56,189,248,0)');
      sg.addColorStop(0.5, 'rgba(56,189,248,0.08)');
      sg.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(Math.max(pad.l, scanX - 35), pad.t, 70, ch);

      // 3. CURVE A (RED): Unguarded 8x H200 HGX ($43.20/hr) -> breaches $100 in 2.3h!
      const h8xTop = Math.min(maxH, maxUsd / 43.2);
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(xFor(0), yFor(0));
      ctx.lineTo(xFor(h8xTop), yFor(h8xTop * 43.2));
      ctx.stroke();
      ctx.restore();
      const h8xBreach = budget / 43.2;
      const x8x100 = xFor(Math.min(maxH, h8xBreach));
      ctx.fillStyle = '#f87171';
      ctx.beginPath(); ctx.arc(x8x100, y100, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = x8x100 > W - 260 ? 'right' : 'left';
      ctx.fillText(
        h8xBreach <= 24
          ? `8x H200 UNGUARDED: BREACHES $${budget.toLocaleString()} IN ${h8xBreach.toFixed(1)}h ($43.20/hr)`
          : `8x H200 UNGUARDED: $1,037/DAY ($43.20/hr)`,
        x8x100 > W - 260 ? x8x100 - 8 : x8x100 + 8,
        pad.t + 14,
      );

      // 4. CURVE B (AMBER): Unguarded 1x H200 ($5.40/hr) -> breaches $100 in 18.5h ($129.60/day!)
      const h1xEnd = 24;
      const y1x24 = yFor(5.4 * 24);
      const x1x100 = xFor(Math.min(maxH, budget / 5.4));
      const stopH = Math.min(maxH, hours);
      const xStop = xFor(stopH);
      const yStop = yFor(hourly * stopH);

      // Shaded PROTECTED SAVINGS ZONE between unguarded 1x H200 curve and your $0 post-destroy line
      if (!rebooted) {
        const savGrad = ctx.createLinearGradient(xStop, pad.t, xStop, pad.t + ch);
        savGrad.addColorStop(0, 'rgba(94, 242, 192, 0.16)');
        savGrad.addColorStop(1, 'rgba(94, 242, 192, 0.03)');
        ctx.beginPath();
        ctx.moveTo(xStop, yFor(5.4 * stopH));
        ctx.lineTo(xFor(h1xEnd), y1x24);
        ctx.lineTo(xFor(h1xEnd), yFor(0));
        ctx.lineTo(xStop, yFor(0));
        ctx.closePath();
        ctx.fillStyle = savGrad;
        ctx.fill();

        ctx.fillStyle = 'rgba(94, 242, 192, 0.78)';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          `PROTECTED BY AUTO-DESTROY TTL ($${saved24.toFixed(0)} SAVED vs 24h FORGOTTEN)`,
          (xStop + xFor(24)) * 0.5,
          yFor(34),
        );
      }

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 179, 71, 0.80)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(xFor(0), yFor(0));
      ctx.lineTo(xFor(h1xEnd), y1x24);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#ffb347';
      ctx.beginPath(); ctx.arc(x1x100, y100, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('1x H200 FORGOTTEN: $100 @ 18.5h ($129.60/day)', xFor(24) - 4, y1x24 - 6);

      // 5. $100 Prepaid Budget Redline
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = 'rgba(248,113,113,0.92)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(pad.l, y100); ctx.lineTo(W - pad.r, y100); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#f87171';
      ctx.font = '800 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`$${budget.toLocaleString()} BUDGET HARD CAP`, W - pad.r - 4, y100 + 13);

      // 6. CURVE C (NEON LIME / RED): Your Guarded Active Run + Auto-Destroy TTL Laser Gate
      const overCap = projected > budget;
      const lineCol = rebooted || overCap ? '#f87171' : '#a3e635';

      ctx.save();
      ctx.shadowColor = lineCol;
      ctx.shadowBlur = 14;
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(xFor(0), yFor(0));
      ctx.lineTo(xStop, yStop);
      ctx.stroke();
      ctx.restore();

      // Animated comet riding active burn ramp
      const frac = (t * 0.45) % 1;
      const px = xFor(stopH * frac);
      const py = yFor(hourly * stopH * frac);
      ctx.save();
      ctx.shadowColor = lineCol;
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      if (!rebooted) {
        // Cyan TTL Laser Gate + pulsing beacon
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(xStop, pad.t); ctx.lineTo(xStop, pad.t + ch); ctx.stroke();
        ctx.restore();

        const pulseR = 5 + ((t * 14) % 14);
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(xStop, yStop, pulseR, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        // Crisp $0 post-destroy emerald flatline
        ctx.save();
        ctx.strokeStyle = '#5ef2c0';
        ctx.shadowColor = '#5ef2c0';
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(xStop, yFor(0) - 2); ctx.lineTo(W - pad.r, yFor(0) - 2); ctx.stroke();
        ctx.restore();

        ctx.fillStyle = (rawReboot && cloudTtl) ? '#5ef2c0' : '#38bdf8';
        ctx.font = '800 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = xStop > W - 260 ? 'right' : 'left';
        const lx = xStop > W - 260 ? xStop - 8 : xStop + 8;
        ctx.fillText(
          (rawReboot && cloudTtl)
            ? `NEBIUS CLOUD TTL KILL @ ${hours}h ($${projected.toFixed(2)}) -> $0 IDLE (SURVIVED REBOOT!)`
            : `TTL KILL @ ${hours}h ($${projected.toFixed(2)}) -> $0 IDLE`,
          lx, yStop - 8,
        );
      } else {
        // F3 Runaway breach curve past HOURS!
        const pulseAlpha = 0.55 + 0.45 * Math.sin(t * 5);
        ctx.save();
        ctx.strokeStyle = `rgba(248,113,113,${pulseAlpha})`;
        ctx.shadowColor = '#f87171';
        ctx.shadowBlur = 16;
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 4]);
        ctx.beginPath();
        ctx.moveTo(xStop, yStop);
        ctx.lineTo(xFor(maxH), yFor(hourly * maxH));
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#f87171';
        ctx.font = '800 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FINDING F3 BREACH: LOCAL TIMER LOST ON REBOOT | UNBOUNDED BURN!', pad.l + cw * 0.5, y100 - 10);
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
    let focusBarIdx = -1;
    let anim = 0;

    window.setBenchFocusBar = (idx) => {
      focusBarIdx = Number.isInteger(idx) ? idx : -1;
    };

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
        ctx.fillText('141 GB', cx, cy - 2);
        ctx.fillStyle = '#5ef2c0';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText('HBM3e @ 4.8 TB/s', cx, cy + 18);

        // Legend & real nvidia-smi telemetry cards on right
        const lx = Math.max(cx + R + 42, W * 0.52);
        let ly = 56;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#9eb0c9';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('POD VRAM ALLOCATION (~18 GB AWQ + ~109 GB vLLM KV POOL)', lx, 34);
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
        const isFocused = i === focusBarIdx;
        const barCol = mode === 'tps' ? (i === 4 ? '#a3e635' : '#38bdf8') : (i === 4 ? '#5ef2c0' : '#f59e0b');

        const g = ctx.createLinearGradient(0, by, 0, pad.t + ch);
        if (mode === 'tps') {
          g.addColorStop(0, i === 4 ? '#a3e635' : '#38bdf8');
          g.addColorStop(1, i === 4 ? 'rgba(163,230,53,0.14)' : 'rgba(56,189,248,0.12)');
        } else {
          g.addColorStop(0, i === 4 ? '#5ef2c0' : '#f59e0b');
          g.addColorStop(1, i === 4 ? 'rgba(94,242,192,0.16)' : 'rgba(245,158,11,0.12)');
        }

        // Pulsing outer neon aura when Fred calls out this specific bar!
        if (isFocused) {
          const haloPulse = 0.55 + 0.45 * Math.sin(t * 7.5);
          ctx.save();
          ctx.strokeStyle = barCol;
          ctx.globalAlpha = 0.45 + haloPulse * 0.55;
          ctx.shadowColor = barCol;
          ctx.shadowBlur = 32;
          ctx.lineWidth = 2.8;
          ctx.strokeRect(bx - 5, by - 5, barW + 10, bh + 10);
          ctx.restore();
        }

        ctx.save();
        if (isFocused || isHov || i === 4) {
          ctx.shadowColor = barCol;
          ctx.shadowBlur = isFocused ? 30 : (isHov ? 20 : 12);
        }
        ctx.fillStyle = g;
        ctx.fillRect(bx, by, barW, bh);
        ctx.strokeStyle = (isFocused || isHov) ? '#ffffff' : (i === 4 ? barCol : 'rgba(56,189,248,0.6)');
        ctx.lineWidth = isFocused ? 2.6 : (isHov ? 2 : 1.2);
        ctx.strokeRect(bx, by, barW, bh);
        ctx.restore();

        // Value label above bar
        ctx.save();
        if (isFocused) { ctx.shadowColor = barCol; ctx.shadowBlur = 12; }
        ctx.fillStyle = isFocused ? '#ffffff' : '#eef3fb';
        ctx.font = `${isFocused ? '800 12.5px' : '700 11px'} "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(mode === 'tps' ? `${d.tps.toFixed(0)} tok/s` : `$${d.cost1m}`, cx, by - 9);
        ctx.restore();

        // X-axis concurrency + p50
        ctx.textAlign = 'center';
        ctx.fillStyle = (isFocused || isHov) ? barCol : '#cbd5e1';
        ctx.font = `${isFocused ? '800 12px' : '700 11px'} "JetBrains Mono", monospace`;
        ctx.fillText(d.c, cx, pad.t + ch + 18);
        ctx.fillStyle = isFocused ? '#e2e8f0' : '#64748b';
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillText(`${d.p50.toFixed(2)}s p50`, cx, pad.t + ch + 32);

        // Power curve coordinate (450W -> 700W)
        const py = pad.t + ch - ((d.watts - 450) / 250) * ch;
        powerPts.push({ x: cx, y: py, w: d.watts, barTop: by });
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
        // Place wattage pill ABOVE the orange dot if below it would collide with the bar's value label
        const putAbove = Math.abs((p.y + 12) - (p.barTop - 9)) < 18;
        const pillY = putAbove ? (p.y - 20) : (p.y + 6);
        ctx.fillStyle = 'rgba(5, 9, 18, 0.88)';
        ctx.fillRect(p.x - 19, pillY, 38, 13);
        ctx.fillStyle = '#ffd999';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${p.w}W`, p.x, pillY + 10);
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
      { id: 'F1', label: 'OpenTofu Registry Mirror', x: 0.10, y: 0.54, col: '#38bdf8', align: 'right' },
      { id: 'F2', label: 'Spot PricingPolicy Lock',  x: 0.65, y: 0.70, col: '#ffb347', align: 'right' },
      { id: 'F3', label: 'Cloud-Side GPU Node TTL',  x: 0.82, y: 0.83, col: '#f87171', align: 'left' },
      { id: 'F4', label: 'Unified TF Billing + CLI', x: 0.56, y: 0.57, col: '#38bdf8', align: 'right' },
      { id: 'F5', label: 'Endpoint https:// Docs',   x: 0.14, y: 0.35, col: '#5ef2c0', align: 'right' },
      { id: 'F6', label: 'Single-Node GPU Taint',    x: 0.16, y: 0.65, col: '#f87171', align: 'right' },
      { id: 'F7', label: 'Default drivers_preset',   x: 0.27, y: 0.89, col: '#a3e635', align: 'right' },
      { id: 'F8', label: 'OS + CUDA 13.0 Auto-Map',  x: 0.21, y: 0.77, col: '#a78bfa', align: 'right' },
    ];
    let hov = null;
    let focusBeaconSet = new Set();
    let t = 0;
    const coords = [];

    window.setRadarFocusBeacons = (ids) => {
      focusBeaconSet = new Set(Array.isArray(ids) ? ids : (ids ? [ids] : []));
    };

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
      const { ctx, W, H } = sizeCanvas(fbCanvas, 276);
      ctx.clearRect(0, 0, W, H);
      const pad = { l: 58, r: 24, t: 28, b: 34 };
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
        const isF = focusBeaconSet.has(n.id);
        const pulse = 1 + (isF ? 0.24 : 0.14) * Math.sin(t * (isF ? 6.5 : 2.5) + i);
        coords.push({ ...n, px, py });

        // Double expanding neon shockwave rings when Fred names this finding!
        if (isF) {
          for (let rIdx = 0; rIdx < 2; rIdx++) {
            const prog = ((t * 0.9 + rIdx * 0.5) % 1);
            const rr = 16 + prog * 34;
            ctx.save();
            ctx.strokeStyle = n.col;
            ctx.globalAlpha = (1 - prog) * 0.85;
            ctx.lineWidth = 2.4;
            ctx.shadowColor = n.col;
            ctx.shadowBlur = 16;
            ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          }
        }

        ctx.save();
        ctx.shadowColor = n.col;
        ctx.shadowBlur = isF ? 34 : (isH ? 22 : 12);
        ctx.fillStyle = n.col;
        ctx.beginPath(); ctx.arc(px, py, (isF ? 16.5 : (isH ? 15 : 12)) * pulse, 0, Math.PI * 2); ctx.fill();
        if (isF) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
        ctx.restore();

        ctx.fillStyle = '#050811';
        ctx.font = `${isF ? '900 11px' : '800 10px'} "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(n.id, px, py + 3.8);

        ctx.save();
        if (isF) { ctx.shadowColor = n.col; ctx.shadowBlur = 14; }
        ctx.fillStyle = (isF || isH) ? '#ffffff' : '#cbd5e1';
        ctx.font = `${isF ? '800 11.5px' : (isH ? '700 10px' : '600 10px')} "JetBrains Mono", monospace`;
        const toLeft = n.align === 'left' || (!n.align && n.x > 0.65);
        ctx.textAlign = toLeft ? 'right' : 'left';
        ctx.fillText(n.label, toLeft ? px - 22 : px + 22, py + 3.8);
        ctx.restore();
      });

      requestAnimationFrame(drawFb);
    };
    drawFb();
  }

  /* ── 4. INTERACTIVE OPENTOFU PROVISIONING ENGINE (#tofu-dag-canvas) ──────── */
  const dagCanvas = document.getElementById('tofu-dag-canvas');
  if (dagCanvas) {
    const stages = [
      { id: 'preflight', step: '01', label: 'make preflight', sub: 'chmod 600 · 0 git leaks', metric: 'PASS',      res: 'SA 3-var + Infisical vault verified',         x: 0.10, y: 0.48, col: '#38bdf8' },
      { id: 'vpc',       step: '02', label: 'modules/vpc',    sub: 'network + private CIDR',  metric: '1.2s',      res: 'nebius_vpc_v1_network + subnet',              x: 0.30, y: 0.28, col: '#38bdf8' },
      { id: 's3',        step: '03', label: 'object-storage', sub: '500 GiB cap · SHA-256',   metric: 'PUT 200',   res: 'nebius_storage_v1_bucket (5,631B verified)',  x: 0.30, y: 0.69, col: '#ffb347' },
      { id: 'mk8s',      step: '04', label: 'modules/mk8s',   sub: 'K8s v1.36.6 + Cilium',    metric: 'v1.36.6',   res: 'nebius_mk8s_v1_cluster (customer-zero-mk8s)', x: 0.53, y: 0.28, col: '#a3e635' },
      { id: 'h200',      step: '05', label: 'gpu-node-group', sub: 'u24.04 · CUDA 13.0 H200', metric: '1m54s',     res: 'nebius_mk8s_v1_node_group (141 GB HBM3e)',    x: 0.75, y: 0.28, col: '#c084fc' },
      { id: 'vllm',      step: '06', label: 'vLLM + Grafana', sub: '1,505 tok/s · $0.997/1M', metric: 'LIVE',      res: '100 live reqs scraped -> clean $0 destroy',   x: 0.89, y: 0.58, col: '#5ef2c0' },
    ];
    const links = [
      [0, 1], [0, 2], [1, 3], [3, 4], [4, 5], [2, 5],
    ];
    let phase = 0; // 0..1.30 continuous apply -> live -> destroy cycle
    let t = 0;
    let hovIdx = -1;
    let focusId = null;
    let focusMode = 'glow'; // 'intro' (solo spotlight) | 'glow' (full graph lit + extra glow on focused node)
    const hitBoxes = [];
    const ripples = [];
    let lastLit = -1;

    window.setDagFocusNode = (id, mode = 'glow') => {
      focusId = id || null;
      focusMode = mode === 'intro' ? 'intro' : 'glow';
      if (focusId) {
        const st = stages.find((s) => s.id === focusId);
        if (st && dagCanvas) {
          const W = dagCanvas.getBoundingClientRect().width || 900;
          ripples.push({ x: st.x * W, y: st.y * 268, col: st.col, r: 16, a: 0.95 });
        }
      }
    };

    document.getElementById('btn-dag-replay')?.addEventListener('click', () => {
      phase = 0;
      lastLit = -1;
      ripples.length = 0;
    });

    dagCanvas.addEventListener('pointermove', (e) => {
      const r = dagCanvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      hovIdx = -1;
      for (let i = 0; i < hitBoxes.length; i++) {
        const b = hitBoxes[i];
        if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) { hovIdx = i; break; }
      }
      dagCanvas.style.cursor = hovIdx >= 0 ? 'pointer' : 'default';
    });
    dagCanvas.addEventListener('pointerleave', () => { hovIdx = -1; });

    function drawChamfer(ctx, x, y, w, h, cut) {
      ctx.beginPath();
      ctx.moveTo(x + cut, y);
      ctx.lineTo(x + w - cut, y);
      ctx.lineTo(x + w, y + cut);
      ctx.lineTo(x + w, y + h - cut);
      ctx.lineTo(x + w - cut, y + h);
      ctx.lineTo(x + cut, y + h);
      ctx.lineTo(x, y + h - cut);
      ctx.lineTo(x, y + cut);
      ctx.closePath();
    }

    function cubicPt(p0x, p0y, c1x, c1y, c2x, c2y, p1x, p1y, u) {
      const m = 1 - u;
      return {
        x: m*m*m*p0x + 3*m*m*u*c1x + 3*m*u*u*c2x + u*u*u*p1x,
        y: m*m*m*p0y + 3*m*m*u*c1y + 3*m*u*u*c2y + u*u*u*p1y,
      };
    }

    const drawDag = () => {
      t += 0.024;
      phase = (phase + 0.0038) % 1.32;
      const { ctx, W, H } = sizeCanvas(dagCanvas, 268);
      ctx.clearRect(0, 0, W, H);

      const isIntroSolo = Boolean(focusId && focusMode === 'intro');
      const isGlowFocus = Boolean(focusId && focusMode === 'glow');
      const isDestroy = !focusId && phase > 0.96;
      const isHold = Boolean(focusId) || (phase >= 0.72 && phase <= 0.96);
      const progress = focusId ? 1 : (isDestroy
        ? Math.max(0, 1 - (phase - 0.96) / 0.36)
        : Math.min(1, phase / 0.72));
      const activeFloat = progress * stages.length;
      const activeIdx = focusId ? stages.length : (isDestroy ? Math.floor(activeFloat) - 1 : Math.floor(activeFloat));

      if (!isDestroy && activeIdx > lastLit && activeIdx >= 0 && activeIdx < stages.length) {
        lastLit = activeIdx;
        const st = stages[activeIdx];
        ripples.push({ x: st.x * W, y: st.y * H, col: st.col, r: 16, a: 0.85 });
      }
      if (phase < 0.01) lastLit = -1;

      // 1. Deep telemetry blueprint grid + moving laser scanline
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.055)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 34) {
        ctx.beginPath(); ctx.moveTo(gx, 26); ctx.lineTo(gx, H - 30); ctx.stroke();
      }
      for (let gy = 26; gy < H - 30; gy += 34) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
      const scanX = ((t * 65) % (W + 160)) - 80;
      const scanGrad = ctx.createLinearGradient(scanX - 60, 0, scanX + 60, 0);
      scanGrad.addColorStop(0, 'rgba(56,189,248,0)');
      scanGrad.addColorStop(0.5, isDestroy ? 'rgba(248,113,113,0.08)' : 'rgba(163,230,53,0.08)');
      scanGrad.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(scanX - 60, 26, 120, H - 56);
      ctx.restore();

      // 2. Top Mission Telemetry Bar
      ctx.fillStyle = 'rgba(9, 14, 26, 0.82)';
      ctx.fillRect(0, 0, W, 24);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(W, 24); ctx.stroke();
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('OPENTOFU v1.13.11  ·  NEBIUS PROVIDER v0.6.96  ·  PROJECT: NIXNET (us-central1)', 14, 15);
      ctx.textAlign = 'right';
      const liveRes = Math.max(0, Math.min(5, activeIdx));
      ctx.fillStyle = isDestroy ? '#f87171' : (isHold ? '#a3e635' : '#38bdf8');
      ctx.fillText(
        isDestroy ? `TEARDOWN · ${liveRes}/5 RESOURCES · -> $0 IDLE`
          : (isHold ? 'ONLINE · 5/5 RESOURCES · 1,505.2 TOK/S · 1m54s BOOT'
            : `PROVISIONING · ${liveRes}/5 RESOURCES · HOURS=1 ($5.40 CAP)`),
        W - 14, 15,
      );

      // 3. Soft radial nebula behind lit nodes
      stages.forEach((s, i) => {
        const isFocused = Boolean(focusId && s.id === focusId);
        if (isIntroSolo ? !isFocused : (!isGlowFocus && activeIdx < i)) return;
        const x = s.x * W, y = s.y * H;
        const radius = isFocused ? 132 : 86;
        const rad = ctx.createRadialGradient(x, y, 8, x, y, radius);
        rad.addColorStop(0, `${s.col}${isFocused ? '44' : '22'}`);
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rad;
        ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
      });

      // 4. Expanding shockwave rings on stage completion
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.a *= 0.945;
        if (rp.a < 0.02) { ripples.splice(i, 1); continue; }
        ctx.save();
        ctx.strokeStyle = rp.col;
        ctx.globalAlpha = rp.a;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // 5. Smooth Cubic Bezier Plasma Conduits + Multi-Comet Photon Streams
      const bw = Math.min(152, Math.max(120, W * 0.145));
      const bh = 58;
      links.forEach(([a, b], idx) => {
        const na = stages[a], nb = stages[b];
        const ax = na.x * W + bw * 0.46, ay = na.y * H;
        const bx = nb.x * W - bw * 0.46, by = nb.y * H;
        const dx = Math.max(36, (bx - ax) * 0.52);
        const c1x = ax + dx, c1y = ay;
        const c2x = bx - dx, c2y = by;
        const isFocusLink = Boolean(focusId && nb.id === focusId);
        const lit = isIntroSolo ? isFocusLink : (isGlowFocus ? true : (activeIdx >= b));
        const col = isDestroy ? '#f87171' : (lit ? nb.col : '#334155');

        // Outer plasma glow
        ctx.save();
        ctx.strokeStyle = lit ? `${col}${isFocusLink ? '58' : '38'}` : 'rgba(148,163,184,0.08)';
        ctx.lineWidth = isFocusLink ? 10 : (lit ? 7 : 2);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, bx, by); ctx.stroke();

        // Crisp core conduit
        ctx.strokeStyle = lit ? col : 'rgba(148,163,184,0.22)';
        ctx.lineWidth = isFocusLink ? 3.0 : (lit ? 2.1 : 1.1);
        if (!lit) ctx.setLineDash([4, 5]);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, bx, by); ctx.stroke();
        ctx.restore();

        // 2 comet-tail photon pulses per conduit
        if (lit || isDestroy) {
          for (let k = 0; k < 2; k++) {
            const rawU = (t * 0.52 + idx * 0.19 + k * 0.5) % 1;
            const u = isDestroy ? (1 - rawU) : rawU;
            // Fading comet tail (5 segments)
            for (let s = 4; s >= 0; s--) {
              const tu = Math.max(0, Math.min(1, u + (isDestroy ? s * 0.022 : -s * 0.022)));
              const pt = cubicPt(ax, ay, c1x, c1y, c2x, c2y, bx, by, tu);
              ctx.save();
              ctx.fillStyle = s === 0 ? '#ffffff' : col;
              ctx.globalAlpha = s === 0 ? 1 : (0.55 - s * 0.11);
              if (s === 0) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
              ctx.beginPath(); ctx.arc(pt.x, pt.y, s === 0 ? 3.2 : (2.6 - s * 0.4), 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          }
        }
      });

      // 6. Chamfered Cyber-HUD Module Cards with live internal fill bars
      hitBoxes.length = 0;
      stages.forEach((s, i) => {
        const cx = s.x * W, cy = s.y * H;
        const x = cx - bw / 2, y = cy - bh / 2;
        hitBoxes.push({ x, y, w: bw, h: bh });

        const isFocused = Boolean(focusId && s.id === focusId);
        const lit = isIntroSolo ? isFocused : (isGlowFocus ? true : (activeIdx >= i));
        const dimmed = Boolean(isIntroSolo && !isFocused);
        const building = !focusId && !isDestroy && activeIdx === i - 1;
        const isHov = hovIdx === i;
        const nodeFill = lit ? 1 : (building ? Math.max(0, Math.min(1, activeFloat - i)) : (dimmed ? 0.35 : 0));
        const accent = isDestroy && !lit ? '#f87171' : (lit || isHov ? s.col : '#334155');

        // Pulsing outer neon halo when this specific node is being discussed
        if (isFocused) {
          const haloPulse = 0.52 + 0.48 * Math.sin(t * 7);
          ctx.save();
          drawChamfer(ctx, x - 5, y - 5, bw + 10, bh + 10, 10);
          ctx.strokeStyle = s.col;
          ctx.globalAlpha = 0.35 + haloPulse * 0.55;
          ctx.shadowColor = s.col;
          ctx.shadowBlur = 26;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = dimmed ? 0.42 : 1;
        drawChamfer(ctx, x, y, bw, bh, 8);
        const bg = ctx.createLinearGradient(x, y, x, y + bh);
        bg.addColorStop(0, isFocused || isHov ? 'rgba(24, 42, 72, 0.99)' : 'rgba(9, 15, 29, 0.96)');
        bg.addColorStop(1, 'rgba(5, 9, 18, 0.98)');
        ctx.fillStyle = bg;
        if (lit || isHov) {
          ctx.shadowColor = accent;
          ctx.shadowBlur = isFocused ? 32 : (isHov ? 22 : 14);
        }
        ctx.fill();
        ctx.strokeStyle = isFocused ? '#ffffff' : accent;
        ctx.lineWidth = isFocused ? 2.8 : (isHov ? 2.2 : (lit ? 1.6 : 1));
        ctx.stroke();
        ctx.restore();

        // Top accent energy bar + text (dimmed softly only during intro solo)
        ctx.save();
        ctx.globalAlpha = dimmed ? 0.38 : 1;
        ctx.fillStyle = lit ? accent : 'rgba(148,163,184,0.18)';
        ctx.fillRect(x + 10, y + 1, bw - 20, 2.5);

        // Step badge + pulsing status LED + right metric chip
        const ledPulse = 0.55 + 0.45 * Math.sin(t * 5 + i);
        ctx.save();
        ctx.fillStyle = lit ? s.col : '#475569';
        ctx.globalAlpha = dimmed ? 0.20 : (lit ? ledPulse : 0.4);
        ctx.beginPath(); ctx.arc(x + 12, y + 14, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.font = '700 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = lit ? s.col : '#64748b';
        ctx.fillText(s.step, x + 20, y + 17);

        // Right metric pill
        ctx.textAlign = 'right';
        ctx.fillStyle = lit ? '#ffffff' : '#64748b';
        ctx.fillText(lit ? s.metric : 'WAIT', x + bw - 10, y + 17);

        // Module name + subtitle
        ctx.textAlign = 'left';
        ctx.fillStyle = lit ? '#f8fafc' : '#94a3b8';
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillText(s.label, x + 10, y + 33);

        ctx.fillStyle = lit ? '#cbd5e1' : '#64748b';
        ctx.font = '500 8.2px "JetBrains Mono", monospace';
        ctx.fillText(s.sub, x + 10, y + 45);

        // Internal micro-progress bar at bottom of card
        const barW = bw - 20;
        ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
        ctx.fillRect(x + 10, y + bh - 7, barW, 3);
        if (nodeFill > 0) {
          ctx.fillStyle = accent;
          ctx.fillRect(x + 10, y + bh - 7, barW * nodeFill, 3);
        }
        ctx.restore();
      });

      // 7. Bottom Animated Mission Timeline Bar
      ctx.fillStyle = 'rgba(9, 14, 26, 0.88)';
      ctx.fillRect(0, H - 28, W, 28);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.beginPath(); ctx.moveTo(0, H - 28); ctx.lineTo(W, H - 28); ctx.stroke();

      // Progress track
      const trackX = 14, trackW = W - 28;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
      ctx.fillRect(trackX, H - 23, trackW, 3.5);
      const tGrad = ctx.createLinearGradient(trackX, 0, trackX + trackW, 0);
      tGrad.addColorStop(0, '#38bdf8');
      tGrad.addColorStop(0.55, '#a3e635');
      tGrad.addColorStop(1, isDestroy ? '#f87171' : '#5ef2c0');
      ctx.fillStyle = tGrad;
      ctx.fillRect(trackX, H - 23, trackW * progress, 3.5);

      ctx.textAlign = 'left';
      ctx.font = '700 9.2px "JetBrains Mono", monospace';
      if (hovIdx >= 0) {
        const hs = stages[hovIdx];
        ctx.fillStyle = hs.col;
        ctx.fillText(`INSPECT [${hs.step} ${hs.label}]: ${hs.res}`, 14, H - 7);
      } else {
        ctx.fillStyle = isDestroy ? '#f87171' : '#a3e635';
        ctx.fillText(
          isDestroy
            ? 'PHASE: tofu destroy -auto-approve -> 5 DESTROYED -> 0 TIMERS -> $0.00 IDLE VERIFIED'
            : 'PHASE: make apply HOURS=1 -> 5 RESOURCES ONLINE (1m54s) -> 1,505.2 TOK/S LIVE · HOVER ANY NODE',
          14, H - 7,
        );
      }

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
    ephi: 'CONFIDENTIAL EHR Intake: Patient MRN-482910 (DOB 04/12/1984) 42 CFR Part 2 SUD clinical discharge note. Summarize treatment plan.',
    hipaa: 'Patient Jane Doe (jane.doe@hospital.org) HIPAA EHR oncology chart review for care-team consult.',
    key: 'Rotate service key sk-live-9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c before production deploy.',
    clean: 'Explain why 141 GB HBM3e (4.8 TB/s) on NVIDIA H200 SXM scales 32B AWQ serving to 1,505 tok/s at c=32.',
  };

  function evalPii() {
    if (!piiInput) return;
    const text = piiInput.value || '';
    let hit = null;
    if (/\b(MRN[-#:\s]?\d+|medical\s+record\s+number|42\s*CFR\s*Part\s*2|ePHI|SUD\s+clinical|opioid|substance\s+use|alcohol\s+use\s+disorder|rehab|detox|methadone|buprenorphine|suboxone|naloxone|overdose|addiction)\b/i.test(text)) hit = 'ephi_part2_data_segmentation_lock';
    else if (/\b\d{3}[-\s]\d{2}[-\s]\d{4}\b/.test(text)) hit = 'pii_ssn_local_policy_lock';
    else if (/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/.test(text) || /\b(HIPAA|EHR|PHI|admitted\s+for|medical\s+record|diagnosis|DOB)\b/i.test(text) || /\bborn\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{1,2}/i.test(text)) hit = 'ephi_hipaa_baa_hard_lock';
    else if (/\b(sk-[A-Za-z0-9_-]{12,}|AKIA[0-9A-Z]{16}|BEGIN.*PRIVATE KEY)\b/.test(text)) hit = 'pii_hard_lock_secret_key';

    if (hit) {
      piiVerdict.classList.add('blocked');
      piiBadge.className = 'pii-badge blocked';
      piiBadge.textContent = 'INTERCEPTED (DEMO POLICY) -> TIER 0 LOCAL';
      piiReason.textContent = `reason: ${hit} // demo regex routed locally despite x-nixnet-tier: h200 (prod uses audited DLP + BAA)`;
      piiMetrics.textContent = 'Target: Local AI Box (Tier 0) • 55.0 tok/s • Routed locally in demo (no cloud API call)';
    } else {
      piiVerdict.classList.remove('blocked');
      piiBadge.className = 'pii-badge ok';
      piiBadge.textContent = 'NO DEMO REGEX MATCH -> CLEARED FOR TIER 2: NEBIUS H200 SXM';
      piiReason.textContent = 'reason: no_demo_regex_hit // prod uses audited NER/DLP + signed BAA';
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
        { id: 'customer-app',   label: 'Customer App',   reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [-390,   20,  40] },
        { id: 'hybrid-router',  label: '3-Tier Router',  reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [-205,   35, -35] },
        { id: 'pii-firewall',   label: 'PII Firewall',   reqPerSec: 18, callsInWindow: 100, errorRatePct: 0, anchor: [ -20,  115,  45] },
        { id: 'tier0-local',    label: 'Tier 0 Local',   reqPerSec: 4,  callsInWindow: 12,  errorRatePct: 0, anchor: [ 175,  150, -50] },
        { id: 'nebius-mk8s',    label: 'Nebius MK8s',    reqPerSec: 16, callsInWindow: 88,  errorRatePct: 0, anchor: [ 155,  -25,  45] },
        { id: 'vllm-h200',      label: 'vLLM H200 SXM',  reqPerSec: 32, callsInWindow: 100, errorRatePct: 0, anchor: [ 380,   45, -30] },
        { id: 's3-bucket',      label: 'S3 Object Store',reqPerSec: 6,  callsInWindow: 24,  errorRatePct: 0, anchor: [ 275, -145,  55] },
        { id: 'grafana-lgtmp',  label: 'Grafana LGTM+P', reqPerSec: 14, callsInWindow: 64,  errorRatePct: 0, anchor: [-140, -145, -45] },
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
          label: 'Patient ePHI / 42 CFR Part 2 Demo Policy -> Tier 0 Local',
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
        { traceIdShort: 'ephi-pt2', service: 'pii-firewall', peerService: 'tier0-local', operation: 'ephi_part2_demo_policy (local route)', durationMs: 2, status: 'ok' },
        { traceIdShort: 's3-sha',   service: 'vllm-h200', peerService: 's3-bucket', operation: 'PUT/GET SHA-256 (5,631B)', durationMs: 38, status: 'ok' },
        { traceIdShort: 'graf-pr',  service: 'hybrid-router', peerService: 'grafana-lgtmp', operation: 'Prometheus scrape (62 H200 reqs)', durationMs: 15, status: 'ok' },
      ],
    };
    sg.updateData(sgPayload);

    // Expose live 3D Data Star flight controller for voice walkthrough sync
    window.flySynapseDataStar = (fromId, toId, colorHex, label) => {
      if (!fromId || !toId) {
        if (typeof sg.clearDataStar === 'function') sg.clearDataStar();
        return;
      }
      if (typeof sg.flyDataStar === 'function') sg.flyDataStar(fromId, toId, colorHex, label);
    };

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
    setTimeout(() => fireNebiusPulse(false), 500);
    setInterval(() => fireNebiusPulse(pulseSeq % 3 === 0), 1400);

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
      { id: 'vllm-h200',    tier: 'workstation', accent: '#5ef2c0', cpuPct: 94, memPct: 90, latencyMs: 195, meshRxBps: 310_000_000, meshTxBps: 540_000_000 },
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

    const dnaStage = document.getElementById('dna-stage');
    const dnaFsBtn = document.getElementById('dna-fs-btn');
    if (dnaStage && dnaFsBtn) {
      const syncDnaFs = () => {
        const isFs = document.fullscreenElement === dnaStage;
        dnaStage.classList.toggle('is-fullscreen', isFs);
        dnaFsBtn.setAttribute('aria-pressed', String(isFs));
        dnaFsBtn.textContent = isFs ? 'Exit Fullscreen' : 'Fullscreen';
        setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
      };
      dnaFsBtn.addEventListener('click', () => {
        if (document.fullscreenElement === dnaStage) {
          document.exitFullscreen?.().catch(() => {});
        } else {
          dnaStage.requestFullscreen?.().catch(() => {});
        }
      });
      document.addEventListener('fullscreenchange', syncDnaFs);
    }
  }
})();
