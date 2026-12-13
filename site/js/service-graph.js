(function () {
  'use strict';

  /**
   * SYNAPSE // Live 4-Mode 3D Tempo Distributed Trace Engine (WebGL2 via Three.js)
   * perf-v10 compliant showpiece companion to topology.js (Celestial Sphere) and dna-helix.js.
   *
   * 4 Visual Modes (Follow Mode & Autonomous Director Tour work in every mode):
   * - synapse: Living neural cortex where services are orbiting soma stars firing electric signals
   * - warp:    High-velocity hyperspace jumps leaving plasma warp ribbons & speed lines
   * - thought: Soft luminous river of light tracing Larry's invoke_agent -> execute_tool reasoning
   * - flight:  Cockpit hop-by-hop chase camera locked behind the Hero Request Orb
   *
   * Always moving:
   * - Every service star continuously orbits and drifts in 3D with flexing Bezier 3D tubes.
   * - Constant time-compressed span comets from real sanitized Tempo traces.
   * - Star flares on span handling, crimson error supernova bursts, slow-span tension stretch
   *   and reddening, invoke_agent tool-call firework fan-outs, and multi-minute fading heat trails.
   * - Rich HUD: circular sparkline rings + req/s/p95/err% labels, live trace waterfall card,
   *   live sanitized span ticker, and interactive 1-hour trace replay scrubber.
   */

  const SYN_BAKE_QUAD_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
    }
  `;

  // Distinct Badass Neural Cortex / Holographic Quantum Grid Chamber Dome (NOT a space nebula)
  const SYN_CORTEX_DOME_FRAG = `
    precision highp float;
    varying vec2 vUv;

    float h31(vec3 p) {
      p = fract(p * 0.1031);
      p += dot(p, p.yzx + 33.33);
      return fract((p.x + p.y) * p.z);
    }

    float n3(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      return mix(
        mix(mix(h31(i + vec3(0,0,0)), h31(i + vec3(1,0,0)), f.x),
            mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x),
            mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }

    float fbm5(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      mat3 rot = mat3(0.0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
      for (int i = 0; i < 5; i++) {
        v += a * n3(p);
        p = rot * p * 2.05 + vec3(1.9, -1.3, 2.2);
        a *= 0.5;
      }
      return v;
    }

    // Crisp hex-grid edge distance for holographic neural chamber telemetry grid
    float hexEdge(vec2 p) {
      p *= vec2(1.0, 1.1547);
      vec2 a = mod(p, vec2(1.0, 1.0)) - 0.5;
      vec2 b = mod(p - 0.5, vec2(1.0, 1.0)) - 0.5;
      vec2 g = dot(a, a) < dot(b, b) ? a : b;
      float d = max(abs(g.x) * 1.73205 + abs(g.y), abs(g.y) * 2.0);
      return smoothstep(0.86, 0.98, d);
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));

      // Deep velvety obsidian-indigo cortical chamber base (high contrast so glowing stars & axons POP!)
      float horizon = exp(-d.y * d.y * 4.6);
      vec3 col = mix(vec3(0.005, 0.004, 0.014), vec3(0.015, 0.008, 0.036), horizon);

      // Subtle glowing 3D electric neural dendrite veins etched into the deep chamber walls
      vec3 warp = vec3(fbm5(d * 2.6), fbm5(d * 2.6 + vec3(3.4, -2.1, 1.2)), fbm5(d * 2.6 - vec3(1.8, 2.7, 3.1)));
      float fA = fbm5(d * 4.6 + warp * 1.65);
      float fB = fbm5(d * 7.8 - warp * 1.35 + vec3(2.5, -1.9, 1.4));
      float dendriteA = pow(clamp(1.0 - abs(fA * 2.0 - 1.0), 0.0, 1.0), 7.0);
      float dendriteB = pow(clamp(1.0 - abs(fB * 2.0 - 1.0), 0.0, 1.0), 8.2);
      float corticalGlow = smoothstep(0.46, 0.90, fA) * (0.25 + horizon * 0.65);

      // Crisp subtle holographic spherical hex-grid & telemetry meridian arcs
      vec2 gridUv = vec2(vUv.x * 26.0, vUv.y * 13.0);
      float hx = hexEdge(gridUv) * (0.12 + horizon * 0.34);
      float latArc = pow(abs(sin(theta * 12.0)), 52.0) * 0.16;
      float lonArc = pow(abs(sin(phi * 12.0)), 56.0) * sinT * 0.14;

      col += vec3(0.16, 0.05, 0.34) * corticalGlow * 0.36;
      col += vec3(0.68, 0.14, 0.48) * dendriteA * (0.42 + horizon * 0.55) * 0.38;
      col += vec3(0.10, 0.62, 0.86) * dendriteB * 0.36;
      col += vec3(0.26, 0.72, 0.94) * hx * 0.14;
      col += vec3(0.46, 0.30, 0.88) * (latArc + lonArc) * 0.32;
      col += vec3(0.06, 0.22, 0.36) * horizon * 0.16;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  // perf-v10: lighter cortical chamber bake for small screens / phones
  const SYN_CORTEX_DOME_LITE_FRAG = `
    precision highp float;
    varying vec2 vUv;

    float h31(vec3 p) {
      p = fract(p * 0.1031);
      p += dot(p, p.yzx + 33.33);
      return fract((p.x + p.y) * p.z);
    }

    float n3(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(h31(i + vec3(0,0,0)), h31(i + vec3(1,0,0)), f.x),
            mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x),
            mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }

    float fbm3(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      mat3 rot = mat3(0.0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
      for (int i = 0; i < 3; i++) {
        v += a * n3(p);
        p = rot * p * 2.05 + vec3(1.9, -1.3, 2.2);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));
      float horizon = exp(-d.y * d.y * 4.6);
      vec3 col = mix(vec3(0.005, 0.004, 0.014), vec3(0.015, 0.008, 0.036), horizon);
      float fA = fbm3(d * 4.4);
      float fB = fbm3(d * 7.2 + vec3(2.4, -1.6, 1.3));
      float dA = pow(clamp(1.0 - abs(fA * 2.0 - 1.0), 0.0, 1.0), 6.5);
      float dB = pow(clamp(1.0 - abs(fB * 2.0 - 1.0), 0.0, 1.0), 7.6);
      float latArc = pow(abs(sin(theta * 12.0)), 52.0) * 0.14;
      col += vec3(0.16, 0.05, 0.34) * smoothstep(0.46, 0.90, fA) * 0.32;
      col += vec3(0.68, 0.14, 0.48) * dA * 0.36;
      col += vec3(0.10, 0.62, 0.86) * dB * 0.34;
      col += vec3(0.46, 0.30, 0.88) * latArc * 0.28;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  const SYN_SKY_RUNTIME_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const SYN_SKY_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    uniform vec3 uTint;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb * uTint;
      float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(max(col + dither, 0.0), 1.0);
    }
  `;

  // Electric synaptic aurora plasma veil for volumetric depth curtains
  const SYN_VEIL_BAKE_FRAG = `
    precision highp float;
    uniform float uSeed;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uOpacity;
    varying vec2 vUv;

    float h21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float n2(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
        mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.52;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 5; i++) {
        v += a * n2(p);
        p = rot * p * 2.08 + vec2(1.7, -2.1);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
      float radial = pow(smoothstep(1.0, 0.06, r), 1.65);
      vec2 uv = p * 2.4 + vec2(uSeed * 3.7, -uSeed * 2.1);
      vec2 warp = vec2(fbm(uv), fbm(uv + vec2(0.0, 2.9)));
      float d1 = fbm(uv * 1.55 + warp * 1.75);
      float d2 = fbm(uv * 3.2 - warp * 1.25);
      float filament = pow(clamp(1.0 - abs(d2 * 2.0 - 1.0), 0.0, 1.0), 3.6);
      float glow = smoothstep(0.28, 0.86, d1 * 0.62 + d2 * 0.48);
      vec3 col = mix(uColorB, uColorA, clamp(d1 * 0.78 + filament * 0.65, 0.0, 1.0));
      col += vec3(0.90, 0.95, 1.0) * filament * 0.20;
      float alpha = clamp(radial * (glow * 0.45 + filament * 0.52) * uOpacity, 0.0, 0.24);
      gl_FragColor = vec4(col * alpha, 1.0);
    }
  `;

  const SYN_VEIL_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    uniform float uBreath;
    uniform vec3 uTint;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb * uTint * uBreath;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // Baked once on init: radial optical bloom + 4-spike diffraction starburst + anamorphic flare
  const SYN_FLARE_BAKE_FRAG = `
    precision highp float;
    varying vec2 vUv;
    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) { gl_FragColor = vec4(0.0); return; }
      float core = exp(-r * 6.2);
      float bloom = exp(-r * 2.6) * 0.62;
      float outer = pow(clamp(1.0 - r, 0.0, 1.0), 2.5) * 0.30;
      float spikeH = exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 2.25) * 0.88;
      float spikeV = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 3.0) * 0.60;
      vec2 d45 = vec2(p.x + p.y, p.x - p.y) * 0.7071;
      float diagA = exp(-abs(d45.x) * 34.0) * exp(-abs(d45.y) * 4.2) * 0.32;
      float diagB = exp(-abs(d45.y) * 34.0) * exp(-abs(d45.x) * 4.2) * 0.32;
      float intensity = clamp(core + bloom + outer + spikeH + spikeV + diagA + diagB, 0.0, 1.0);
      float a = intensity * smoothstep(1.0, 0.78, r);
      vec3 col = mix(vec3(0.86, 0.96, 1.0), vec3(1.0, 1.0, 1.0), clamp(core * 1.4, 0.0, 1.0));
      gl_FragColor = vec4(col * a, a);
    }
  `;

  // Animated 3D Neural Soma / Stellar Plasma Shader (with supernova crimson flash uniform)
  const SYN_STAR_VERT = `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec3 vObjPos;
    void main() {
      vObjPos = position;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const SYN_STAR_FRAG = `
    precision highp float;
    uniform float uTime;
    uniform vec3 uCoreColor;
    uniform vec3 uEdgeColor;
    uniform float uExcite;
    uniform float uErrorFlash;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec3 vObjPos;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }

    float noise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }

    void main() {
      vec3 p = normalize(vObjPos) * 3.5;
      float n1 = noise(p + vec3(uTime * 0.48, -uTime * 0.32, uTime * 0.36));
      float n2 = noise(p * 2.2 - vec3(uTime * 0.62, uTime * 0.38, -uTime * 0.28) + vec3(n1 * 1.45));
      float n3 = noise(p * 4.5 + vec3(-uTime * 0.42, uTime * 0.66, uTime * 0.35));
      float plasma = clamp(n1 * 0.48 + n2 * 0.35 + n3 * 0.17, 0.0, 1.0);
      float veins = pow(clamp(1.0 - abs(n2 * 2.0 - 1.0), 0.0, 1.0), 2.3);

      float ndotv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
      float hotCore = pow(ndotv, 1.25);
      float rim = pow(1.0 - ndotv, 1.70);

      vec3 whiteHot = vec3(1.0, 0.995, 0.98);
      vec3 errRed = vec3(1.0, 0.16, 0.08);
      vec3 cyanSurge = vec3(0.45, 0.94, 1.0);

      vec3 activeCore = mix(uCoreColor, errRed, clamp(uErrorFlash, 0.0, 1.0));
      vec3 activeEdge = mix(uEdgeColor * 0.45, errRed * 0.35, clamp(uErrorFlash, 0.0, 1.0));
      // High-contrast boiling convective plasma granulation so close-ups show rich 3D surface texture (zero whiteout!)
      vec3 base = mix(activeEdge, activeCore, smoothstep(0.18, 0.86, plasma));
      base += mix(activeCore, whiteHot, 0.48) * veins * (0.42 + uExcite * 0.32);

      vec3 col = mix(base, whiteHot, hotCore * (0.14 + uExcite * 0.14));
      col += mix(activeCore, cyanSurge, clamp(uExcite * 0.45 * (1.0 - uErrorFlash), 0.0, 0.55)) * rim * (0.72 + uExcite * 0.65);
      col *= (0.86 + plasma * 0.24 + min(0.32, uExcite * 0.24) + uErrorFlash * 0.28);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const SYN_CORONA_VERT = `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const SYN_CORONA_FRAG = `
    precision highp float;
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uPower;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      float ndotv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
      float glow = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
      gl_FragColor = vec4(uColor * (1.12 + uIntensity * 0.55), glow * uIntensity);
    }
  `;

  const SYN_PT_VERT = `
    attribute float aSize;
    attribute vec3 aColor;
    varying vec3 vColor;
    void main() {
      vColor = aColor;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize <= 0.01 ? 0.0 : clamp(aSize * (400.0 / max(52.0, -mvPos.z)), 1.8, 34.0);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const SYN_PT_FRAG = `
    precision highp float;
    varying vec3 vColor;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float core = exp(-d * 8.5);
      float halo = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 1.5);
      vec3 col = mix(vColor, vec3(1.0, 1.0, 1.0), core * 0.90);
      gl_FragColor = vec4(col, clamp(halo * 0.82 + core * 0.98, 0.0, 1.0));
    }
  `;

  const MODE_THEMES = {
    synapse: {
      label: 'SYNAPSE · LIVING NEURAL ENGINE',
      skyTint: [0.98, 0.90, 1.08],
      veilTint: [0.85, 0.65, 0.95],
      pulseHex: '#38BDF8',
      returnHex: '#E879F9',
      heatHex: '#FF6B00',
      trailMult: 1.25,
      ribbonScale: 0.92,
      warpGain: 0.72,
    },
    warp: {
      label: 'WARP TRAIL · HYPERSPACE JUMPS',
      skyTint: [0.72, 0.96, 1.18],
      veilTint: [0.58, 0.88, 1.08],
      pulseHex: '#7DD3FC',
      returnHex: '#FBBF24',
      heatHex: '#38BDF8',
      trailMult: 2.2,
      ribbonScale: 0.84,
      warpGain: 1.55,
    },
    thought: {
      label: 'THOUGHT STREAM · LARRY REASONING RIVER',
      skyTint: [0.68, 1.05, 0.98],
      veilTint: [0.55, 0.98, 0.92],
      pulseHex: '#5EF2C0',
      returnHex: '#A78BFA',
      heatHex: '#34D399',
      trailMult: 1.55,
      ribbonScale: 1.22,
      warpGain: 0.35,
    },
    flight: {
      label: 'FLIGHT PATH · COCKPIT RIDE-ALONG',
      skyTint: [0.88, 0.92, 1.12],
      veilTint: [0.72, 0.76, 0.96],
      pulseHex: '#38BDF8',
      returnHex: '#5EF2C0',
      heatHex: '#FF8A2B',
      trailMult: 1.75,
      ribbonScale: 0.96,
      warpGain: 1.45,
    },
  };

  const GL_DYNAMIC_DRAW = 35048;
  const WRAP_REPEAT = 1000;
  const WRAP_CLAMP = 1001;
  const expDamp = (rate, dt) => 1 - Math.exp(-rate * dt);
  const smoothstep01 = (t) => {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  };

  function errorRateColorHex(errPct) {
    const e = Math.max(0, Math.min(100, Number(errPct) || 0));
    if (e <= 0.25) return '#5EF2C0';
    if (e < 5) {
      const t = (e - 0.25) / 4.75;
      const r = Math.round(94 + (255 - 94) * t);
      const g = Math.round(242 + (179 - 242) * t);
      const b = Math.round(192 + (71 - 192) * t);
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    }
    const t = Math.min(1, (e - 5) / 12);
    const r = 255;
    const g = Math.round(179 + (77 - 179) * t);
    const b = Math.round(71 + (26 - 71) * t);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  function fmtRate(rps, calls) {
    if (rps >= 10) return `${rps.toFixed(1)}/s`;
    if (rps >= 1) return `${rps.toFixed(2)}/s`;
    if (rps >= 0.05) return `${(rps * 60).toFixed(1)}/m`;
    if (calls > 0) return `${calls} req`;
    return 'idle';
  }

  function fmtLat(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return '--';
    if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`;
    if (ms >= 10) return `${Math.round(ms)}ms`;
    return `${ms.toFixed(1)}ms`;
  }

  function fmtClockShort(tsMs) {
    try {
      return new Date(tsMs).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return '--:--';
    }
  }

  // Zero-GC pre-allocated dynamic curved 3D tube geometry builder (updates vertex positions in-place every frame!)
  function createDynamicTubeGeo(THREE, segs, radSegs) {
    const vertCount = (segs + 1) * (radSegs + 1);
    const positions = new Float32Array(vertCount * 3);
    const indices = [];
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < radSegs; j++) {
        const a = i * (radSegs + 1) + j;
        const b = (i + 1) * (radSegs + 1) + j;
        const c = (i + 1) * (radSegs + 1) + (j + 1);
        const d = i * (radSegs + 1) + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3).setUsage(GL_DYNAMIC_DRAW));
    geo.setIndex(indices);
    geo.userData.segs = segs;
    geo.userData.radSegs = radSegs;
    return geo;
  }

  class ServiceGraphConstellation {
    constructor(canvas, hudCanvas, tooltipEl, onSelectService) {
      this.canvas = canvas;
      this.hudCanvas = hudCanvas;
      this.hudCtx = hudCanvas ? hudCanvas.getContext('2d') : null;
      this.tooltip = tooltipEl;
      this.onSelectService = onSelectService;

      this.nodes = [];
      this.edges = [];
      this.starMap = new Map();
      this.edgeMap = new Map();
      this.projectedHud = [];

      this.reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.paused = this.reducedMotion;
      this.hoveredId = null;
      this.selectedId = null;

      // 4 Visual Modes: 'synapse' (default) | 'warp' | 'thought' | 'flight'
      this.visualMode = 'synapse';
      this.followEnabled = false;
      this.preset = 'orbit'; // wide full-constellation view by default so all service names + moving packets fit on screen
      this.inViewport = false;
      this.raf = 0;

      this.w = 1200;
      this.h = 640;
      this._startTime = performance.now();
      this.lastTime = this._startTime;
      this._smoothDt = 1 / 60;
      this._textWidthCache = new Map();

      // perf-v10: adaptive quality guard state (0=full, 1=half veils+no HUD bloom, 2=0 veils/dust/speedlines/rings, 3=dpr 0.80, 4=dpr 0.65)
      this._qualityStep = 0;
      this._dprScale = 1.0;
      this._avgFrameMs = 16.6;
      this._perfSampleCount = 0;
      this._lastQualityAdjustMs = 0;

      // Live traces, time-compressed traffic comets, 1-hour scrubber, and span ticker state
      this.activeWaves = [];
      this.comets = [];
      this.seenPulseIds = new Set();
      this.replayQueue = [];
      this.recentSpans = [];
      this._replayCursor = 0;
      this._trafficSpawnAcc = 0;
      this._lastLiveBannerMs = 0;
      this._liveBannerText = '';
      this.scrubMinutes = 0; // 0 = live real-time, -60..-1 = scrubbing back into the last hour

      this.follow = {
        mode: 'idle', // 'idle' | 'establishing' | 'armed' | 'flying'
        source: 'replay', // 'live' | 'ride-along' | 'replay' | 'scrub' | 'tour' | 'alert'
        armedService: null,
        traceIdShort: '',
        traceSpans: [],
        traceTotalMs: 100,
        legs: [],
        legIdx: 0,
        legElapsed: 0,
        impactFired: false,
        fanoutFired: false,
        establishElapsed: 0,
        heroActive: false,
        heroColorHex: '#38BDF8',
        activeStarId: null,
        activeEdgeId: null,
        bannerKey: '',
        lockedReplay: false,
        lockedPulse: null,
        lockedTraceId: null,
      };

      // Cross-world bus, keyboard focus, alert choreography, tool-flight HUD, and anonymous presence
      this.kbdFocusedId = null;
      this._linkedHighlightIds = new Set();
      this._linkedHighlightUntil = 0;
      this._alertChoreo = {
        active: false,
        simulated: false,
        ruleName: '',
        fromService: '',
        toService: '',
        until: 0,
        lastCometMs: 0,
      };
      this._presence = { viewers: 1, asksLast5m: 0 };
      this._flightHud = {
        active: false,
        hideTimer: 0,
        lastPulse: null,
      };

      // Particle pools for Hero comet embers + radial sparks + red supernovas + fireworks
      this.embers = [];
      this.sparks = [];
      this.shockwaves = [];
      this._emberSpawnAcc = 0;

      this.dragging = false;
      this.dragMoved = false;
      this.lastPointer = { x: 0, y: 0 };

      this.cam = {
        yaw: 0.24,
        pitch: 0.22,
        dist: 760,
        targetYaw: 0.24,
        targetPitch: 0.22,
        targetDist: 760,
        focus: null,
        targetFocus: null,
        autoOrbit: !this.reducedMotion,
      };
      this._camFov = 45;
      this._camRoll = 0;
      this._warpFactor = 0;
      this._lastCamSpeed = 0;

      this.THREE = window.THREE;
      this.webglReady = false;
      if (this.THREE && this.canvas) {
        try {
          this._initThree();
          this.webglReady = true;
        } catch (err) {
          console.error('[synapse] WebGL init failed:', err);
        }
      }

      this._initControls();
      this._bindEvents();
      this._resize();
      this._applyFramingToCam(true);

      // perf-v10: pause rAF immediately when canvas leaves viewport or tab becomes hidden
      if ('IntersectionObserver' in window && this.canvas) {
        this._visObserver = new IntersectionObserver(
          (entries) => {
            this.inViewport = entries.some((e) => e.isIntersecting);
            if (this.inViewport) {
              this._ensureLoop();
            } else if (this.raf) {
              cancelAnimationFrame(this.raf);
              this.raf = 0;
            }
          },
          { rootMargin: '20px' },
        );
        this._visObserver.observe(this.canvas);
      } else {
        this.inViewport = true;
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (this.raf) {
            cancelAnimationFrame(this.raf);
            this.raf = 0;
          }
        } else if (this.inViewport) {
          this._ensureLoop();
        }
      });

      this._renderSingleFrame();
      this._ensureLoop();
    }

    _initThree() {
      const THREE = this.THREE;
      this.cam.focus = new THREE.Vector3(0, 0, 0);
      this.cam.targetFocus = new THREE.Vector3(0, 0, 0);
      this._camPos = new THREE.Vector3(180, 145, 740);
      this._camLook = new THREE.Vector3(0, 0, 0);
      this._prevCamPos = this._camPos.clone();
      this._desiredCamPos = this._camPos.clone();
      this._desiredCamLook = this._camLook.clone();
      this._heroPos = new THREE.Vector3();
      this._heroTan = new THREE.Vector3(1, 0, 0);
      this._worldUp = new THREE.Vector3(0, 1, 0);

      this.raycaster = new THREE.Raycaster();
      this.pointerNdc = new THREE.Vector2();
      this._tmpVec = new THREE.Vector3();
      this._tmpPt = new THREE.Vector3();
      this._tmpTail = new THREE.Vector3();
      this._tmpSide = new THREE.Vector3();
      this._tmpUp = new THREE.Vector3();
      this._tmpTan = new THREE.Vector3();
      this._tmpNorm = new THREE.Vector3();
      this._tmpBinorm = new THREE.Vector3();
      this._tmpMid = new THREE.Vector3();
      this._tmpCol = new THREE.Color();
      this._tmpCol2 = new THREE.Color();

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
      this._gpuProfile = this._detectGpuProfile();
      this.maxAnisotropy = Math.min(8, this.renderer.capabilities?.getMaxAnisotropy?.() || 4);
      this.renderer.setPixelRatio(this._effectiveDpr());
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.04;
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;

      this.canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
        if (this.raf) {
          cancelAnimationFrame(this.raf);
          this.raf = 0;
        }
      });
      this.canvas.addEventListener('webglcontextrestored', () => {
        this._resize();
        this._ensureLoop();
      });

      const lite = Boolean(this._gpuProfile?.isSmallScreen);
      this._sharedStarGeo = new THREE.SphereGeometry(1, lite ? 24 : 44, lite ? 24 : 44);
      this._sharedCoronaGeo = new THREE.SphereGeometry(1.56, lite ? 18 : 28, lite ? 18 : 28);
      this._sharedOuterGlowGeo = new THREE.SphereGeometry(2.58, lite ? 16 : 24, lite ? 16 : 24);
      this._sharedHaloRingGeo = new THREE.RingGeometry(1.62, 1.71, lite ? 32 : 56);
      this._sharedOuterRingGeo = new THREE.RingGeometry(2.04, 2.10, lite ? 32 : 56);
      this._sharedShockGeo = new THREE.RingGeometry(0.90, 1.20, 48);

      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x070416, 0.00022);
      this.camera = new THREE.PerspectiveCamera(45, 16 / 9, 4, 5200);
      this.scene.add(this.camera);

      this.scene.add(new THREE.AmbientLight(0x1f1942, 0.52));
      this.scene.add(new THREE.HemisphereLight(0x8be9ff, 0x260c38, 0.56));
      const rimA = new THREE.DirectionalLight(0xe879f9, 0.42);
      rimA.position.set(-440, 260, 340);
      this.scene.add(rimA);
      const rimB = new THREE.DirectionalLight(0x38bdf8, 0.42);
      rimB.position.set(440, -180, -340);
      this.scene.add(rimB);

      this.cosmosGroup = new THREE.Group();
      this.scene.add(this.cosmosGroup);
      this.edgesGroup = new THREE.Group();
      this.scene.add(this.edgesGroup);
      this.starsGroup = new THREE.Group();
      this.scene.add(this.starsGroup);
      this.pulsesGroup = new THREE.Group();
      this.scene.add(this.pulsesGroup);

      this._starFlareTex = this._bakeShaderToTexture(
        lite ? 128 : 256,
        lite ? 128 : 256,
        SYN_FLARE_BAKE_FRAG,
        {},
        WRAP_CLAMP,
        WRAP_CLAMP,
      );

      this._buildCortexChamber();
      this._buildCortexRings();
      this._buildSynapticMotes();
      this._buildPulseSystem();
      this._buildHeroOrbAndShockwaves();
      this._buildSpeedLines();
    }

    _detectGpuProfile() {
      const gl = this.renderer.getContext();
      const maxTex = this.renderer.capabilities?.maxTextureSize || 2048;
      let gpuName = '';
      try {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        if (dbg) gpuName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      } catch {}
      const isSoftware = /swiftshader|llvmpipe|softpipe|mesa offscreen|basic render/i.test(gpuName);
      const isMobile =
        /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
        (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);
      const isSmallScreen = isMobile || window.innerWidth <= 680;
      return { maxTex, gpuName, isSoftware, isMobile, isSmallScreen };
    }

    _nativeDpr() {
      const raw = window.devicePixelRatio || 1;
      const cap = this._gpuProfile?.isSmallScreen || window.innerWidth <= 680 ? 1.5 : 2;
      return Math.min(raw, cap);
    }

    _hudDpr() {
      return Math.min(window.devicePixelRatio || 1, 3);
    }

    _effectiveDpr() {
      const native = this._nativeDpr();
      return Math.max(0.6, Math.min(native, Math.round(native * this._dprScale * 20) / 20));
    }

    _bakeShaderToTexture(width, height, fragmentShader, uniforms, wrapS = WRAP_CLAMP, wrapT = WRAP_CLAMP) {
      const THREE = this.THREE;
      const bakeScene = new THREE.Scene();
      const quadGeo = new THREE.PlaneGeometry(1, 1);
      const quadMat = new THREE.ShaderMaterial({
        uniforms: uniforms || {},
        vertexShader: SYN_BAKE_QUAD_VERT,
        fragmentShader,
        side: THREE.DoubleSide,
        depthTest: false,
        depthWrite: false,
      });
      const quadMesh = new THREE.Mesh(quadGeo, quadMat);
      quadMesh.frustumCulled = false;
      bakeScene.add(quadMesh);

      this.renderer.setPixelRatio(1);
      this.renderer.setSize(width, height, false);
      this.renderer.render(bakeScene, this.camera);

      const outCanvas = document.createElement('canvas');
      outCanvas.width = width;
      outCanvas.height = height;
      outCanvas.getContext('2d').drawImage(this.canvas, 0, 0, width, height);

      quadGeo.dispose();
      quadMat.dispose();

      const tex = new THREE.CanvasTexture(outCanvas);
      tex.wrapS = wrapS;
      tex.wrapT = wrapT;
      tex.anisotropy = this.maxAnisotropy;
      tex.needsUpdate = true;
      return tex;
    }

    _buildCortexChamber() {
      const THREE = this.THREE;
      const gp = this._gpuProfile || { maxTex: 2048, isSoftware: false, isMobile: false, isSmallScreen: false };
      const lite = Boolean(gp.isSmallScreen);
      const skyW = lite ? (gp.isSoftware ? 512 : 1024) : gp.isSoftware ? 1024 : gp.maxTex < 4096 ? 2048 : 4096;
      const skyH = skyW / 2;
      const veilSz = lite ? 384 : gp.isSoftware ? 512 : 768;
      const skyFrag = lite ? SYN_CORTEX_DOME_LITE_FRAG : SYN_CORTEX_DOME_FRAG;

      const skyTex = this._bakeShaderToTexture(skyW, skyH, skyFrag, {}, WRAP_REPEAT, WRAP_CLAMP);
      this.skyUniforms = {
        uMap: { value: skyTex },
        uTint: { value: new THREE.Vector3(1.05, 0.96, 1.15) },
      };
      this.skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(2400, lite ? 28 : 52, lite ? 20 : 38),
        new THREE.ShaderMaterial({
          uniforms: this.skyUniforms,
          vertexShader: SYN_SKY_RUNTIME_VERT,
          fragmentShader: SYN_SKY_RUNTIME_FRAG,
          side: THREE.BackSide,
          depthWrite: false,
          fog: false,
        }),
      );
      this.cosmosGroup.add(this.skyDome);

      // 6 deep-Z cortical plasma veils (2 mobile) for massive parallax depth
      this.nebulaClouds = [];
      const planeGeo = new THREE.PlaneGeometry(1, 1);
      const allDefs = [
        { pos: [-680, 260, -840], scale: 940, seed: 3.1, cA: '#e879f9', cB: '#312e81', op: 0.14, spin: 0.012 },
        { pos: [700, -210, -760], scale: 960, seed: 6.4, cA: '#38bdf8', cB: '#4c1d95', op: 0.14, spin: -0.010 },
        { pos: [160, 440, 820], scale: 880, seed: 9.2, cA: '#5ef2c0', cB: '#3b0764', op: 0.12, spin: 0.013 },
        { pos: [-590, -290, 680], scale: 900, seed: 11.7, cA: '#f472b6', cB: '#1e1b4b', op: 0.12, spin: -0.011 },
        { pos: [470, 310, -240], scale: 720, seed: 14.3, cA: '#22d3ee', cB: '#3b0764', op: 0.11, spin: 0.015 },
        { pos: [-450, -150, -300], scale: 740, seed: 18.8, cA: '#a78bfa', cB: '#1e1b4b', op: 0.11, spin: -0.014 },
      ];
      const defs = lite ? allDefs.slice(0, 2) : allDefs;
      for (let i = 0; i < defs.length; i++) {
        const cl = defs[i];
        const tex = this._bakeShaderToTexture(
          veilSz,
          veilSz,
          SYN_VEIL_BAKE_FRAG,
          {
            uSeed: { value: cl.seed },
            uColorA: { value: new THREE.Color(cl.cA) },
            uColorB: { value: new THREE.Color(cl.cB) },
            uOpacity: { value: cl.op },
          },
          WRAP_CLAMP,
          WRAP_CLAMP,
        );
        const u = {
          uMap: { value: tex },
          uBreath: { value: 1.0 },
          uTint: { value: new THREE.Vector3(1.1, 0.85, 1.25) },
        };
        const mesh = new THREE.Mesh(
          planeGeo,
          new THREE.ShaderMaterial({
            uniforms: u,
            vertexShader: SYN_SKY_RUNTIME_VERT,
            fragmentShader: SYN_VEIL_RUNTIME_FRAG,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            fog: false,
          }),
        );
        mesh.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
        mesh.scale.set(cl.scale, cl.scale, 1);
        this.cosmosGroup.add(mesh);
        this.nebulaClouds.push({ mesh, uniforms: u, spin: i * 1.1, spinSpeed: cl.spin, breathPhase: i * 1.4 });
      }
    }

    // 3 gigantic tilted 3D holographic telemetry rings surrounding the cortex chamber for unmistakable 3D parallax
    _buildCortexRings() {
      const THREE = this.THREE;
      this.cortexRings = new THREE.Group();
      const ringSpecs = [
        { r: 495, tube: 1.15, col: '#38bdf8', op: 0.16, rx: 1.18, ry: 0.24, rz: 0.15, sx: 0.016, sy: 0.032 },
        { r: 645, tube: 1.35, col: '#e879f9', op: 0.14, rx: -0.78, ry: 0.62, rz: 0.38, sx: -0.012, sy: -0.024 },
        { r: 810, tube: 1.25, col: '#5ef2c0', op: 0.11, rx: 0.42, ry: -0.84, rz: -0.22, sx: 0.009, sy: 0.018 },
      ];
      const segs = this._gpuProfile?.isSmallScreen ? 56 : 112;
      this._cortexRingItems = [];
      for (const rs of ringSpecs) {
        const mesh = new THREE.Mesh(
          new THREE.TorusGeometry(rs.r, rs.tube, 6, segs),
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(rs.col),
            transparent: true,
            opacity: rs.op,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        mesh.rotation.set(rs.rx, rs.ry, rs.rz);
        this.cortexRings.add(mesh);
        this._cortexRingItems.push({ mesh, sx: rs.sx, sy: rs.sy });
      }
      this.cosmosGroup.add(this.cortexRings);
    }

    // Distant neural energy nodes + foreground floating synaptic dust motes for continuous parallax
    _buildSynapticMotes() {
      const THREE = this.THREE;
      const lite = Boolean(this._gpuProfile?.isSmallScreen);

      const farCount = lite ? 800 : 2200;
      const fPos = new Float32Array(farCount * 3);
      const fCol = new Float32Array(farCount * 3);
      const fSiz = new Float32Array(farCount);
      const farPal = [
        new THREE.Color('#38bdf8'),
        new THREE.Color('#e879f9'),
        new THREE.Color('#5ef2c0'),
        new THREE.Color('#a78bfa'),
        new THREE.Color('#f472b6'),
      ];
      for (let i = 0; i < farCount; i++) {
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 980 + Math.random() * 1120;
        fPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        fPos[i * 3 + 1] = r * Math.cos(phi);
        fPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        const c = farPal[i % farPal.length];
        const b = 0.42 + Math.random() * 0.56;
        fCol[i * 3] = c.r * b;
        fCol[i * 3 + 1] = c.g * b;
        fCol[i * 3 + 2] = c.b * b;
        fSiz[i] = 1.4 + Math.random() * 3.0;
      }
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fPos, 3));
      fGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(fCol, 3));
      fGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(fSiz, 1));
      this.starfield = new THREE.Points(
        fGeo,
        new THREE.ShaderMaterial({
          vertexShader: SYN_PT_VERT,
          fragmentShader: SYN_PT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.cosmosGroup.add(this.starfield);

      const dustCount = lite ? 300 : 920;
      const dPos = new Float32Array(dustCount * 3);
      const dCol = new Float32Array(dustCount * 3);
      const dSiz = new Float32Array(dustCount);
      for (let i = 0; i < dustCount; i++) {
        dPos[i * 3] = (Math.random() - 0.5) * 1020;
        dPos[i * 3 + 1] = (Math.random() - 0.5) * 680;
        dPos[i * 3 + 2] = (Math.random() - 0.5) * 860;
        const c = farPal[i % farPal.length];
        const b = 0.28 + Math.random() * 0.40;
        dCol[i * 3] = c.r * b;
        dCol[i * 3 + 1] = c.g * b;
        dCol[i * 3 + 2] = c.b * b;
        dSiz[i] = 1.8 + Math.random() * 3.2;
      }
      const dGeo = new THREE.BufferGeometry();
      dGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPos, 3));
      dGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(dCol, 3));
      dGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(dSiz, 1));
      this.cosmicDust = new THREE.Points(
        dGeo,
        new THREE.ShaderMaterial({
          vertexShader: SYN_PT_VERT,
          fragmentShader: SYN_PT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.cosmosGroup.add(this.cosmicDust);
    }

    _buildPulseSystem() {
      const THREE = this.THREE;
      this.maxPulses = 920;
      const pos = new Float32Array(this.maxPulses * 3);
      const col = new Float32Array(this.maxPulses * 3);
      const siz = new Float32Array(this.maxPulses);
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3).setUsage(GL_DYNAMIC_DRAW));
      pGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 3).setUsage(GL_DYNAMIC_DRAW));
      pGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(siz, 1).setUsage(GL_DYNAMIC_DRAW));
      this.pulsePoints = new THREE.Points(
        pGeo,
        new THREE.ShaderMaterial({
          vertexShader: SYN_PT_VERT,
          fragmentShader: SYN_PT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.pulsePoints.frustumCulled = false;
      this.pulsesGroup.add(this.pulsePoints);

      this.maxStreaks = 540;
      const sPos = new Float32Array(this.maxStreaks * 2 * 3);
      const sCol = new Float32Array(this.maxStreaks * 2 * 3);
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sPos, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setAttribute('color', new THREE.Float32BufferAttribute(sCol, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setDrawRange(0, 0);
      this.pulseStreaks = new THREE.LineSegments(
        sGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.pulseStreaks.frustumCulled = false;
      this.pulsesGroup.add(this.pulseStreaks);
    }

    _buildHeroOrbAndShockwaves() {
      const THREE = this.THREE;
      this.heroGroup = new THREE.Group();
      this.heroGroup.visible = false;

      const coreMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.4, 20, 20),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      this.heroGroup.add(coreMesh);

      this.heroHaloUniforms = {
        uColor: { value: new THREE.Color('#38BDF8') },
        uIntensity: { value: 0.95 },
        uPower: { value: 1.9 },
      };
      const haloMesh = new THREE.Mesh(
        new THREE.SphereGeometry(5.6, 20, 20),
        new THREE.ShaderMaterial({
          uniforms: this.heroHaloUniforms,
          vertexShader: SYN_CORONA_VERT,
          fragmentShader: SYN_CORONA_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.BackSide,
        }),
      );
      this.heroGroup.add(haloMesh);

      this.heroFlareMat = new THREE.SpriteMaterial({
        map: this._starFlareTex,
        color: new THREE.Color('#38BDF8'),
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.heroFlare = new THREE.Sprite(this.heroFlareMat);
      this.heroFlare.scale.set(22, 22, 1);
      this.heroGroup.add(this.heroFlare);

      this.heroLight = new THREE.PointLight(0x38bdf8, 0, 340, 1.6);
      this.heroGroup.add(this.heroLight);
      this.pulsesGroup.add(this.heroGroup);

      // Pool of 6 reusable expanding 3D shockwave rings (impacts, red error supernovas, firework fan-outs!)
      this._shockPool = [];
      for (let i = 0; i < 6; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color('#38BDF8'),
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(this._sharedShockGeo, mat);
        mesh.visible = false;
        this.pulsesGroup.add(mesh);
        this._shockPool.push({ mesh, mat, active: false, elapsed: 0, duration: 0.78, maxScale: 72 });
      }
    }

    _buildSpeedLines() {
      const THREE = this.THREE;
      const count = this._gpuProfile?.isSmallScreen ? 42 : 120;
      this._speedLineMeta = [];
      const pos = new Float32Array(count * 2 * 3);
      const col = new Float32Array(count * 2 * 3);
      const picks = [
        new THREE.Color('#38BDF8'),
        new THREE.Color('#5EF2C0'),
        new THREE.Color('#E879F9'),
        new THREE.Color('#FFB347'),
      ];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 32 + Math.random() * 118;
        const z = -20 - Math.random() * 360;
        const len = 20 + Math.random() * 48;
        this._speedLineMeta.push({
          x: Math.cos(ang) * rad,
          y: Math.sin(ang) * rad * 0.68,
          z,
          len,
          speed: 240 + Math.random() * 280,
        });
        const c = picks[i % picks.length];
        col[i * 6] = c.r;
        col[i * 6 + 1] = c.g;
        col[i * 6 + 2] = c.b;
        col[i * 6 + 3] = c.r * 0.08;
        col[i * 6 + 4] = c.g * 0.08;
        col[i * 6 + 5] = c.b * 0.08;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      this.speedLineMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.speedLines = new THREE.LineSegments(geo, this.speedLineMat);
      this.speedLines.frustumCulled = false;
      this.camera.add(this.speedLines);
    }

    _framingProfile() {
      const vw = window.innerWidth || this.w;
      const aspect = Math.max(0.55, this.w / Math.max(1, this.h));
      const fovRad = (45 * Math.PI) / 180;
      const tanHalfV = Math.tan(fovRad / 2);
      const tanHalfH = tanHalfV * aspect;

      if (this.isFullscreen()) {
        const fsDist = Math.max(920, Math.round(470 / Math.max(0.36, tanHalfH)), Math.round(255 / Math.max(0.34, tanHalfV)));
        return { dist: fsDist, offsetY: 0 };
      }
      if (vw > 1120) {
        const fitH = Math.round(480 / Math.max(0.42, tanHalfH));
        const fitV = Math.round(265 / Math.max(0.34, tanHalfV));
        return { dist: Math.max(960, fitH, fitV), offsetY: 0 };
      }
      if (vw < 700) {
        const fitH = Math.round(470 / Math.max(0.24, tanHalfH));
        return { dist: Math.min(1420, Math.max(1040, fitH)), offsetY: 10 };
      }
      const fitH = Math.round(480 / Math.max(0.32, tanHalfH));
      const fitV = Math.round(275 / Math.max(0.34, tanHalfV));
      const dist = Math.min(1260, Math.max(960, fitH, fitV));
      return { dist, offsetY: aspect < 1.3 ? -4 : 0 };
    }

    _applyFramingToCam(snap = false) {
      const fp = this._framingProfile();
      this.cam.targetPitch = 0.22;
      this.cam.targetDist = fp.dist;
      if (this.cam.targetFocus) this.cam.targetFocus.set(0, fp.offsetY, 0);
      if (snap && this.cam.focus && this.cam.targetFocus) {
        this.cam.dist = this.cam.targetDist;
        this.cam.pitch = this.cam.targetPitch;
        this.cam.focus.copy(this.cam.targetFocus);
        const cp = Math.cos(this.cam.pitch);
        const sp = Math.sin(this.cam.pitch);
        const cy = Math.cos(this.cam.yaw);
        const sy = Math.sin(this.cam.yaw);
        this._camPos.set(
          this.cam.focus.x + this.cam.dist * cp * sy,
          this.cam.focus.y + this.cam.dist * sp,
          this.cam.focus.z + this.cam.dist * cp * cy,
        );
        this._camLook.copy(this.cam.focus);
      }
    }

    _syncOrbitFromCurrentCam() {
      if (!this._camPos || !this._camLook || !this.cam.focus) return;
      this.cam.focus.copy(this._camLook);
      this.cam.targetFocus.copy(this._camLook);
      const dx = this._camPos.x - this._camLook.x;
      const dy = this._camPos.y - this._camLook.y;
      const dz = this._camPos.z - this._camLook.z;
      const d = Math.max(190, Math.min(1480, Math.hypot(dx, dy, dz)));
      const pitch = Math.max(-1.15, Math.min(1.32, Math.asin(Math.max(-0.98, Math.min(0.98, dy / d)))));
      const yaw = Math.atan2(dx, dz);
      this.cam.yaw = yaw;
      this.cam.targetYaw = yaw;
      this.cam.pitch = pitch;
      this.cam.targetPitch = pitch;
      this.cam.dist = d;
      this.cam.targetDist = d;
    }

    updateData(payload) {
      if (!payload || !this.webglReady) return;
      this.nodes = Array.isArray(payload.nodes) ? payload.nodes : [];
      this.edges = Array.isArray(payload.edges) ? payload.edges : [];
      this.summary = payload.summary || null;

      if (Array.isArray(payload.recentTraceReplays) && payload.recentTraceReplays.length > 0) {
        this.replayQueue = payload.recentTraceReplays.filter((p) => Array.isArray(p?.hops) && p.hops.length > 0);
      }
      if (Array.isArray(payload.recentSpans)) {
        this.recentSpans = payload.recentSpans;
      }

      this._syncStars();
      this._syncEdges();
      this._renderSpanTicker();
      this._renderScrubberTicks();
      this._syncHudMeta();

      // Seed initial edge heat from real recent traces so heat trails are alive immediately on load!
      if (this.replayQueue.length > 0) {
        for (const rep of this.replayQueue.slice(0, 4)) {
          for (const h of rep.hops) {
            const ed = this.edgeMap.get(`${h.from}->${h.to}`);
            if (ed) ed.heat = Math.max(ed.heat, 0.42);
          }
        }
      }

      let launchedFresh = false;
      if (Array.isArray(payload.recentPulses) && payload.recentPulses.length > 0) {
        const newest = payload.recentPulses.find((p) => p.kind !== 'poll') || payload.recentPulses[0];
        if (newest && newest.id && !this.seenPulseIds.has(newest.id)) {
          const ageMs = Date.now() - (newest.tsMs || 0);
          this.seenPulseIds.add(newest.id);
          if (ageMs < 90_000) {
            this.triggerLivePulse(newest, false);
            launchedFresh = true;
          }
        }
      }

      if (!launchedFresh && this.follow.mode === 'idle' && this.starMap.size >= 2) {
        this._launchNextDirectorReplay();
      }

      if (!this.inViewport) {
        this._renderSingleFrame();
      } else {
        this._ensureLoop();
      }
    }

    _syncStars() {
      const THREE = this.THREE;
      const present = new Set(this.nodes.map((n) => n.id));
      for (const [id, st] of this.starMap.entries()) {
        if (!present.has(id)) {
          this.starsGroup.remove(st.group);
          st.group.traverse((obj) => {
            if (obj.material) {
              if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
              else obj.material.dispose?.();
            }
          });
          this.starMap.delete(id);
        }
      }

      const maxRps = Math.max(0.05, ...this.nodes.map((n) => n.reqPerSec || 0));
      const maxCalls = Math.max(1, ...this.nodes.map((n) => n.callsInWindow || 0));

      this.nodes.forEach((n, idx) => {
        const rateNorm = Math.max(
          Math.log1p((n.reqPerSec || 0) * 60) / Math.log1p(maxRps * 60 + 1),
          0.42 * (Math.log1p(n.callsInWindow || 0) / Math.log1p(maxCalls + 1)),
        );
        const targetRadius = 9.5 + Math.max(0, Math.min(1, rateNorm)) * 12.0;
        const hexCol = errorRateColorHex(n.errorRatePct || 0);
        const coreCol = new THREE.Color(hexCol);
        const edgeCol = coreCol.clone().multiplyScalar(0.52);
        const anchor =
          Array.isArray(n.anchor) && n.anchor.length === 3
            ? n.anchor
            : [
                Math.cos((idx / Math.max(1, this.nodes.length)) * Math.PI * 2) * 290,
                ((idx % 3) - 1) * 150,
                Math.sin((idx / Math.max(1, this.nodes.length)) * Math.PI * 2) * 205,
              ];

        let st = this.starMap.get(n.id);
        if (!st) {
          const group = new THREE.Group();
          const uniforms = {
            uTime: { value: idx * 1.7 },
            uCoreColor: { value: coreCol.clone() },
            uEdgeColor: { value: edgeCol.clone() },
            uExcite: { value: 0 },
            uErrorFlash: { value: 0 },
          };
          const starMat = new THREE.ShaderMaterial({
            uniforms,
            vertexShader: SYN_STAR_VERT,
            fragmentShader: SYN_STAR_FRAG,
          });
          const starMesh = new THREE.Mesh(this._sharedStarGeo, starMat);
          starMesh.userData.serviceId = n.id;
          group.add(starMesh);

          const coronaUniforms = {
            uColor: { value: coreCol.clone() },
            uIntensity: { value: 0.88 },
            uPower: { value: 2.0 },
          };
          const coronaMesh = new THREE.Mesh(
            this._sharedCoronaGeo,
            new THREE.ShaderMaterial({
              uniforms: coronaUniforms,
              vertexShader: SYN_CORONA_VERT,
              fragmentShader: SYN_CORONA_FRAG,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
              side: THREE.BackSide,
            }),
          );
          group.add(coronaMesh);

          const outerGlowUniforms = {
            uColor: { value: coreCol.clone() },
            uIntensity: { value: 0.38 },
            uPower: { value: 3.1 },
          };
          const outerGlowMesh = new THREE.Mesh(
            this._sharedOuterGlowGeo,
            new THREE.ShaderMaterial({
              uniforms: outerGlowUniforms,
              vertexShader: SYN_CORONA_VERT,
              fragmentShader: SYN_CORONA_FRAG,
              transparent: true,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
              side: THREE.BackSide,
            }),
          );
          group.add(outerGlowMesh);

          const flareMat = new THREE.SpriteMaterial({
            map: this._starFlareTex,
            color: coreCol.clone(),
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const flareSprite = new THREE.Sprite(flareMat);
          flareSprite.scale.set(5.6, 5.6, 1);
          group.add(flareSprite);

          const ringMat = new THREE.MeshBasicMaterial({
            color: coreCol.clone(),
            transparent: true,
            opacity: 0.38,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          });
          const ringMesh = new THREE.Mesh(this._sharedHaloRingGeo, ringMat);
          ringMesh.rotation.set(0.62 + (idx % 3) * 0.25, 0.22 * idx, 0.35);
          group.add(ringMesh);

          const ringOuterMat = new THREE.MeshBasicMaterial({
            color: coreCol.clone(),
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          });
          const ringOuterMesh = new THREE.Mesh(this._sharedOuterRingGeo, ringOuterMat);
          ringOuterMesh.rotation.set(-0.78, 0.55 + idx * 0.3, -0.45);
          group.add(ringOuterMesh);

          group.position.set(anchor[0], anchor[1], anchor[2]);
          this.starsGroup.add(group);

          // Unique continuous 3D orbital drift parameters per star so the constellation NEVER sits still!
          st = {
            id: n.id,
            node: n,
            group,
            starMesh,
            uniforms,
            coronaUniforms,
            outerGlowUniforms,
            flareSprite,
            flareMat,
            ringMesh,
            ringMat,
            ringOuterMesh,
            ringOuterMat,
            basePos: new THREE.Vector3(anchor[0], anchor[1], anchor[2]),
            pos: new THREE.Vector3(anchor[0], anchor[1], anchor[2]),
            radius: targetRadius,
            targetRadius,
            targetCoreColor: coreCol,
            targetEdgeColor: edgeCol,
            driftSeed: idx * 1.47 + 0.7,
            orbAmpX: 8 + (idx % 4) * 2,
            orbAmpY: 6 + ((idx + 1) % 3) * 2,
            orbAmpZ: 9 + ((idx + 2) % 4) * 2,
            orbFreqX: 0.22 + (idx % 5) * 0.045,
            orbFreqY: 0.31 + ((idx + 2) % 4) * 0.05,
            orbFreqZ: 0.19 + ((idx + 1) % 5) * 0.04,
            spinSpeed: 0.32 + rateNorm * 0.92,
            pulseExcite: 0,
            flareFlash: 0,
            errorFlash: 0,
            hoverMix: 0,
            _labelOverlapAlpha: 1,
            _labelCanvas: null,
            _labelKey: '',
          };
          this.starMap.set(n.id, st);
        } else {
          st.node = n;
          st.targetRadius = targetRadius;
          st.targetCoreColor = coreCol;
          st.targetEdgeColor = edgeCol;
          st.spinSpeed = 0.32 + rateNorm * 0.92;
        }
      });
    }

    _syncEdges() {
      const THREE = this.THREE;
      const present = new Set(this.edges.map((e) => e.id));
      for (const [id, ed] of this.edgeMap.entries()) {
        if (!present.has(id)) {
          this.edgesGroup.remove(ed.group);
          ed.tubeGeo?.dispose();
          ed.glowGeo?.dispose();
          ed.tubeMat?.dispose();
          ed.glowMat?.dispose();
          this.edgeMap.delete(id);
        }
      }

      const maxRps = Math.max(0.05, ...this.edges.map((e) => e.reqPerSec || 0));
      const maxP95 = Math.max(20, ...this.edges.map((e) => e.p95Ms || 0));
      const lite = Boolean(this._gpuProfile?.isSmallScreen);

      this.edges.forEach((e, idx) => {
        const srcStar = this.starMap.get(e.source);
        const dstStar = this.starMap.get(e.target);
        if (!srcStar || !dstStar) return;

        const latNorm = Math.log1p(Math.max(0, e.p95Ms || 0)) / Math.log1p(maxP95 + 1);
        const tubeR = 0.34 + Math.max(0, Math.min(1, latNorm)) * 0.88;
        const rateNorm = Math.log1p((e.reqPerSec || 0) * 60) / Math.log1p(maxRps * 60 + 1);
        const edgeHex = errorRateColorHex(e.errorRatePct || 0);
        const col = new THREE.Color(edgeHex);
        const isSlowBase = (e.p95Ms || 0) >= 400;

        let ed = this.edgeMap.get(e.id);
        if (!ed) {
          const group = new THREE.Group();
          const tubSegs = lite ? 16 : 24;
          const radSegs = lite ? 5 : 6;
          const tubeGeo = createDynamicTubeGeo(THREE, tubSegs, radSegs);
          const tubeMat = new THREE.MeshBasicMaterial({
            color: col.clone(),
            transparent: true,
            opacity: 0.44,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          group.add(new THREE.Mesh(tubeGeo, tubeMat));

          const glowGeo = createDynamicTubeGeo(THREE, tubSegs, radSegs);
          const glowMat = new THREE.MeshBasicMaterial({
            color: col.clone(),
            transparent: true,
            opacity: 0.28,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          group.add(new THREE.Mesh(glowGeo, glowMat));
          this.edgesGroup.add(group);

          const curve = new THREE.QuadraticBezierCurve3(
            srcStar.pos.clone(),
            srcStar.pos.clone().add(dstStar.pos).multiplyScalar(0.5),
            dstStar.pos.clone(),
          );
          const pulseCount = Math.max(4, Math.min(8, Math.round(4 + rateNorm * 4)));
          const ambientPulses = [];
          for (let k = 0; k < pulseCount; k++) {
            ambientPulses.push({ t: (k / pulseCount + Math.random() * 0.15) % 1 });
          }

          ed = {
            id: e.id,
            edge: e,
            srcStar,
            dstStar,
            idx,
            group,
            tubeGeo,
            glowGeo,
            tubeMat,
            glowMat,
            curve,
            baseColor: col,
            tubeR,
            speed: 0.45 + rateNorm * 1.15,
            ambientPulses,
            excite: 0,
            heat: 0.25,
            slowTension: isSlowBase ? 0.55 : 0,
          };
          this.edgeMap.set(e.id, ed);
          this._updateEdgeCurveAndTubes(ed, 1.0);
        } else {
          ed.edge = e;
          ed.srcStar = srcStar;
          ed.dstStar = dstStar;
          ed.baseColor = col;
          ed.tubeR = tubeR;
          ed.speed = 0.28 + rateNorm * 1.02;
          if (isSlowBase) ed.slowTension = Math.max(ed.slowTension, 0.55);
        }
      });
    }

    // Zero-GC in-place curved 3D tube vertex writer so filaments flex fluidly with orbiting stars + slow-span stretch!
    _writeTubePositions(geo, curve, radius) {
      const segs = geo.userData.segs;
      const radSegs = geo.userData.radSegs;
      const attr = geo.attributes.position;
      const arr = attr.array;
      const pt = this._tmpPt;
      const tan = this._tmpTan;
      const norm = this._tmpNorm;
      const binorm = this._tmpBinorm;

      let ptr = 0;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        curve.getPoint(t, pt);
        curve.getTangent(t, tan).normalize();
        if (Math.abs(tan.y) < 0.94) norm.set(0, 1, 0);
        else norm.set(1, 0, 0);
        binorm.crossVectors(tan, norm).normalize();
        norm.crossVectors(binorm, tan).normalize();

        // Subtle organic taper near star endpoints
        const r = radius * (0.82 + 0.36 * Math.sin(t * Math.PI));
        for (let j = 0; j <= radSegs; j++) {
          const ang = (j / radSegs) * Math.PI * 2;
          const ca = Math.cos(ang) * r;
          const sa = Math.sin(ang) * r;
          arr[ptr++] = pt.x + norm.x * ca + binorm.x * sa;
          arr[ptr++] = pt.y + norm.y * ca + binorm.y * sa;
          arr[ptr++] = pt.z + norm.z * ca + binorm.z * sa;
        }
      }
      attr.needsUpdate = true;
    }

    _updateEdgeCurveAndTubes(ed, ribbonScale) {
      const a = ed.srcStar.pos;
      const b = ed.dstStar.pos;
      const span = a.distanceTo(b);
      const mid = this._tmpMid.addVectors(a, b).multiplyScalar(0.5);
      // Slow spans visibly bow and stretch the filament outward with higher tension!
      const stretchBoost = 1 + ed.slowTension * 0.72;
      const arcDir = (ed.idx % 2 === 0 ? 1 : -1) * Math.min(86, span * 0.21) * stretchBoost;
      mid.y += arcDir * 0.74;
      mid.z += ((ed.idx % 3) - 1) * Math.min(76, span * 0.19) * stretchBoost;

      ed.curve.v0.copy(a);
      ed.curve.v1.copy(mid);
      ed.curve.v2.copy(b);

      const coreR = ed.tubeR * ribbonScale * (1 + ed.slowTension * 0.38 + ed.excite * 0.28);
      const haloR = coreR * (1.72 + ed.heat * 0.65);
      this._writeTubePositions(ed.tubeGeo, ed.curve, coreR);
      this._writeTubePositions(ed.glowGeo, ed.curve, haloR);
    }

    /* ========================================================================
       EFFECTS: STAR FLARES, RED ERROR SUPERNOVAS, FIREWORK TOOL FAN-OUTS
       ======================================================================== */

    _spawnShockwave(pos, colorHex, maxScale = 70, duration = 0.76) {
      const slot = this._shockPool.find((s) => !s.active) || this._shockPool[0];
      slot.active = true;
      slot.elapsed = 0;
      slot.duration = duration;
      slot.maxScale = maxScale;
      slot.mesh.position.copy(pos);
      slot.mesh.visible = true;
      slot.mat.color.set(colorHex);
      slot.mat.opacity = 0.95;
    }

    _flareStar(serviceId, intensity = 0.95, isError = false) {
      const st = this.starMap.get(serviceId);
      if (!st) return;
      st.flareFlash = Math.min(1.5, Math.max(st.flareFlash, intensity));
      if (isError) {
        st.errorFlash = 1.35;
        this._triggerErrorSupernova(st.pos);
      }
    }

    _triggerErrorSupernova(pos) {
      this._spawnShockwave(pos, '#FF2A14', 108, 0.95);
      const count = this._gpuProfile?.isSmallScreen ? 20 : 42;
      const colors = [new this.THREE.Color('#FF2A14'), new this.THREE.Color('#FF6B00'), new this.THREE.Color('#FDE047')];
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const spd = 75 + Math.random() * 165;
        const c = colors[i % colors.length];
        this.sparks.push({
          x: pos.x,
          y: pos.y,
          z: pos.z,
          vx: Math.sin(phi) * Math.cos(theta) * spd,
          vy: Math.cos(phi) * spd,
          vz: Math.sin(phi) * Math.sin(theta) * spd,
          age: 0,
          life: 0.72 + Math.random() * 0.55,
          r: c.r,
          g: c.g,
          b: c.b,
          size: 7.2 + Math.random() * 6.5,
        });
      }
      if (this.sparks.length > 220) this.sparks.splice(0, this.sparks.length - 220);
    }

    // Dazzling multi-color firework burst when invoke_agent fans out across multiple execute_tool backends!
    _triggerToolFanoutFireworks(hubServiceId, targetServices = []) {
      const hub = this.starMap.get(hubServiceId);
      if (!hub) return;
      this._flareStar(hubServiceId, 1.45, false);
      this._spawnShockwave(hub.pos, '#E879F9', 96, 0.85);
      this._spawnShockwave(hub.pos, '#5EF2C0', 64, 0.58);

      const palette = [
        new this.THREE.Color('#5EF2C0'),
        new this.THREE.Color('#38BDF8'),
        new this.THREE.Color('#E879F9'),
        new this.THREE.Color('#FBBF24'),
        new this.THREE.Color('#FF8A2B'),
      ];
      const count = this._gpuProfile?.isSmallScreen ? 26 : 56;
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const spd = 70 + Math.random() * 145;
        const c = palette[i % palette.length];
        this.sparks.push({
          x: hub.pos.x,
          y: hub.pos.y,
          z: hub.pos.z,
          vx: Math.sin(phi) * Math.cos(theta) * spd,
          vy: Math.cos(phi) * spd,
          vz: Math.sin(phi) * Math.sin(theta) * spd,
          age: 0,
          life: 0.68 + Math.random() * 0.58,
          r: c.r,
          g: c.g,
          b: c.b,
          size: 6.5 + Math.random() * 6.0,
        });
      }
      if (this.sparks.length > 240) this.sparks.splice(0, this.sparks.length - 240);

      // Simultaneously blast glowing comets outward along EVERY fan-out edge!
      for (const dst of targetServices) {
        const ed = this.edgeMap.get(`${hubServiceId}->${dst}`);
        if (ed) this._spawnCometOnEdge(ed, 120, false, palette[Math.floor(Math.random() * palette.length)].getStyle(), true);
      }
    }

    _spawnCometOnEdge(ed, durationMs = 40, isError = false, overrideColorHex = null, isFanout = false) {
      if (!ed) return;
      const theme = MODE_THEMES[this.visualMode] || MODE_THEMES.synapse;
      const isSlow = durationMs >= 400;
      ed.heat = Math.min(1, ed.heat + (isFanout ? 0.42 : 0.28));
      if (isSlow) ed.slowTension = Math.min(1, Math.max(ed.slowTension, 0.85));
      this._flareStar(ed.edge.source, isFanout ? 1.1 : 0.72, false);

      const hex = isError ? '#FF2A14' : isSlow ? '#FF6B00' : overrideColorHex || theme.pulseHex;
      const speed = isSlow ? 0.58 : isFanout ? 1.45 : 0.92 + Math.random() * 0.55;
      this.comets.push({
        ed,
        t: 0,
        speed,
        colorHex: hex,
        size: isError ? 14 : isFanout ? 13 : isSlow ? 12.5 : 9.8,
        isError,
        isSlow,
      });
      if (this.comets.length > 48) this.comets.shift();
    }

    // Time-compressed real-span comet director: keeps every active edge humming with real sanitized traces!
    _spawnTimeCompressedTraffic() {
      if (this.edgeMap.size === 0) return;
      const pool = this._getFilteredReplayPool();
      if (pool.length > 0) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const hops = pick.hops || [];
        if (hops.length > 0) {
          // If this trace has an execute-tool fan-out, periodically celebrate with fireworks!
          const toolTargets = hops.filter((h) => h.from === 'execute-tool').map((h) => h.to);
          if (toolTargets.length >= 3 && Math.random() < 0.28) {
            this._triggerToolFanoutFireworks('execute-tool', toolTargets.slice(0, 6));
            return;
          }
          const h = hops[Math.floor(Math.random() * hops.length)];
          const ed = this.edgeMap.get(`${h.from}->${h.to}`);
          if (ed) {
            this._spawnCometOnEdge(ed, h.ms || 30, Boolean(h.error));
            return;
          }
        }
      }
      const list = [...this.edgeMap.values()];
      const ed = list[Math.floor(Math.random() * list.length)];
      if (ed) this._spawnCometOnEdge(ed, ed.edge.p95Ms || 35, ed.edge.errorRatePct >= 5);
    }

    /* ========================================================================
       FOLLOW MODE + RIDE-ALONG + 1H SCRUBBER + LIVE HUD WATERFALL & TICKER
       ======================================================================== */

    _getFilteredReplayPool() {
      if (!this.replayQueue.length) return [];
      if (this.scrubMinutes === 0) return this.replayQueue;
      const targetTs = Date.now() + this.scrubMinutes * 60_000;
      const windowHalfMs = 8 * 60_000;
      const nearby = this.replayQueue.filter((r) => Math.abs((r.tsMs || 0) - targetTs) <= windowHalfMs);
      if (nearby.length > 0) return nearby;
      // Pick the closest real sanitized trace in the last hour so scrubbing ALWAYS yields live playback
      return [...this.replayQueue].sort((a, b) => Math.abs((a.tsMs || 0) - targetTs) - Math.abs((b.tsMs || 0) - targetTs)).slice(0, 3);
    }

    _buildCurveBetween(fromId, toId, idx) {
      const THREE = this.THREE;
      const existing = this.edgeMap.get(`${fromId}->${toId}`);
      if (existing) return { ed: existing, curve: existing.curve, edgeId: existing.id, reverse: false };
      const rev = this.edgeMap.get(`${toId}->${fromId}`);
      if (rev) return { ed: rev, curve: rev.curve, edgeId: rev.id, reverse: true };
      const a = this.starMap.get(fromId);
      const b = this.starMap.get(toId);
      if (!a || !b) return null;
      const mid = a.pos.clone().add(b.pos).multiplyScalar(0.5);
      const span = a.pos.distanceTo(b.pos);
      mid.y += (idx % 2 === 0 ? 1 : -1) * Math.min(72, span * 0.2);
      mid.z += ((idx % 3) - 1) * Math.min(58, span * 0.16);
      return {
        ed: null,
        curve: new THREE.QuadraticBezierCurve3(a.pos.clone(), mid, b.pos.clone()),
        edgeId: `${fromId}->${toId}`,
        reverse: false,
      };
    }

    _buildFlightLegs(pulse) {
      const rawHops = Array.isArray(pulse?.hops) ? pulse.hops : [];
      const valid = rawHops.filter((h) => h && this.starMap.has(h.from) && this.starMap.has(h.to) && h.from !== h.to);
      if (!valid.length) return [];

      const rank = (h) => {
        if (h.from === 'graf-showcase' && h.to === 'ask-larry') return 0;
        if (h.from === 'ask-larry' && (h.to === 'execute-tool' || h.to === 'guardrail')) return 1;
        if (h.from === 'execute-tool') return 2;
        if (h.from === 'ask-larry' && (h.to === 'ollama' || h.to === 'anthropic')) return 3;
        return 2;
      };
      const sorted = [...valid].sort((a, b) => rank(a) - rank(b)).slice(0, 7);
      const theme = MODE_THEMES[this.visualMode] || MODE_THEMES.synapse;

      const legs = [];
      for (let i = 0; i < sorted.length; i++) {
        const h = sorted[i];
        const info = this._buildCurveBetween(h.from, h.to, i);
        if (!info) continue;
        const isSlow = (Number(h.ms) || 0) >= 400;
        legs.push({
          from: h.from,
          to: h.to,
          op: h.op || `${h.from} -> ${h.to}`,
          ms: Number(h.ms) || 12,
          error: Boolean(h.error),
          isSlow,
          isReturn: false,
          ed: info.ed,
          curve: info.curve,
          edgeId: info.edgeId,
          reverseCurve: info.reverse,
          durationSec: this.visualMode === 'warp' ? 1.95 : this.visualMode === 'thought' ? 2.85 : 2.35,
          sideSign: i % 2 === 0 ? 1 : -1,
          elevSign: i % 3 === 0 ? 1 : i % 3 === 1 ? -0.55 : 0.45,
          colorHex: h.error ? '#FF2A14' : isSlow ? '#FF6B00' : theme.pulseHex,
        });
      }

      if (legs.length >= 2) {
        const origin = legs[0].from;
        const lastTarget = legs[legs.length - 1].to;
        const midHop = legs.some((l) => l.to === 'ask-larry') && lastTarget !== 'ask-larry' ? 'ask-larry' : null;
        if (midHop && this.starMap.has(midHop)) {
          const r1 = this._buildCurveBetween(lastTarget, midHop, legs.length);
          if (r1) {
            legs.push({
              from: lastTarget,
              to: midHop,
              op: 'return payload',
              ms: Math.max(4, Math.round((pulse.totalMs || 120) * 0.2)),
              error: false,
              isSlow: false,
              isReturn: true,
              ed: r1.ed,
              curve: r1.curve,
              edgeId: r1.edgeId,
              reverseCurve: r1.reverse,
              durationSec: 1.55,
              sideSign: -1,
              elevSign: 0.7,
              colorHex: theme.returnHex,
            });
          }
          if (origin !== midHop) {
            const r2 = this._buildCurveBetween(midHop, origin, legs.length + 1);
            if (r2) {
              legs.push({
                from: midHop,
                to: origin,
                op: 'stream response',
                ms: Math.max(8, Math.round(pulse.totalMs || 150)),
                error: false,
                isSlow: false,
                isReturn: true,
                ed: r2.ed,
                curve: r2.curve,
                edgeId: r2.edgeId,
                reverseCurve: r2.reverse,
                durationSec: 1.65,
                sideSign: 1,
                elevSign: 0.5,
                colorHex: theme.returnHex,
              });
            }
          }
        } else if (lastTarget !== origin) {
          const rBack = this._buildCurveBetween(lastTarget, origin, legs.length);
          if (rBack) {
            legs.push({
              from: lastTarget,
              to: origin,
              op: 'telemetry return',
              ms: Math.max(8, Math.round(pulse.totalMs || 90)),
              error: false,
              isSlow: false,
              isReturn: true,
              ed: rBack.ed,
              curve: rBack.curve,
              edgeId: rBack.edgeId,
              reverseCurve: rBack.reverse,
              durationSec: 1.6,
              sideSign: -1,
              elevSign: 0.6,
              colorHex: theme.returnHex,
            });
          }
        }
      }
      return legs;
    }

    startFollowTrace(pulse, source = 'replay') {
      if (!this.webglReady) return;
      const legs = this._buildFlightLegs(pulse);
      if (!legs.length) return;

      this.follow.mode = 'flying';
      this.follow.source = source;
      this.follow.armedService = null;
      this.follow.traceIdShort = pulse.traceIdShort || 'live';
      this.follow.traceTotalMs = Math.max(1, Number(pulse.totalMs) || legs.reduce((a, l) => a + l.ms, 0));
      this.follow.traceSpans =
        Array.isArray(pulse.spans) && pulse.spans.length > 0
          ? pulse.spans.slice(0, 6)
          : legs.filter((l) => !l.isReturn).slice(0, 6).map((l, idx) => ({
              service: l.from,
              peerService: l.to,
              op: l.op,
              startOffsetMs: idx * Math.max(10, Math.round(this.follow.traceTotalMs / Math.max(1, legs.length))),
              durationMs: l.ms,
              error: l.error,
            }));
      this.follow.legs = legs;
      this.follow.legIdx = 0;
      this.follow.legElapsed = 0;
      this.follow.impactFired = false;
      this.follow.fanoutFired = false;
      this.follow.heroActive = true;
      this.follow.bannerKey = '';

      this._syncRidePill();
      this._syncHudMeta();
      this._ensureLoop();
    }

    armRideAlong(serviceId) {
      if (!serviceId || !this.starMap.has(serviceId)) return;
      this.followEnabled = true;
      this.follow.mode = 'armed';
      this.follow.armedService = serviceId;
      this.follow.source = 'ride-along';
      this.follow.heroActive = false;
      this.follow.legs = [];
      this.selectedId = serviceId;
      this._syncFollowToggleBtn();
      this._syncRidePill();
      this._hideFollowBanner();
      this._syncHudMeta();
      this._ensureLoop();
    }

    cancelRideAlong() {
      this.follow.armedService = null;
      if (this.follow.mode === 'armed') {
        this.follow.mode = 'establishing';
        this.follow.establishElapsed = 0;
      }
      this._syncRidePill();
      this._syncHudMeta();
    }

    _launchNextDirectorReplay() {
      if (this.starMap.size < 2) return;
      if (this.follow.lockedReplay && this.follow.lockedPulse) {
        const legs = this._buildFlightLegs(this.follow.lockedPulse);
        if (legs.length > 0) {
          this.startFollowTrace(this.follow.lockedPulse, 'scrub');
          return;
        }
      }
      const pool = this._getFilteredReplayPool();
      if (pool.length > 0) {
        const pulse = pool[this._replayCursor % pool.length];
        this._replayCursor++;
        const legs = this._buildFlightLegs(pulse);
        if (legs.length > 0) {
          this.startFollowTrace(pulse, this.scrubMinutes < 0 ? 'scrub' : 'replay');
          return;
        }
      }

      const ordered = [];
      const wantPairs = [
        ['graf-showcase', 'ask-larry', 'invoke_agent'],
        ['ask-larry', 'execute-tool', 'execute_tool'],
        ['execute-tool', 'prometheus', 'query prometheus'],
        ['execute-tool', 'loki', 'query loki'],
        ['execute-tool', 'lgms', 'query lgms'],
        ['ask-larry', 'ollama', 'chat gemma4'],
      ];
      for (const [src, dst, op] of wantPairs) {
        const ed = this.edgeMap.get(`${src}->${dst}`);
        if (ed) ordered.push({ from: src, to: dst, op, ms: Math.max(8, Math.round(ed.edge.p95Ms || 24)) });
      }
      if (ordered.length > 0) {
        this.startFollowTrace(
          {
            id: `tour-${Date.now()}`,
            traceIdShort: 'live-map',
            totalMs: ordered.reduce((a, h) => a + h.ms, 0),
            hops: ordered,
          },
          'tour',
        );
      }
    }

    _syncRidePill() {
      const pill = document.getElementById('sg-ride-pill');
      const txt = document.getElementById('sg-ride-text');
      if (!pill || !txt) return;
      if (this.follow.mode === 'armed' && this.follow.armedService) {
        txt.textContent = `RIDE ALONG ARMED · LOCKED ON ${this.follow.armedService.toUpperCase()} · WAITING FOR NEXT LIVE REQUEST`;
        pill.classList.remove('hidden');
      } else {
        pill.classList.add('hidden');
      }
    }

    _hideFollowBanner() {
      const banner = document.getElementById('sg-follow-banner');
      if (banner) banner.classList.add('hidden');
      this.follow.bannerKey = '';
    }

    _renderBannerWaterfall(activeLeg) {
      const wf = document.getElementById('sg-fb-waterfall');
      if (!wf) return;
      const spans = this.follow.traceSpans || [];
      wf.innerHTML = '';
      if (!spans.length) return;
      const total = Math.max(1, this.follow.traceTotalMs || 100);

      for (const sp of spans.slice(0, 5)) {
        const isActive =
          activeLeg &&
          ((sp.service === activeLeg.from && (!sp.peerService || sp.peerService === activeLeg.to)) ||
            sp.peerService === activeLeg.to ||
            sp.op === activeLeg.op);
        const isSlow = sp.durationMs >= 400;
        const row = document.createElement('div');
        row.className = `sg-fb-wf-row${isActive ? ' is-active' : ''}`;
        const lbl = document.createElement('span');
        lbl.className = 'sg-fb-wf-lbl';
        lbl.textContent = sp.peerService ? `${sp.service}->${sp.peerService}` : `${sp.service}:${sp.op}`;
        const trk = document.createElement('div');
        trk.className = 'sg-fb-wf-trk';
        const bar = document.createElement('div');
        bar.className = `sg-fb-wf-bar${sp.error ? ' is-err' : isSlow ? ' is-slow' : ''}`;
        const leftPct = Math.max(0, Math.min(92, (sp.startOffsetMs / total) * 100));
        const widthPct = Math.max(5, Math.min(100 - leftPct, (sp.durationMs / total) * 100));
        bar.style.left = `${leftPct.toFixed(1)}%`;
        bar.style.width = `${widthPct.toFixed(1)}%`;
        trk.appendChild(bar);
        const dur = document.createElement('span');
        dur.className = 'sg-fb-wf-dur';
        dur.textContent = fmtLat(sp.durationMs);
        row.appendChild(lbl);
        row.appendChild(trk);
        row.appendChild(dur);
        wf.appendChild(row);
      }
    }

    _updateFollowBanner(leg, legIdx, totalLegs, phaseText) {
      const banner = document.getElementById('sg-follow-banner');
      if (!banner) return;
      const modeText =
        this.follow.source === 'alert'
          ? `${this._alertChoreo.simulated ? 'ALERT DRILL' : 'LIVE ALERT'} · ${this._alertChoreo.ruleName || 'SLO BREACH'}`
          : this.follow.source === 'ride-along'
            ? 'RIDE ALONG LIVE'
            : this.follow.source === 'live'
              ? 'LIVE TRACE'
              : this.follow.source === 'scrub'
                ? this.follow.lockedReplay
                  ? `LOCKED TRACE · ${this.follow.lockedTraceId || this.follow.traceIdShort} (${this.scrubMinutes}m)`
                  : `1H REPLAY · ${this.scrubMinutes}m`
                : this.follow.source === 'replay'
                  ? `DIRECTOR REPLAY · ${this.follow.traceIdShort}`
                  : 'LIVE GRAPH TOUR';
      const hopText = `HOP ${legIdx + 1} / ${totalLegs}`;
      const routeText = `${leg.from} -> ${leg.to}`;
      const spanText = `${leg.op} · ${fmtLat(leg.ms)}`;
      const key = `${modeText}|${hopText}|${phaseText}|${routeText}|${spanText}`;
      if (this.follow.bannerKey === key) return;
      this.follow.bannerKey = key;

      banner.classList.remove('hidden');
      banner.classList.toggle('is-live', this.follow.source === 'live');
      banner.classList.toggle('is-ride', this.follow.source === 'ride-along');
      banner.classList.toggle('is-alert', this.follow.source === 'alert');
      banner.classList.toggle('is-locked', Boolean(this.follow.lockedReplay && this.follow.source === 'scrub'));
      const mEl = document.getElementById('sg-fb-mode');
      const hEl = document.getElementById('sg-fb-hop');
      const pEl = document.getElementById('sg-fb-phase');
      const rEl = document.getElementById('sg-fb-route');
      const sEl = document.getElementById('sg-fb-span');
      if (mEl) mEl.textContent = modeText;
      if (hEl) hEl.textContent = hopText;
      if (pEl) pEl.textContent = phaseText;
      if (rEl) rEl.textContent = routeText;
      if (sEl) sEl.textContent = spanText;
      this._renderBannerWaterfall(leg);
    }

    _syncTickerActiveState() {
      const box = document.getElementById('sg-span-ticker');
      if (!box) return;
      const lockedId = this.follow.lockedReplay ? this.follow.lockedTraceId : null;
      box.querySelectorAll('.sg-ticker-chip').forEach((chip) => {
        const active = Boolean(lockedId && chip.dataset.traceId === lockedId);
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
    }

    jumpToTraceSpan(sp) {
      if (!sp) return;
      const matchTrace = this.replayQueue.find((r) => r.traceIdShort && r.traceIdShort === sp.traceIdShort);
      let pulse = matchTrace;
      if (!pulse) {
        const fromId = this.starMap.has(sp.service) ? sp.service : 'graf-showcase';
        let toId = sp.peerService && this.starMap.has(sp.peerService) ? sp.peerService : null;
        if (!toId || toId === fromId) {
          const fallbackEdge = [...this.edgeMap.values()].find(
            (e) => e.srcStar?.id === fromId || e.dstStar?.id === fromId,
          );
          if (fallbackEdge) {
            toId = fallbackEdge.srcStar?.id === fromId ? fallbackEdge.dstStar?.id : fallbackEdge.srcStar?.id;
          } else {
            toId = [...this.starMap.keys()].find((k) => k !== fromId) || fromId;
          }
        }
        pulse = {
          id: `span-${sp.traceIdShort || Date.now()}`,
          traceIdShort: sp.traceIdShort || 'span',
          tsMs: sp.tsMs || Date.now() - 60_000,
          totalMs: Math.max(1, Number(sp.durationMs) || 20),
          error: sp.status === 'error',
          hops: [
            {
              from: fromId,
              to: toId,
              op: sp.operation || 'span',
              ms: Math.max(1, Number(sp.durationMs) || 20),
              error: sp.status === 'error',
            },
          ],
        };
      }

      const rawTs = pulse.tsMs || sp.tsMs || (sp.startedAt ? Date.parse(sp.startedAt) : 0);
      const ageMin =
        rawTs && Number.isFinite(rawTs)
          ? Math.max(-60, Math.min(-1, -Math.max(1, Math.round((Date.now() - rawTs) / 60_000))))
          : -5;

      this.scrubMinutes = ageMin;
      this.follow.lockedReplay = true;
      this.follow.lockedPulse = pulse;
      this.follow.lockedTraceId = pulse.traceIdShort || sp.traceIdShort || 'trace';
      this.setFollowEnabled(true);
      this.startFollowTrace(pulse, 'scrub');
      this._updateScrubberUi();
      this._syncTickerActiveState();
      this._syncHudMeta();
    }

    unlockReplayToLive() {
      this.follow.lockedReplay = false;
      this.follow.lockedPulse = null;
      this.follow.lockedTraceId = null;
      this.scrubMinutes = 0;
      this._updateScrubberUi();
      this._syncTickerActiveState();
      this._launchNextDirectorReplay();
      this._syncHudMeta();
    }

    _renderSpanTicker() {
      const box = document.getElementById('sg-span-ticker');
      if (!box) return;
      const items = this.recentSpans || [];
      box.innerHTML = '';
      if (!items.length) {
        const empty = document.createElement('span');
        empty.className = 'mono-dim';
        empty.textContent = 'Streaming Tempo spans...';
        box.appendChild(empty);
        return;
      }
      for (const sp of items.slice(0, 16)) {
        const isErr = sp.status === 'error';
        const isSlow = sp.durationMs >= 400;
        const isActive = Boolean(this.follow.lockedReplay && this.follow.lockedTraceId === sp.traceIdShort);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.traceId = sp.traceIdShort || '';
        btn.setAttribute('aria-pressed', String(isActive));
        btn.title = 'Click to jump the 1h scrubber and lock Follow on this trace';
        btn.className = `sg-ticker-chip${isErr ? ' is-err' : isSlow ? ' is-slow' : ''}${isActive ? ' is-active' : ''}`;
        const route = sp.peerService ? `${sp.service}->${sp.peerService}` : sp.service;
        const label = document.createElement('span');
        label.textContent = `${route} · ${sp.operation}`;
        const dur = document.createElement('span');
        dur.className = 'sg-ticker-dur';
        dur.textContent = fmtLat(sp.durationMs);
        btn.appendChild(label);
        btn.appendChild(dur);
        btn.addEventListener('click', () => {
          if (this.follow.lockedReplay && this.follow.lockedTraceId === sp.traceIdShort) {
            this.unlockReplayToLive();
          } else {
            this.jumpToTraceSpan(sp);
          }
        });
        box.appendChild(btn);
      }
    }

    _renderScrubberTicks() {
      const ticksBox = document.getElementById('sg-scrub-ticks');
      if (!ticksBox) return;
      ticksBox.innerHTML = '';
      const now = Date.now();
      const hourMs = 3600_000;
      for (const r of this.replayQueue) {
        const ageMs = now - (r.tsMs || now);
        if (ageMs < 0 || ageMs > hourMs) continue;
        const pct = Math.max(1, Math.min(99, 100 - (ageMs / hourMs) * 100));
        const tick = document.createElement('span');
        const isAsk = (r.pathNodes || []).includes('ask-larry');
        tick.className = `sg-scrub-tick${r.error ? ' is-err' : isAsk ? ' is-ask' : ''}`;
        tick.style.left = `${pct.toFixed(1)}%`;
        ticksBox.appendChild(tick);
      }
    }

    _updateScrubberUi() {
      const badge = document.getElementById('sg-scrub-badge');
      const liveBtn = document.getElementById('sg-scrub-live-btn');
      const slider = document.getElementById('sg-time-scrubber');
      if (slider) slider.value = String(this.scrubMinutes);
      if (badge) {
        if (this.follow.lockedReplay && this.follow.lockedTraceId) {
          badge.textContent = `LOCKED · ${this.follow.lockedTraceId} · ${this.scrubMinutes}m`;
          badge.classList.add('is-replay');
        } else if (this.scrubMinutes === 0) {
          badge.textContent = 'LIVE · REAL-TIME';
          badge.classList.remove('is-replay');
        } else {
          const ts = Date.now() + this.scrubMinutes * 60_000;
          badge.textContent = `REPLAY · ${this.scrubMinutes}m · ${fmtClockShort(ts)}`;
          badge.classList.add('is-replay');
        }
      }
      if (liveBtn) {
        const isLive = this.scrubMinutes === 0 && !this.follow.lockedReplay;
        liveBtn.classList.toggle('active', isLive);
        liveBtn.textContent = this.follow.lockedReplay ? 'Unlock Live' : 'Live Now';
      }
    }

    triggerLivePulse(pulse, forceFollow = false) {
      if (!pulse) return;
      if (pulse.id) this.seenPulseIds.add(pulse.id);
      const hops = Array.isArray(pulse.hops) ? pulse.hops : [];
      if (hops.length === 0) return;

      const stageOf = (h) => {
        if (h.from === 'graf-showcase' && h.to === 'ask-larry') return 0;
        if (h.from === 'ask-larry' && (h.to === 'execute-tool' || h.to === 'guardrail')) return 1;
        if (h.from === 'execute-tool') return 2;
        if (h.from === 'ask-larry' && (h.to === 'ollama' || h.to === 'anthropic')) return 3;
        return 2;
      };

      const now = performance.now();
      const waveHops = hops.map((h) => ({
        from: h.from,
        to: h.to,
        op: h.op || '',
        ms: h.ms || 1,
        error: Boolean(h.error),
        stage: stageOf(h),
      }));

      this.activeWaves.push({
        id: pulse.id || `w-${now}`,
        traceIdShort: pulse.traceIdShort || 'live',
        startedAt: now,
        durationMs: 4600,
        hops: waveHops,
        model: pulse.model || '',
        blocked: Boolean(pulse.blocked),
      });
      if (this.activeWaves.length > 5) this.activeWaves.shift();

      // Heat up traversed edges & celebrate tool fan-out fireworks immediately!
      const toolTargets = [];
      for (const h of hops) {
        const ed = this.edgeMap.get(`${h.from}->${h.to}`);
        if (ed) {
          ed.heat = Math.min(1, ed.heat + 0.52);
          if ((h.ms || 0) >= 400) ed.slowTension = Math.min(1, Math.max(ed.slowTension, 0.9));
        }
        if (h.from === 'execute-tool') toolTargets.push(h.to);
        if (h.error) this._flareStar(h.to, 1.35, true);
      }
      if (toolTargets.length >= 2) {
        this._triggerToolFanoutFireworks('execute-tool', toolTargets);
      }

      const isPoll = pulse.kind === 'poll';
      const touched = new Set(Array.isArray(pulse.pathNodes) ? pulse.pathNodes : []);
      for (const h of hops) {
        touched.add(h.from);
        touched.add(h.to);
      }

      // Check armed Ride-Along match FIRST (matches Ask Larry OR live poll traces!)
      if (this.follow.mode === 'armed' && this.follow.armedService && touched.has(this.follow.armedService)) {
        const armed = this.follow.armedService;
        const focusedHops = isPoll
          ? [
              ...hops.filter((h) => h.to === armed || h.from === armed),
              ...hops.filter((h) => h.to !== armed && h.from !== armed).slice(0, 3),
            ]
          : hops;
        this._liveBannerText = `RIDE ALONG LOCKED · ${armed.toUpperCase()} (${pulse.traceIdShort || 'live'})`;
        this._lastLiveBannerMs = now;
        this.scrubMinutes = 0;
        this._updateScrubberUi();
        this.startFollowTrace({ ...pulse, hops: focusedHops }, 'ride-along');
        return;
      }

      if (!isPoll && (forceFollow || (this.followEnabled && !this.dragging && this.follow.mode !== 'armed' && !this.follow.lockedReplay))) {
        this.follow.lockedReplay = false;
        this.follow.lockedPulse = null;
        this.follow.lockedTraceId = null;
        this.scrubMinutes = 0;
        this._updateScrubberUi();
        this._syncTickerActiveState();
        this.startFollowTrace(pulse, 'live');
      }

      if (!isPoll) {
        const targets = [...new Set(waveHops.filter((h) => h.stage >= 2).map((h) => h.to))];
        this._liveBannerText = pulse.blocked
          ? 'LIVE TRACE · ePHI Firewall -> Tier 0 Local ($0 Egress)'
          : `LIVE TRACE · 3-Tier Router -> ${targets.slice(0, 4).join(' -> ') || 'vllm-h200'}`;
        this._lastLiveBannerMs = now;
        this._syncHudMeta();
      }
      this._ensureLoop();
    }

    _ensureDataStar() {
      if (this._dataStar) return this._dataStar;
      const THREE = this.THREE;
      const group = new THREE.Group();
      group.visible = false;

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const core = new THREE.Mesh(new THREE.SphereGeometry(14, 18, 18), coreMat);
      group.add(core);

      const coronaMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const corona = new THREE.Mesh(new THREE.SphereGeometry(27, 18, 18), coronaMat);
      group.add(corona);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x5ef2c0,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(34, 2.2, 12, 48), ringMat);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(34, 1.8, 12, 48), ringMat);
      ring2.rotation.x = Math.PI * 0.5;
      group.add(ring1);
      group.add(ring2);
      this.pulsesGroup.add(group);

      const trail = [];
      for (let i = 0; i < 6; i++) {
        const tMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.72 - i * 0.1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const tMesh = new THREE.Mesh(new THREE.SphereGeometry(Math.max(3.5, 11 - i * 1.3), 12, 12), tMat);
        tMesh.visible = false;
        this.pulsesGroup.add(tMesh);
        trail.push({ mesh: tMesh, mat: tMat });
      }

      this._dataStar = {
        group, core, corona, coronaMat, ring1, ring2, ringMat, trail,
        active: false, fromId: null, toId: null, u: 0, dur: 1.1, arrived: false,
        curve: null, p0: new THREE.Vector3(), p1: new THREE.Vector3(), mid: new THREE.Vector3(),
      };
      return this._dataStar;
    }

    flyDataStar(fromId, toId, colorHex = '#38bdf8', label = '') {
      const ds = this._ensureDataStar();
      const sFrom = this.starMap.get(fromId);
      const sTo = this.starMap.get(toId);
      if (!sFrom || !sTo) return;
      const col = new this.THREE.Color(colorHex || '#38bdf8');
      ds.coronaMat.color.copy(col);
      ds.ringMat.color.copy(col);
      ds.trail.forEach((tr) => tr.mat.color.copy(col));

      const ed = this.edgeMap.get(`${fromId}->${toId}`) || this.edgeMap.get(`${toId}->${fromId}`);
      ds.curve = (ed && ed.curve && ed.source === fromId) ? ed.curve : null;
      ds.p0.copy(sFrom.pos);
      ds.p1.copy(sTo.pos);
      ds.mid.copy(sFrom.pos).add(sTo.pos).multiplyScalar(0.5);
      ds.mid.y += 65;

      ds.fromId = fromId;
      ds.toId = toId;
      ds.u = 0;
      ds.dur = 1.05;
      ds.arrived = false;
      ds.active = true;
      ds.group.visible = true;
      ds.group.position.copy(ds.p0);
      this._flareStar(fromId, 1.35, false);

      if (label) {
        this._liveBannerText = `DATA STAR · ${label}`;
        this._lastLiveBannerMs = performance.now();
        this._syncHudMeta();
      }
      this._ensureLoop();
    }

    clearDataStar() {
      if (!this._dataStar) return;
      this._dataStar.active = false;
      this._dataStar.group.visible = false;
      this._dataStar.trail.forEach((tr) => { tr.mesh.visible = false; });
    }

    _sampleDataStar(ds, u, out) {
      if (ds.curve) {
        ds.curve.getPoint(Math.max(0, Math.min(1, u)), out);
      } else {
        const m = 1 - u;
        out.set(
          m * m * ds.p0.x + 2 * m * u * ds.mid.x + u * u * ds.p1.x,
          m * m * ds.p0.y + 2 * m * u * ds.mid.y + u * u * ds.p1.y,
          m * m * ds.p0.z + 2 * m * u * ds.mid.z + u * u * ds.p1.z,
        );
      }
      return out;
    }

    _stepDataStar(dt, sec) {
      const ds = this._dataStar;
      if (!ds || !ds.active) return;
      ds.ring1.rotation.z += dt * 3.8;
      ds.ring1.rotation.x += dt * 1.4;
      ds.ring2.rotation.y -= dt * 3.2;

      if (ds.u < 1) {
        ds.u = Math.min(1, ds.u + dt / ds.dur);
        const ease = ds.u < 0.5 ? 2 * ds.u * ds.u : 1 - Math.pow(-2 * ds.u + 2, 2) / 2;
        this._sampleDataStar(ds, ease, ds.group.position);
        const pulse = 1 + 0.16 * Math.sin(sec * 16);
        ds.group.scale.setScalar(pulse);
        for (let i = 0; i < ds.trail.length; i++) {
          const tu = Math.max(0, ease - (i + 1) * 0.055);
          ds.trail[i].mesh.visible = ease > 0.04;
          this._sampleDataStar(ds, tu, ds.trail[i].mesh.position);
        }
        if (ds.u >= 1 && !ds.arrived) {
          ds.arrived = true;
          this._flareStar(ds.toId, 1.9, false);
        }
      } else {
        // Orbit tightly around the destination service globe while Fred talks about it!
        const dest = this.starMap.get(ds.toId);
        if (dest) {
          const r = (dest.radius || 28) + 26;
          const a = sec * 3.2;
          ds.group.position.set(
            dest.pos.x + Math.cos(a) * r,
            dest.pos.y + Math.sin(a * 1.5) * 14,
            dest.pos.z + Math.sin(a) * r,
          );
          ds.group.scale.setScalar(0.85 + 0.15 * Math.sin(sec * 10));
          for (let i = 0; i < ds.trail.length; i++) {
            const ta = a - (i + 1) * 0.24;
            ds.trail[i].mesh.visible = true;
            ds.trail[i].mesh.position.set(
              dest.pos.x + Math.cos(ta) * r,
              dest.pos.y + Math.sin(ta * 1.5) * 14,
              dest.pos.z + Math.sin(ta) * r,
            );
          }
        }
      }
    }

    triggerLiveRequestInFlight(engine, forceFollow = false) {
      const llm = engine === 'frontier' ? 'anthropic' : 'ollama';
      this.startAskFlightHud(engine);
      if (this.starMap.has('ask-larry') && !forceFollow && !this.follow.lockedReplay) {
        this.armRideAlong('ask-larry');
      }
      this.triggerLivePulse(
        {
          id: `inflight-${Date.now()}`,
          traceIdShort: 'live',
          kind: 'ask-larry',
          model: llm,
          blocked: false,
          totalMs: 620,
          hops: [
            { from: 'graf-showcase', to: 'ask-larry', op: 'invoke_agent', ms: 40 },
            { from: 'ask-larry', to: 'execute-tool', op: 'execute_tool', ms: 25 },
            { from: 'execute-tool', to: 'prometheus', op: 'query prometheus', ms: 18 },
            { from: 'execute-tool', to: 'loki', op: 'query loki', ms: 20 },
            { from: 'execute-tool', to: 'lgms', op: 'query lgms', ms: 16 },
            { from: 'ask-larry', to: llm, op: `chat ${llm}`, ms: 420 },
          ],
        },
        forceFollow,
      );
    }

    startAskFlightHud(engine = 'local') {
      const hud = document.getElementById('sg-flight-hud');
      const status = document.getElementById('sg-fh-status');
      const engEl = document.getElementById('sg-fh-engine');
      const list = document.getElementById('sg-fh-hops');
      const replayBtn = document.getElementById('sg-fh-replay');
      if (!hud || !list) return;
      if (this._flightHud.hideTimer) {
        clearTimeout(this._flightHud.hideTimer);
        this._flightHud.hideTimer = 0;
      }
      this._flightHud.active = true;
      hud.classList.remove('hidden', 'is-done');
      hud.classList.add('is-live');
      if (status) status.textContent = 'LIVE TOOL FLIGHT · RIDE-ALONG ARMED';
      if (engEl) engEl.textContent = engine === 'frontier' ? 'CLAUDE FRONTIER' : 'HEX 8060S · $0';
      if (replayBtn) replayBtn.classList.add('hidden');
      list.innerHTML = '';
      const llm = engine === 'frontier' ? 'anthropic' : 'ollama';
      const steps = [
        { route: 'graf-showcase -> ask-larry', op: 'invoke_agent', state: 'active' },
        { route: 'ask-larry -> execute-tool', op: 'dispatch live tools', state: 'pending' },
        { route: 'execute-tool -> prom · loki · lgms', op: 'sanitized queries', state: 'pending' },
        { route: `ask-larry -> ${llm}`, op: 'synthesize answer', state: 'pending' },
      ];
      for (const st of steps) {
        const li = document.createElement('div');
        li.className = `sg-fh-row is-${st.state}`;
        const dot = document.createElement('span');
        dot.className = 'sg-fh-dot';
        const txt = document.createElement('span');
        txt.className = 'sg-fh-route';
        txt.textContent = `${st.route} · ${st.op}`;
        const ms = document.createElement('span');
        ms.className = 'sg-fh-ms';
        ms.textContent = st.state === 'active' ? 'LIVE' : '...';
        li.appendChild(dot);
        li.appendChild(txt);
        li.appendChild(ms);
        list.appendChild(li);
      }
    }

    completeAskFlightHud(data) {
      const hud = document.getElementById('sg-flight-hud');
      const status = document.getElementById('sg-fh-status');
      const engEl = document.getElementById('sg-fh-engine');
      const list = document.getElementById('sg-fh-hops');
      const replayBtn = document.getElementById('sg-fh-replay');
      if (!hud || !list || !data) return;
      if (this._flightHud.hideTimer) {
        clearTimeout(this._flightHud.hideTimer);
        this._flightHud.hideTimer = 0;
      }
      this._flightHud.active = true;
      const hops = Array.isArray(data.servicePath) ? data.servicePath : [];
      const pulse = {
        id: `ask-${data.traceIdShort || Date.now()}`,
        traceIdShort: data.traceIdShort || 'live',
        kind: 'ask-larry',
        engine: data.engineUsed || 'local',
        model: data.model || '',
        totalMs: data.elapsedMs || 1000,
        blocked: Boolean(data.blocked),
        error: false,
        hops,
      };
      this._flightHud.lastPulse = pulse;

      hud.classList.remove('hidden', 'is-live');
      hud.classList.add('is-done');
      if (status) {
        status.textContent = data.blocked
          ? `GUARDRAIL BLOCKED · ${fmtLat(data.elapsedMs || 1)}`
          : `TRACE ${data.traceIdShort || 'LIVE'} · ${fmtLat(data.elapsedMs || 0)}`;
      }
      if (engEl) engEl.textContent = `${data.engineUsed === 'frontier' ? 'CLAUDE' : 'HEX'} · ${hops.length} HOPS`;
      if (replayBtn) replayBtn.classList.toggle('hidden', hops.length === 0);

      list.innerHTML = '';
      for (const h of hops.slice(0, 6)) {
        const li = document.createElement('div');
        li.className = `sg-fh-row is-done${h.error ? ' is-err' : ''}`;
        const dot = document.createElement('span');
        dot.className = 'sg-fh-dot';
        const txt = document.createElement('span');
        txt.className = 'sg-fh-route';
        txt.textContent = `${h.from} -> ${h.to} · ${h.op || 'span'}`;
        const ms = document.createElement('span');
        ms.className = 'sg-fh-ms';
        ms.textContent = fmtLat(h.ms || 1);
        li.appendChild(dot);
        li.appendChild(txt);
        li.appendChild(ms);
        list.appendChild(li);
      }

      this._flightHud.hideTimer = setTimeout(() => this.dismissAskFlightHud(), 16_000);
    }

    dismissAskFlightHud() {
      const hud = document.getElementById('sg-flight-hud');
      if (hud) hud.classList.add('hidden');
      this._flightHud.active = false;
      if (this._flightHud.hideTimer) {
        clearTimeout(this._flightHud.hideTimer);
        this._flightHud.hideTimer = 0;
      }
    }

    highlightServices(serviceIds, sourceLabel = '') {
      this._linkedHighlightIds.clear();
      const valid = [];
      for (const id of serviceIds || []) {
        if (this.starMap.has(id)) {
          this._linkedHighlightIds.add(id);
          valid.push(id);
          this._flareStar(id, 1.15, false);
        }
      }
      if (!valid.length) return;
      this._linkedHighlightUntil = performance.now() + 4500;
      const primary = this.starMap.get(valid[0]);
      if (primary) {
        this._spawnShockwave(primary.pos, '#38BDF8', 84, 0.9);
      }
      if (sourceLabel) {
        this._liveBannerText = `LINKED FROM ${sourceLabel.toUpperCase()} · ${valid.slice(0, 3).join(', ')}`;
        this._lastLiveBannerMs = performance.now();
        this._syncHudMeta();
      }
      this._ensureLoop();
    }

    setAlertChoreography(opts) {
      if (!opts || !opts.active) {
        this._alertChoreo.active = false;
        this._alertChoreo.ruleName = '';
        if (this.follow.source === 'alert') {
          this._launchNextDirectorReplay();
        }
        this._syncHudMeta();
        return;
      }
      const now = performance.now();
      const durMs = Math.max(4000, Number(opts.durationMs) || 9500);
      let fromSvc = opts.fromService || 'execute-tool';
      let toSvc = opts.toService || 'prometheus';
      if (!this.edgeMap.has(`${fromSvc}->${toSvc}`)) {
        const firstEdge = [...this.edgeMap.values()].find((e) => e.srcStar?.id && e.dstStar?.id);
        if (firstEdge) {
          fromSvc = firstEdge.srcStar.id;
          toSvc = firstEdge.dstStar.id;
        }
      }
      this._alertChoreo = {
        active: true,
        simulated: Boolean(opts.simulated),
        ruleName: opts.ruleName || 'SLO Alert Rule',
        fromService: fromSvc,
        toService: toSvc,
        until: now + durMs,
        lastCometMs: now,
      };
      if (this.starMap.has(toSvc)) {
        this._flareStar(toSvc, 1.55, true);
      }
      const edge = this.edgeMap.get(`${fromSvc}->${toSvc}`);
      if (edge) {
        edge.heat = 1;
        edge.slowTension = 1;
        this._spawnCometOnEdge(edge, 1450, true);
      }
      if (this.starMap.has(fromSvc) && this.starMap.has(toSvc)) {
        const alertPulse = {
          id: `alert-${now}`,
          traceIdShort: opts.simulated ? 'drill' : 'alert',
          totalMs: 1450,
          error: true,
          hops: [
            { from: fromSvc, to: toSvc, op: opts.ruleName || 'SLO fault threshold', ms: 1450, error: true },
            { from: toSvc, to: fromSvc, op: 'alertmanager dispatch', ms: 180, error: true },
          ],
        };
        this.followEnabled = true;
        this._syncFollowToggleBtn();
        this.startFollowTrace(alertPulse, 'alert');
      }
      this._liveBannerText = `${opts.simulated ? 'ALERT DRILL' : 'LIVE ALERT'} · ${fromSvc} -> ${toSvc}`;
      this._lastLiveBannerMs = now;
      this._syncHudMeta();
      this._ensureLoop();
    }

    setPresence(snap) {
      if (!snap) return;
      this._presence = {
        viewers: Math.max(1, Number(snap.viewers) || 1),
        asksLast5m: Math.max(0, Number(snap.asksLast5m) || 0),
      };
    }

    _syncHudMeta() {
      const statusEl = document.getElementById('sg-hud-status');
      const statsEl = document.getElementById('sg-hud-stats');
      const now = performance.now();
      const showLiveBanner = this._liveBannerText && now - this._lastLiveBannerMs < 5200;
      const theme = MODE_THEMES[this.visualMode] || MODE_THEMES.synapse;
      if (statusEl) {
        if (showLiveBanner) {
          statusEl.textContent = this._liveBannerText;
          statusEl.classList.add('sg-live-flash');
        } else if (this.follow.mode === 'armed') {
          statusEl.textContent = `RIDE ALONG ARMED · ${String(this.follow.armedService || '').toUpperCase()}`;
          statusEl.classList.add('sg-live-flash');
        } else if (this.paused) {
          statusEl.textContent = `${this.visualMode.toUpperCase()} · PAUSED`;
          statusEl.classList.remove('sg-live-flash');
        } else {
          statusEl.textContent = theme.label;
          statusEl.classList.toggle('sg-live-flash', this.follow.source === 'live' || this.follow.source === 'ride-along');
        }
      }
      if (statsEl && this.summary) {
        const s = this.summary;
        statsEl.textContent = `${s.serviceCount} STARS · ${s.edgeCount} AXONS · ${s.avgErrorPct.toFixed(1)}% ERR · P95 ${fmtLat(s.maxP95Ms)}`;
      }
    }

    isFullscreen() {
      const stage = document.getElementById('sg-stage');
      return Boolean(
        stage &&
          (document.fullscreenElement === stage ||
            document.webkitFullscreenElement === stage ||
            stage.classList.contains('is-fullscreen')),
      );
    }

    enterFullscreen() {
      const stage = document.getElementById('sg-stage');
      if (!stage) return;
      stage.classList.add('is-fullscreen');
      document.body.classList.add('topo-is-fullscreen');
      if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
      else if (stage.webkitRequestFullscreen) {
        try {
          stage.webkitRequestFullscreen();
        } catch {}
      }
      this._syncFsButton();
      setTimeout(() => this._resize(), 60);
    }

    exitFullscreen() {
      const stage = document.getElementById('sg-stage');
      if (stage) stage.classList.remove('is-fullscreen');
      document.body.classList.remove('topo-is-fullscreen');
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        try {
          document.webkitExitFullscreen();
        } catch {}
      }
      this._syncFsButton();
      setTimeout(() => this._resize(), 60);
    }

    _syncFsButton() {
      const fs = this.isFullscreen();
      const btn = document.getElementById('sg-fullscreen-btn');
      if (btn) {
        btn.classList.toggle('active', fs);
        btn.setAttribute('aria-pressed', String(fs));
        btn.textContent = fs ? 'Exit Fullscreen' : 'Fullscreen';
      }
    }

    setVisualMode(mode) {
      if (!MODE_THEMES[mode]) return;
      this.visualMode = mode;
      document.querySelectorAll('#sg-cam-presets button[data-sg-mode]').forEach((b) => {
        const active = b.dataset.sgMode === mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (mode === 'flight') {
        this.setFollowEnabled(true);
      }
      if (this.follow.mode === 'idle') {
        this._launchNextDirectorReplay();
      }
      this._syncHudMeta();
      this._ensureLoop();
    }

    setFollowEnabled(enabled) {
      const prev = this.followEnabled;
      this.followEnabled = Boolean(enabled);
      this.preset = this.followEnabled ? 'follow' : 'orbit';
      this.cam.autoOrbit = !this.followEnabled && !this.paused;
      this._syncFollowToggleBtn();
      if (this.followEnabled) {
        if (this.follow.mode === 'idle' || this.follow.mode === 'establishing') {
          this._launchNextDirectorReplay();
        }
      } else if (prev) {
        this._syncOrbitFromCurrentCam();
        this._applyFramingToCam(false);
      }
      this._syncHudMeta();
      this._ensureLoop();
    }

    setPreset(preset) {
      if (MODE_THEMES[preset]) {
        this.setVisualMode(preset);
      } else if (preset === 'follow') {
        this.setFollowEnabled(true);
      } else {
        this.setFollowEnabled(false);
      }
    }

    _syncFollowToggleBtn() {
      const btn = document.getElementById('sg-follow-toggle');
      if (!btn) return;
      btn.classList.toggle('active', this.followEnabled);
      btn.setAttribute('aria-pressed', String(this.followEnabled));
      btn.textContent = this.followEnabled ? 'Follow: ON' : 'Follow: OFF';
    }

    _initControls() {
      const modeBar = document.getElementById('sg-cam-presets');
      if (modeBar) {
        modeBar.addEventListener('click', (ev) => {
          const btn = ev.target.closest('button[data-sg-mode]');
          if (!btn) return;
          this.setVisualMode(btn.dataset.sgMode);
        });
      }
      const followBtn = document.getElementById('sg-follow-toggle');
      if (followBtn) {
        followBtn.addEventListener('click', () => {
          this.setFollowEnabled(!this.followEnabled);
        });
      }
      const pauseBtn = document.getElementById('sg-pause-btn');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          this.paused = !this.paused;
          this.cam.autoOrbit = !this.paused && !this.followEnabled;
          pauseBtn.classList.toggle('active', this.paused);
          pauseBtn.setAttribute('aria-pressed', String(this.paused));
          pauseBtn.textContent = this.paused ? 'Resume' : 'Pause Motion';
          this._syncHudMeta();
          this._ensureLoop();
        });
      }
      const resetBtn = document.getElementById('sg-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.cancelRideAlong();
          this.unlockReplayToLive();
          this.setFollowEnabled(true);
        });
      }
      const rideCancel = document.getElementById('sg-ride-cancel');
      if (rideCancel) rideCancel.addEventListener('click', () => this.cancelRideAlong());

      const fhClose = document.getElementById('sg-fh-close');
      if (fhClose) fhClose.addEventListener('click', () => this.dismissAskFlightHud());
      const fhReplay = document.getElementById('sg-fh-replay');
      if (fhReplay) {
        fhReplay.addEventListener('click', () => {
          if (this._flightHud.lastPulse) {
            this.setFollowEnabled(true);
            this.startFollowTrace(this._flightHud.lastPulse, 'live');
          }
        });
      }

      const scrubber = document.getElementById('sg-time-scrubber');
      if (scrubber) {
        scrubber.addEventListener('input', () => {
          this.scrubMinutes = Math.min(0, Math.max(-60, Number(scrubber.value) || 0));
          if (this.scrubMinutes === 0) {
            this.follow.lockedReplay = false;
            this.follow.lockedPulse = null;
            this.follow.lockedTraceId = null;
            this._syncTickerActiveState();
          } else {
            this.follow.lockedReplay = false;
            this.follow.lockedPulse = null;
            this.follow.lockedTraceId = null;
            this._syncTickerActiveState();
          }
          this._updateScrubberUi();
          this._launchNextDirectorReplay();
          this._spawnTimeCompressedTraffic();
        });
      }
      const liveBtn = document.getElementById('sg-scrub-live-btn');
      if (liveBtn) {
        liveBtn.addEventListener('click', () => {
          this.unlockReplayToLive();
        });
      }

      const fsBtn = document.getElementById('sg-fullscreen-btn');
      if (fsBtn) {
        fsBtn.addEventListener('click', () => {
          if (this.isFullscreen()) this.exitFullscreen();
          else this.enterFullscreen();
        });
      }
      const fsExit = document.getElementById('sg-fs-exit');
      if (fsExit) fsExit.addEventListener('click', () => this.exitFullscreen());

      document.addEventListener('fullscreenchange', () => {
        const stage = document.getElementById('sg-stage');
        if (stage && !document.fullscreenElement && stage.classList.contains('is-fullscreen')) {
          stage.classList.remove('is-fullscreen');
          document.body.classList.remove('topo-is-fullscreen');
        }
        this._syncFsButton();
        this._resize();
      });
    }

    _hitTest(clientX, clientY, coarse = false) {
      if (!this.webglReady) return null;
      const rect = this.canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      this.pointerNdc.x = (mx / rect.width) * 2 - 1;
      this.pointerNdc.y = -(my / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);

      const meshes = [];
      for (const st of this.starMap.values()) meshes.push(st.starMesh);
      const hits = this.raycaster.intersectObjects(meshes, false);
      if (hits.length > 0 && hits[0].object?.userData?.serviceId) {
        return this.starMap.get(hits[0].object.userData.serviceId)?.node || null;
      }

      const pad = coarse ? 16 : 8;
      for (const it of this.projectedHud) {
        const dx = mx - it.sx;
        const dy = my - it.sy;
        const rr = Math.max(20, it.screenR + pad);
        if (dx * dx + dy * dy <= rr * rr) return it.star.node;
      }
      return null;
    }

    _bindEvents() {
      window.addEventListener('resize', () => this._resize());
      if (!this.canvas) return;

      this.canvas.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'touch' && !this.isFullscreen()) return;
        this.dragging = true;
        this.dragMoved = false;
        this.lastPointer = { x: ev.clientX, y: ev.clientY };
        this.cam.autoOrbit = false;
      });

      window.addEventListener('pointermove', (ev) => {
        if (!this.dragging) return;
        const dx = ev.clientX - this.lastPointer.x;
        const dy = ev.clientY - this.lastPointer.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) {
          if (!this.dragMoved && this.followEnabled) {
            this._syncOrbitFromCurrentCam();
            this.followEnabled = false;
            this.preset = 'orbit';
            this._syncFollowToggleBtn();
            this._syncHudMeta();
          }
          this.dragMoved = true;
        }
        this.lastPointer = { x: ev.clientX, y: ev.clientY };
        this.cam.targetYaw -= dx * 0.005;
        this.cam.targetPitch = Math.max(-1.15, Math.min(1.35, this.cam.targetPitch + dy * 0.0045));
      });

      window.addEventListener('pointerup', () => {
        this.dragging = false;
      });

      // Two-finger inline touch orbit on phones/tablets (one finger still scrolls the page cleanly)
      let twoFingerLast = null;
      this.canvas.addEventListener(
        'touchstart',
        (ev) => {
          if (ev.touches.length === 2) {
            twoFingerLast = {
              x: (ev.touches[0].clientX + ev.touches[1].clientX) * 0.5,
              y: (ev.touches[0].clientY + ev.touches[1].clientY) * 0.5,
            };
            this.cam.autoOrbit = false;
          } else {
            twoFingerLast = null;
          }
        },
        { passive: true },
      );
      this.canvas.addEventListener(
        'touchmove',
        (ev) => {
          if (ev.touches.length !== 2 || !twoFingerLast) return;
          ev.preventDefault();
          const cx = (ev.touches[0].clientX + ev.touches[1].clientX) * 0.5;
          const cy = (ev.touches[0].clientY + ev.touches[1].clientY) * 0.5;
          const dx = cx - twoFingerLast.x;
          const dy = cy - twoFingerLast.y;
          twoFingerLast = { x: cx, y: cy };
          if (this.followEnabled) {
            this._syncOrbitFromCurrentCam();
            this.followEnabled = false;
            this.preset = 'orbit';
            this._syncFollowToggleBtn();
            this._syncHudMeta();
          }
          this.cam.targetYaw -= dx * 0.006;
          this.cam.targetPitch = Math.max(-1.15, Math.min(1.35, this.cam.targetPitch + dy * 0.005));
        },
        { passive: false },
      );
      this.canvas.addEventListener(
        'touchend',
        (ev) => {
          if (ev.touches.length < 2) twoFingerLast = null;
        },
        { passive: true },
      );

      this.canvas.addEventListener(
        'wheel',
        (ev) => {
          if (!this.isFullscreen() && !ev.ctrlKey && !ev.metaKey) return;
          ev.preventDefault();
          if (this.followEnabled) {
            this._syncOrbitFromCurrentCam();
            this.setFollowEnabled(false);
          }
          this.cam.targetDist = Math.max(220, Math.min(1480, this.cam.targetDist + ev.deltaY * 0.6));
        },
        { passive: false },
      );

      this.canvas.addEventListener('mousemove', (ev) => {
        if (this.dragging) return;
        const rect = this.canvas.getBoundingClientRect();
        const mx = ev.clientX - rect.left;
        const my = ev.clientY - rect.top;
        const hit = this._hitTest(ev.clientX, ev.clientY, false);
        this.hoveredId = hit ? hit.id : null;
        this.canvas.style.cursor = hit ? 'pointer' : 'grab';
        this._renderTooltip(hit, mx, my);
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.hoveredId = null;
        if (this.tooltip) this.tooltip.classList.add('hidden');
      });

      this.canvas.addEventListener('click', (ev) => {
        if (this.dragMoved) return;
        const hit = this._hitTest(ev.clientX, ev.clientY, this.w < 640);
        if (!hit) return;
        this.selectedId = hit.id;
        window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'synapse', serviceId: hit.id } }));
        if (this.onSelectService) this.onSelectService(hit.id);
      });

      // Keyboard World Navigator: arrows cycle stars, Enter inspects, 1-4 switch modes, F toggles Follow
      this.canvas.addEventListener('keydown', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
        const modeKeys = { '1': 'synapse', '2': 'warp', '3': 'thought', '4': 'flight' };
        if (modeKeys[ev.key]) {
          ev.preventDefault();
          this.setVisualMode(modeKeys[ev.key]);
          return;
        }
        if (ev.key === 'f' || ev.key === 'F') {
          ev.preventDefault();
          this.setFollowEnabled(!this.followEnabled);
          return;
        }
        if (ev.key === 'Escape') {
          this.kbdFocusedId = null;
          if (this.tooltip) this.tooltip.classList.add('hidden');
          return;
        }
        const ids = [...this.starMap.keys()].sort();
        if (!ids.length) return;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          const dir = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1;
          const curIdx = this.kbdFocusedId ? ids.indexOf(this.kbdFocusedId) : -1;
          const nextId = ids[(curIdx + dir + ids.length) % ids.length];
          this.kbdFocusedId = nextId;
          this.selectedId = nextId;
          const st = this.starMap.get(nextId);
          if (st) {
            this._flareStar(nextId, 0.9, false);
            const pr = this._project(st.pos);
            if (pr) this._renderTooltip(st.node, pr.sx, pr.sy);
            window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'synapse', serviceId: nextId } }));
          }
          this._ensureLoop();
          return;
        }
        if ((ev.key === 'Enter' || ev.key === ' ') && this.kbdFocusedId) {
          ev.preventDefault();
          if (this.onSelectService) this.onSelectService(this.kbdFocusedId);
        }
      });

      this.canvas.addEventListener('blur', () => {
        this.kbdFocusedId = null;
        if (this.tooltip) this.tooltip.classList.add('hidden');
      });
    }

    _renderTooltip(node, mx, my) {
      if (!this.tooltip) return;
      if (!node) {
        this.tooltip.classList.add('hidden');
        return;
      }
      this.tooltip.classList.remove('hidden');
      this.tooltip.innerHTML = '';

      const h4 = document.createElement('h4');
      const sp = document.createElement('span');
      sp.textContent = node.label;
      const badge = document.createElement('span');
      badge.className = `tier-tag ${node.tier === 'agent' ? 'core' : node.tier === 'inference' ? 'hex-guest' : 'workstation'}`;
      badge.textContent = String(node.tier || 'service').toUpperCase();
      h4.appendChild(sp);
      h4.appendChild(badge);
      this.tooltip.appendChild(h4);

      const role = document.createElement('div');
      role.className = 'tt-role';
      role.textContent = node.role;
      this.tooltip.appendChild(role);

      const grid = document.createElement('div');
      grid.className = 'tt-grid';
      for (const [k, v] of [
        ['RATE', fmtRate(node.reqPerSec, node.callsInWindow)],
        ['ERRORS', `${(node.errorRatePct || 0).toFixed(1)}% (${node.errorCount || 0})`],
        ['P50 / P95', `${fmtLat(node.p50Ms)} / ${fmtLat(node.p95Ms)}`],
        ['EDGES', `${node.inEdges} in / ${node.outEdges} out`],
      ]) {
        const cell = document.createElement('div');
        cell.textContent = `${k}: ${v}`;
        grid.appendChild(cell);
      }
      this.tooltip.appendChild(grid);

      const cta = document.createElement('div');
      cta.className = 'tt-cta';
      cta.textContent = 'Click star for stats, trace & Ride Along Next Request ->';
      this.tooltip.appendChild(cta);

      const tx = mx + 290 > this.w ? Math.max(12, mx - 270) : mx + 18;
      const ty = my + 160 > this.h ? Math.max(12, my - 150) : my + 12;
      this.tooltip.style.left = `${tx}px`;
      this.tooltip.style.top = `${ty}px`;
    }

    _resize() {
      if (!this.canvas) return;
      const parent = this.canvas.parentElement || this.canvas;
      const rect = parent.getBoundingClientRect();
      const dpr = this._effectiveDpr();
      const hudDpr = this._hudDpr();
      this.w = Math.max(320, rect.width);
      this.h = Math.max(420, rect.height);

      if (this.webglReady) {
        this.renderer.setPixelRatio(dpr);
        this.renderer.setSize(this.w, this.h, false);
        this.camera.aspect = this.w / this.h;
        this.camera.updateProjectionMatrix();
      }
      if (this.hudCanvas && this.hudCtx) {
        this.hudCanvas.width = Math.round(this.w * hudDpr);
        this.hudCanvas.height = Math.round(this.h * hudDpr);
        this.hudCtx.setTransform(hudDpr, 0, 0, hudDpr, 0, 0);
      }
      this._applyFramingToCam(false);
      if (this.webglReady && !this.inViewport) {
        this._renderSingleFrame();
      }
    }

    // perf-v10: adaptive quality guard (>40ms steps down curtains/bloom -> dust/speedlines/rings -> WebGL DPR; recovers <24ms)
    _applyQualityStep(step) {
      this._qualityStep = step;
      if (this.nebulaClouds && this.nebulaClouds.length) {
        const keepCount =
          step === 0 ? this.nebulaClouds.length : step === 1 ? Math.max(1, Math.floor(this.nebulaClouds.length / 2)) : 0;
        for (let i = 0; i < this.nebulaClouds.length; i++) {
          this.nebulaClouds[i].mesh.visible = i < keepCount;
        }
      }
      if (this.cosmicDust) this.cosmicDust.visible = step < 2;
      if (this.speedLines) this.speedLines.visible = step < 2;
      if (this.cortexRings) this.cortexRings.visible = step < 2;
      const nextScale = step <= 2 ? 1.0 : step === 3 ? 0.8 : 0.65;
      if (Math.abs(nextScale - this._dprScale) >= 0.02) {
        this._dprScale = nextScale;
        if (this.webglReady) {
          this.renderer.setPixelRatio(this._effectiveDpr());
          this.renderer.setSize(this.w, this.h, false);
        }
      }
    }

    _updateQualityGuard(rawMs, now) {
      if (rawMs > 400) return;
      const clampedMs = Math.min(180, rawMs);
      this._avgFrameMs = this._perfSampleCount === 0 ? clampedMs : this._avgFrameMs * 0.88 + clampedMs * 0.12;
      this._perfSampleCount++;
      if (this._perfSampleCount < 16 || now - this._lastQualityAdjustMs < 900) return;

      if (this._avgFrameMs > 40 && this._qualityStep < 4) {
        this._lastQualityAdjustMs = now;
        this._applyQualityStep(this._qualityStep + 1);
      } else if (this._avgFrameMs < 24 && this._qualityStep > 0 && now - this._lastQualityAdjustMs >= 2600) {
        this._lastQualityAdjustMs = now;
        this._applyQualityStep(this._qualityStep - 1);
      }
    }

    _renderSingleFrame() {
      if (!this.webglReady) return;
      const now = performance.now();
      this._step(0.016, now);
      this.renderer.render(this.scene, this.camera);
      this._drawHudOverlay();
    }

    _ensureLoop() {
      if (!this.webglReady) return;
      if (document.hidden || !this.inViewport) return;
      if (!this.raf) {
        this.lastTime = performance.now();
        this.raf = requestAnimationFrame((t) => this._loop(t));
      }
    }

    _loop(now) {
      this.raf = 0;
      const rawMs = now - this.lastTime;
      this.lastTime = now;
      if (document.hidden || !this.webglReady || !this.inViewport) return;

      const rawDt = Math.min(0.033, Math.max(0.001, rawMs / 1000));
      this._smoothDt = rawMs > 150 ? rawDt : this._smoothDt + (rawDt - this._smoothDt) * 0.28;
      this._updateQualityGuard(rawMs, now);

      this._step(this._smoothDt, now);
      this.renderer.render(this.scene, this.camera);
      this._drawHudOverlay();
      this.raf = requestAnimationFrame((t) => this._loop(t));
    }

    _stepDirectorAndFollow(dt, sec) {
      const f = this.follow;
      const mode = this.visualMode;
      const theme = MODE_THEMES[mode] || MODE_THEMES.synapse;
      f.activeStarId = null;
      f.activeEdgeId = null;

      if (f.mode === 'armed' && f.armedService) {
        const st = this.starMap.get(f.armedService);
        if (st) {
          f.activeStarId = st.id;
          const orbAng = sec * 0.52;
          const r = Math.max(100, st.radius * 4.8);
          this._desiredCamPos.set(
            st.pos.x + Math.sin(orbAng) * r,
            st.pos.y + Math.sin(sec * 0.68) * 36 + 26,
            st.pos.z + Math.cos(orbAng) * r,
          );
          this._desiredCamLook.copy(st.pos);
          this.heroGroup.visible = false;
          this.heroLight.intensity = 0;
          return { targetFov: 44, targetRoll: Math.sin(sec * 0.45) * 0.035, camRate: 4.2 };
        }
      }

      if (f.mode === 'establishing' || f.mode === 'idle') {
        if (!this.paused) f.establishElapsed += dt;
        const fp = this._framingProfile();
        const ang = sec * 0.28;
        const rad = fp.dist * 0.88;
        this._desiredCamPos.set(Math.sin(ang) * rad, fp.offsetY + 125 + Math.sin(sec * 0.46) * 65, Math.cos(ang) * rad);
        this._desiredCamLook.set(Math.cos(ang * 0.5) * 35, fp.offsetY, Math.sin(ang * 0.5) * 35);
        this.heroGroup.visible = false;
        this.heroLight.intensity = 0;
        if (f.establishElapsed >= 1.15 && this.starMap.size >= 2) {
          f.establishElapsed = 0;
          this._launchNextDirectorReplay();
        }
        return { targetFov: 45, targetRoll: Math.sin(sec * 0.3) * 0.025, camRate: 3.4 };
      }

      if (f.mode === 'flying' && f.legs.length > 0) {
        const leg = f.legs[f.legIdx];
        if (!leg) {
          f.mode = 'establishing';
          f.establishElapsed = 0;
          return { targetFov: 45, targetRoll: 0, camRate: 3.4 };
        }

        if (!this.paused) f.legElapsed += dt;
        const u = Math.min(1, f.legElapsed / Math.max(0.4, leg.durationSec));
        const flightEnd = leg.isReturn ? 0.64 : 0.58;
        const fromStar = this.starMap.get(leg.from);
        const toStar = this.starMap.get(leg.to);

        // Keep curve synced to live orbiting star positions if it's a dynamic fallback curve
        if (!leg.ed && fromStar && toStar) {
          leg.curve.v0.copy(fromStar.pos);
          leg.curve.v2.copy(toStar.pos);
          leg.curve.v1.addVectors(fromStar.pos, toStar.pos).multiplyScalar(0.5);
          leg.curve.v1.y += leg.elevSign * 65;
        }

        f.activeEdgeId = leg.edgeId;
        f.heroColorHex = leg.error ? '#FF2A14' : leg.isSlow ? '#FF6B00' : leg.isReturn ? theme.returnHex : theme.pulseHex;

        // Heat up active edge & trigger tool fan-out fireworks when entering execute-tool!
        if (leg.ed) {
          leg.ed.heat = Math.min(1, leg.ed.heat + dt * 0.45);
          if (leg.isSlow) leg.ed.slowTension = Math.min(1, Math.max(leg.ed.slowTension, 0.92));
        }
        if (!f.fanoutFired && leg.to === 'execute-tool' && u >= flightEnd * 0.9) {
          f.fanoutFired = true;
          const downstream = f.legs.filter((l) => l.from === 'execute-tool').map((l) => l.to);
          if (downstream.length >= 2) this._triggerToolFanoutFireworks('execute-tool', downstream);
        }

        if (u < flightEnd) {
          const flightFrac = u / flightEnd;
          const easeT = smoothstep01(flightFrac);
          const curveT = leg.reverseCurve ? 1 - easeT : easeT;
          const tanT = leg.reverseCurve ? Math.max(0, curveT - 0.02) : Math.min(1, curveT + 0.02);

          leg.curve.getPoint(curveT, this._heroPos);
          leg.curve.getPoint(tanT, this._tmpPt);
          this._heroTan.subVectors(this._tmpPt, this._heroPos);
          if (this._heroTan.lengthSq() < 0.0001 && toStar && fromStar) {
            this._heroTan.subVectors(toStar.pos, fromStar.pos);
          }
          this._heroTan.normalize();

          this._tmpSide.crossVectors(this._heroTan, this._worldUp);
          if (this._tmpSide.lengthSq() < 0.01) this._tmpSide.set(1, 0, 0);
          this._tmpSide.normalize();
          this._tmpUp.crossVectors(this._tmpSide, this._heroTan).normalize();

          // Hero Orb + dynamic riding PointLight (crisp jewel flare, zero whiteout)
          this.heroGroup.visible = true;
          this.heroGroup.position.copy(this._heroPos);
          this.heroHaloUniforms.uColor.value.set(f.heroColorHex);
          this.heroFlareMat.color.set(f.heroColorHex);
          const pulseScale = 1.0 + 0.18 * Math.sin(sec * 24);
          const orbMult = mode === 'thought' ? 1.15 : mode === 'warp' ? 1.1 : 1.0;
          this.heroFlare.scale.set(22 * pulseScale * orbMult, 22 * pulseScale * orbMult, 1);
          this.heroLight.color.set(f.heroColorHex);
          this.heroLight.intensity = 3.2;

          // Spawn blazing multi-particle ember/thought wake behind Hero Orb
          if (!this.paused) {
            const rate = this._gpuProfile?.isSmallScreen ? 36 : mode === 'warp' ? 105 : mode === 'thought' ? 92 : 76;
            this._emberSpawnAcc += dt * rate;
            const c = new this.THREE.Color(f.heroColorHex);
            while (this._emberSpawnAcc >= 1) {
              this._emberSpawnAcc -= 1;
              const spread = mode === 'thought' ? 14 : 6;
              this.embers.push({
                x: this._heroPos.x + (Math.random() - 0.5) * spread,
                y: this._heroPos.y + (Math.random() - 0.5) * spread,
                z: this._heroPos.z + (Math.random() - 0.5) * spread,
                vx: -this._heroTan.x * (30 + Math.random() * 52 * theme.trailMult) + (Math.random() - 0.5) * 24,
                vy: -this._heroTan.y * (30 + Math.random() * 52 * theme.trailMult) + (Math.random() - 0.5) * 24,
                vz: -this._heroTan.z * (30 + Math.random() * 52 * theme.trailMult) + (Math.random() - 0.5) * 24,
                age: 0,
                life: (mode === 'thought' ? 0.85 : 0.52) + Math.random() * 0.45,
                r: c.r,
                g: c.g,
                b: c.b,
                size: (mode === 'thought' ? 7.2 : 5.6) + Math.random() * 5.2,
              });
            }
            if (this.embers.length > 160) this.embers.splice(0, this.embers.length - 160);
          }

          f.activeStarId = easeT > 0.72 ? leg.to : leg.from;
          this._updateFollowBanner(leg, f.legIdx, f.legs.length, leg.isReturn ? 'RETURN ECHO' : 'IN FLIGHT');

          // Per-mode 3D camera choreography (ALL 4 modes move continuously with sweeping 3D cinema, staying clear of star coronas!)
          const midArc = Math.sin(flightFrac * Math.PI);
          if (mode === 'flight') {
            // COCKPIT VIEW: exhilarating chase behind the Hero Orb with full starfield & filament clarity
            const pullBack = 165 + midArc * 68;
            const sideArc = leg.sideSign * (42 + midArc * 56);
            const elevArc = 38 + leg.elevSign * midArc * 42;
            this._desiredCamPos
              .copy(this._heroPos)
              .addScaledVector(this._heroTan, -pullBack)
              .addScaledVector(this._tmpSide, sideArc)
              .addScaledVector(this._tmpUp, elevArc);
            this._desiredCamLook.copy(toStar ? this._heroPos.clone().lerp(toStar.pos, 0.45 + easeT * 0.35) : this._heroPos);
            return { targetFov: 46 + midArc * 12.0, targetRoll: leg.sideSign * midArc * 0.10, camRate: 5.8 };
          }
          if (mode === 'warp') {
            // WARP TRAIL: dramatic sweeping high-FOV banked slingshot arc
            const pullBack = 250 + midArc * 135;
            const sideArc = leg.sideSign * (95 + midArc * 125);
            const elevArc = leg.elevSign * (58 + midArc * 78);
            this._desiredCamPos
              .copy(this._heroPos)
              .addScaledVector(this._heroTan, -pullBack)
              .addScaledVector(this._tmpSide, sideArc)
              .addScaledVector(this._tmpUp, elevArc);
            this._desiredCamLook.copy(this._heroPos).lerp(toStar ? toStar.pos : this._heroPos, 0.35);
            return { targetFov: 47 + midArc * 13.0, targetRoll: leg.sideSign * midArc * 0.10, camRate: 5.0 };
          }
          if (mode === 'thought') {
            // THOUGHT STREAM: serene sweeping panoramic glide framing the glowing river of light
            const glideAng = sec * 0.26 + f.legIdx * 0.55;
            const rad = 450 + Math.sin(sec * 0.4) * 70;
            const midPt = fromStar && toStar ? fromStar.pos.clone().lerp(toStar.pos, easeT * 0.8) : this._heroPos;
            this._desiredCamPos.set(
              midPt.x + Math.sin(glideAng) * rad,
              midPt.y + 105 + Math.cos(sec * 0.45) * 70,
              midPt.z + Math.cos(glideAng) * rad,
            );
            this._desiredCamLook.copy(this._heroPos).lerp(midPt, 0.5);
            return { targetFov: 44 + midArc * 4.0, targetRoll: Math.sin(sec * 0.32) * 0.03, camRate: 3.4 };
          }
          // SYNAPSE (default): Celestial Sphere-style sweeping 3D Director glide framing the living neural cluster
          const sweepAng = sec * 0.32 + f.legIdx * 0.65;
          const dist = 365 + midArc * 115;
          this._desiredCamPos.set(
            this._heroPos.x * 0.55 + Math.sin(sweepAng) * dist,
            this._heroPos.y * 0.55 + leg.elevSign * (72 + midArc * 68),
            this._heroPos.z * 0.55 + Math.cos(sweepAng) * dist,
          );
          this._desiredCamLook.copy(this._heroPos).multiplyScalar(0.65);
          return { targetFov: 45 + midArc * 7.0, targetRoll: leg.sideSign * midArc * 0.055, camRate: 4.2 };
        }

        // ARRIVAL IMPACT + STAR FLARE / RED SUPERNOVA + CLOSE-UP 3D ORBIT BEAT
        const beatFrac = (u - flightEnd) / Math.max(0.01, 1 - flightEnd);
        f.activeStarId = leg.to;
        if (toStar) {
          if (!f.impactFired) {
            f.impactFired = true;
            this._flareStar(leg.to, 1.35, leg.error);
            if (!leg.error) {
              this._spawnShockwave(toStar.pos, f.heroColorHex, 76, 0.72);
              const c = new this.THREE.Color(f.heroColorHex);
              const count = this._gpuProfile?.isSmallScreen ? 14 : 26;
              for (let i = 0; i < count; i++) {
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);
                const spd = 48 + Math.random() * 112;
                this.sparks.push({
                  x: toStar.pos.x,
                  y: toStar.pos.y,
                  z: toStar.pos.z,
                  vx: Math.sin(phi) * Math.cos(theta) * spd,
                  vy: Math.cos(phi) * spd,
                  vz: Math.sin(phi) * Math.sin(theta) * spd,
                  age: 0,
                  life: 0.52 + Math.random() * 0.44,
                  r: c.r,
                  g: c.g,
                  b: c.b,
                  size: 5.5 + Math.random() * 5.0,
                });
              }
            }
          }

          if (beatFrac < 0.24) {
            this.heroGroup.visible = true;
            this.heroGroup.position.copy(toStar.pos);
            const fade = 1 - beatFrac / 0.24;
            this.heroFlare.scale.set(28 * (1 + (1 - fade) * 0.5), 28 * (1 + (1 - fade) * 0.5), 1);
            this.heroLight.intensity = 3.8 * fade;
          } else {
            this.heroGroup.visible = false;
            this.heroLight.intensity = 0;
          }

          const baseAng = Math.atan2(this._camPos.x - toStar.pos.x, this._camPos.z - toStar.pos.z);
          const orbitStep = baseAng + leg.sideSign * (mode === 'thought' ? 0.14 : 0.22);
          const minDive = mode === 'flight' ? 185 : mode === 'thought' ? 310 : 255;
          const diveDist =
            Math.max(minDive, toStar.radius * (mode === 'flight' ? 9.5 : 13.5)) +
            smoothstep01(Math.max(0, (beatFrac - 0.72) / 0.28)) * 90;
          const elev = leg.elevSign * (42 + Math.sin(beatFrac * Math.PI) * 44);

          this._desiredCamPos.set(
            toStar.pos.x + Math.sin(orbitStep) * diveDist,
            toStar.pos.y + elev,
            toStar.pos.z + Math.cos(orbitStep) * diveDist,
          );
          const nextLeg = f.legs[f.legIdx + 1];
          const nextStar = nextLeg ? this.starMap.get(nextLeg.to) : null;
          if (nextStar && beatFrac > 0.78) {
            this._desiredCamLook.copy(toStar.pos).lerp(nextStar.pos, ((beatFrac - 0.78) / 0.22) * 0.26);
          } else {
            this._desiredCamLook.copy(toStar.pos);
          }
        }

        this._updateFollowBanner(leg, f.legIdx, f.legs.length, leg.isReturn ? 'DELIVERED' : 'AT STAR');

        if (u >= 1) {
          f.legIdx++;
          f.legElapsed = 0;
          f.impactFired = false;
          if (f.legIdx >= f.legs.length) {
            f.mode = 'establishing';
            f.establishElapsed = 0;
            f.heroActive = false;
            this.heroGroup.visible = false;
            this.heroLight.intensity = 0;
            this._syncHudMeta();
          }
        }

        return { targetFov: 44.5, targetRoll: leg.sideSign * 0.025 * (1 - beatFrac), camRate: 4.2 };
      }

      return { targetFov: 45, targetRoll: 0, camRate: 3.6 };
    }

    _step(dt, now) {
      const sec = Math.max(0, (now - this._startTime) * 0.001);
      const THREE = this.THREE;
      const theme = MODE_THEMES[this.visualMode] || MODE_THEMES.synapse;

      // Smoothly shift cortex dome & veil palette per active mode!
      if (this.skyUniforms) {
        this.skyUniforms.uTint.value.x += (theme.skyTint[0] - this.skyUniforms.uTint.value.x) * expDamp(4, dt);
        this.skyUniforms.uTint.value.y += (theme.skyTint[1] - this.skyUniforms.uTint.value.y) * expDamp(4, dt);
        this.skyUniforms.uTint.value.z += (theme.skyTint[2] - this.skyUniforms.uTint.value.z) * expDamp(4, dt);
      }

      if (this.skyDome && !this.paused) this.skyDome.rotation.y += dt * (this.visualMode === 'warp' ? 0.011 : 0.0045);
      if (this.starfield && !this.paused) this.starfield.rotation.y += dt * (this.visualMode === 'warp' ? 0.018 : 0.0085);
      if (this.cosmicDust && !this.paused) {
        const presenceBoost = 1 + Math.min(0.65, (this._presence.viewers - 1) * 0.08 + this._presence.asksLast5m * 0.06);
        this.cosmicDust.rotation.y -= dt * (this.visualMode === 'thought' ? 0.018 : 0.013) * presenceBoost;
        this.cosmicDust.rotation.x = Math.sin(sec * 0.14) * 0.05;
      }
      if (this._cortexRingItems && !this.paused) {
        for (const cr of this._cortexRingItems) {
          cr.mesh.rotation.x += dt * cr.sx;
          cr.mesh.rotation.y += dt * cr.sy;
        }
      }

      this._stepDataStar(dt, sec);

      // Active alert choreography periodic fault burst + clean expiration
      if (this._alertChoreo.active) {
        if (now >= this._alertChoreo.until) {
          this.setAlertChoreography({ active: false });
        } else if (now - this._alertChoreo.lastCometMs > 1250) {
          this._alertChoreo.lastCometMs = now;
          const ed = this.edgeMap.get(`${this._alertChoreo.fromService}->${this._alertChoreo.toService}`);
          if (ed) this._spawnCometOnEdge(ed, 1200, true);
          if (this.starMap.has(this._alertChoreo.toService)) {
            this._flareStar(this._alertChoreo.toService, 1.15, true);
          }
        }
      }

      // Continuous time-compressed span comet traffic generator (never static!)
      if (!this.paused && this.edgeMap.size > 0) {
        const presenceRate = Math.min(0.55, (this._presence.viewers - 1) * 0.06 + this._presence.asksLast5m * 0.05);
        const spawnRate = (this.visualMode === 'warp' ? 2.4 : this.visualMode === 'thought' ? 1.85 : 1.55) + presenceRate;
        this._trafficSpawnAcc += dt * spawnRate;
        if (this._trafficSpawnAcc >= 1) {
          this._trafficSpawnAcc -= 1;
          this._spawnTimeCompressedTraffic();
        }
      }

      if (this.activeWaves.length > 0) {
        this.activeWaves = this.activeWaves.filter((w) => now - w.startedAt < w.durationMs);
        if (now - this._lastLiveBannerMs > 5200 && this._liveBannerText) {
          this._liveBannerText = '';
          this._syncHudMeta();
        }
      }

      // 1. Update orbiting 3D star positions FIRST so camera, filaments, and comets all lock tightly with ZERO lag!
      const dSize = expDamp(4.0, dt);
      const dExcite = expDamp(7.5, dt);
      const dHover = expDamp(10.0, dt);
      const starExciteTarget = new Map();
      const edgeExciteTarget = new Map();
      const waveDots = [];

      if (this.follow.activeStarId) starExciteTarget.set(this.follow.activeStarId, 1.25);
      if (this.follow.activeEdgeId) edgeExciteTarget.set(this.follow.activeEdgeId, 1.25);
      if (this.follow.mode === 'flying' && this.follow.legs[this.follow.legIdx]) {
        const leg = this.follow.legs[this.follow.legIdx];
        starExciteTarget.set(leg.from, Math.max(starExciteTarget.get(leg.from) || 0, 0.72));
        starExciteTarget.set(leg.to, Math.max(starExciteTarget.get(leg.to) || 0, 1.1));
      }

      for (const w of this.activeWaves) {
        const p = (now - w.startedAt) / w.durationMs;
        for (const h of w.hops) {
          const edgeKey = `${h.from}->${h.to}`;
          const ed = this.edgeMap.get(edgeKey);
          const fwdStart = h.stage * 0.11;
          const fwdDur = 0.22;
          const retStart = 0.56 + (3 - h.stage) * 0.095;
          const retDur = 0.18;
          if (p >= fwdStart && p <= fwdStart + fwdDur) {
            const localT = (p - fwdStart) / fwdDur;
            starExciteTarget.set(h.from, Math.max(starExciteTarget.get(h.from) || 0, 1.0));
            starExciteTarget.set(h.to, Math.max(starExciteTarget.get(h.to) || 0, localT));
            edgeExciteTarget.set(edgeKey, Math.max(edgeExciteTarget.get(edgeKey) || 0, 1.0));
            if (ed) waveDots.push({ ed, t: localT, forward: true, color: h.error ? '#FF2A14' : theme.pulseHex });
          }
          if (p >= retStart && p <= retStart + retDur) {
            const localT = (p - retStart) / retDur;
            starExciteTarget.set(h.to, Math.max(starExciteTarget.get(h.to) || 0, 1 - localT * 0.5));
            starExciteTarget.set(h.from, Math.max(starExciteTarget.get(h.from) || 0, localT));
            edgeExciteTarget.set(edgeKey, Math.max(edgeExciteTarget.get(edgeKey) || 0, 0.85));
            if (ed) waveDots.push({ ed, t: 1 - localT, forward: false, color: theme.returnHex });
          }
        }
      }

      for (const st of this.starMap.values()) {
        st.radius += (st.targetRadius - st.radius) * dSize;
        const isFocus =
          st.id === this.hoveredId ||
          st.id === this.selectedId ||
          st.id === this.follow.activeStarId ||
          st.id === this.follow.armedService;
        st.hoverMix += ((isFocus ? 1 : 0) - st.hoverMix) * dHover;
        st.flareFlash = Math.max(0, st.flareFlash - dt * 1.45);
        st.errorFlash = Math.max(0, st.errorFlash - dt * 0.95);
        const tEx = Math.max(starExciteTarget.get(st.id) || 0, st.flareFlash);
        st.pulseExcite += (tEx - st.pulseExcite) * dExcite;

        // Every star continuously orbits and drifts in 3D space (smooth Lissajous motion, zero static nodes!)
        const orbScale = this.paused ? 0 : this.visualMode === 'thought' ? 0.82 : 1.0;
        const ox = Math.cos(sec * st.orbFreqX + st.driftSeed) * st.orbAmpX * orbScale;
        const oy = Math.sin(sec * st.orbFreqY + st.driftSeed * 1.35) * st.orbAmpY * orbScale;
        const oz = Math.sin(sec * st.orbFreqZ + st.driftSeed * 0.78) * st.orbAmpZ * orbScale;
        st.pos.set(st.basePos.x + ox, st.basePos.y + oy, st.basePos.z + oz);
        st.group.position.copy(st.pos);

        const sc = st.radius * (1 + st.hoverMix * 0.14 + st.pulseExcite * 0.24 + st.errorFlash * 0.18);
        st.group.scale.setScalar(sc);
        st.uniforms.uTime.value += dt * (this.paused ? 0.15 : 1.15 + st.pulseExcite * 2.0);
        st.uniforms.uCoreColor.value.lerp(st.targetCoreColor, dSize);
        st.uniforms.uEdgeColor.value.lerp(st.targetEdgeColor, dSize);
        st.uniforms.uExcite.value = Math.max(st.pulseExcite, st.hoverMix * 0.55);
        st.uniforms.uErrorFlash.value = st.errorFlash;

        const errTint = this._tmpCol.set('#FF2A14');
        st.coronaUniforms.uColor.value.copy(st.uniforms.uCoreColor.value).lerp(errTint, Math.min(1, st.errorFlash));
        st.coronaUniforms.uIntensity.value = 0.44 + st.hoverMix * 0.24 + st.pulseExcite * 0.42 + st.errorFlash * 0.55;
        st.outerGlowUniforms.uColor.value.copy(st.coronaUniforms.uColor.value);
        st.outerGlowUniforms.uIntensity.value = 0.14 + st.hoverMix * 0.12 + st.pulseExcite * 0.20 + st.errorFlash * 0.30;

        // Crisp jewel-like starburst diffraction flare (note: child of st.group already scaled by st.radius!)
        const flareSc = 2.4 + st.hoverMix * 0.7 + st.pulseExcite * 1.15 + st.errorFlash * 1.1;
        st.flareSprite.scale.set(flareSc, flareSc, 1);
        st.flareMat.color.copy(st.coronaUniforms.uColor.value);
        st.flareMat.opacity = Math.min(0.72, 0.28 + st.hoverMix * 0.18 + st.pulseExcite * 0.26);

        if (!this.paused) {
          const spBoost = st.spinSpeed * (1 + st.pulseExcite * 2.6);
          st.ringMesh.rotation.z += dt * spBoost;
          st.ringMesh.rotation.y += dt * spBoost * 0.45;
          st.ringOuterMesh.rotation.z -= dt * spBoost * 0.72;
          st.ringOuterMesh.rotation.x += dt * spBoost * 0.35;
        }
        st.ringMat.color.copy(st.coronaUniforms.uColor.value);
        st.ringMat.opacity = 0.32 + st.hoverMix * 0.42 + st.pulseExcite * 0.58;
        st.ringOuterMat.color.copy(st.coronaUniforms.uColor.value);
        st.ringOuterMat.opacity = 0.18 + st.hoverMix * 0.28 + st.pulseExcite * 0.42;
      }

      // 2. Flex curved 3D filaments in-place + update heat trails & slow-span tension stretch/reddening
      const whiteCyan = this._tmpCol.set('#e0f7ff');
      const slowRed = this._tmpCol2.set('#FF3B1A');
      const heatCol = new THREE.Color(theme.heatHex);
      for (const ed of this.edgeMap.values()) {
        // Multi-minute fading heat trail decay (tau ~ 110s)
        if (!this.paused) {
          ed.heat = Math.max(0.08, ed.heat * Math.exp(-dt / 110));
          const baseSlow = (ed.edge.p95Ms || 0) >= 400 ? 0.52 : 0;
          ed.slowTension += (baseSlow - ed.slowTension) * expDamp(0.45, dt);
        }
        const tEx = edgeExciteTarget.get(ed.id) || 0;
        const linkedHover = this.hoveredId && (ed.edge.source === this.hoveredId || ed.edge.target === this.hoveredId);
        const targetEx = Math.max(tEx, linkedHover ? 0.75 : 0);
        ed.excite += (targetEx - ed.excite) * dExcite;

        this._updateEdgeCurveAndTubes(ed, theme.ribbonScale);

        ed.tubeMat.color.copy(ed.baseColor);
        if (ed.slowTension > 0.05) ed.tubeMat.color.lerp(slowRed, Math.min(0.85, ed.slowTension));
        if (ed.heat > 0.18) ed.tubeMat.color.lerp(heatCol, Math.min(0.38, (ed.heat - 0.18) * 0.5));
        ed.tubeMat.color.lerp(whiteCyan, Math.min(0.72, ed.excite * 0.45));
        ed.tubeMat.opacity = Math.min(0.84, 0.26 + ed.heat * 0.22 + ed.excite * 0.40);

        ed.glowMat.color.copy(ed.tubeMat.color).lerp(heatCol, Math.min(0.60, ed.heat * 0.65));
        ed.glowMat.opacity = Math.min(
          0.26,
          (this.visualMode === 'thought' ? 0.13 : 0.07) + ed.heat * 0.12 + ed.excite * 0.14 + ed.slowTension * 0.08,
        );
      }

      // 3. Update always-moving 3D Camera (Follow Director vs Sweeping Constellation Orbit)
      this._prevCamPos.copy(this._camPos);
      let targetFov = 45;
      let targetRoll = 0;

      if (this.followEnabled && !this.dragging) {
        const res = this._stepDirectorAndFollow(dt, sec);
        targetFov = res.targetFov;
        targetRoll = res.targetRoll;
        const posLerp = expDamp(res.camRate, dt);
        const lookLerp = expDamp(res.camRate * 1.25, dt);
        this._camPos.lerp(this._desiredCamPos, posLerp);
        this._camLook.lerp(this._desiredCamLook, lookLerp);
      } else {
        // Still advance Hero Request Orb silently along active trace so filaments & HUD waterfall stay alive!
        if (!this.paused && this.follow.mode === 'flying' && this.follow.legs.length > 0) {
          this._stepDirectorAndFollow(dt, sec);
        }
        if (!this.dragging && !this.paused) {
          // Gentle front-on 3D pendulum sway (+/-19 deg) so stars keep full depth without swinging edge-on and bunching up
          this.cam.targetYaw = Math.sin(sec * 0.24) * 0.34;
          this.cam.targetPitch = 0.12 + Math.sin(sec * 0.30) * 0.08;
        }
        const camLerp = expDamp(4.2, dt);
        this.cam.yaw += (this.cam.targetYaw - this.cam.yaw) * camLerp;
        this.cam.pitch += (this.cam.targetPitch - this.cam.pitch) * camLerp;
        this.cam.dist += (this.cam.targetDist - this.cam.dist) * camLerp;
        if (this.cam.focus && this.cam.targetFocus) this.cam.focus.lerp(this.cam.targetFocus, camLerp);
        const cp = Math.cos(this.cam.pitch);
        const sp = Math.sin(this.cam.pitch);
        const cy = Math.cos(this.cam.yaw);
        const sy = Math.sin(this.cam.yaw);
        this._camPos.set(
          this.cam.focus.x + this.cam.dist * cp * sy,
          this.cam.focus.y + this.cam.dist * sp,
          this.cam.focus.z + this.cam.dist * cp * cy,
        );
        this._camLook.copy(this.cam.focus);
      }

      const fovLerp = expDamp(5.0, dt);
      this._camFov += (targetFov - this._camFov) * fovLerp;
      this._camRoll += (targetRoll - this._camRoll) * fovLerp;
      if (Math.abs(this.camera.fov - this._camFov) > 0.05) {
        this.camera.fov = this._camFov;
        this.camera.updateProjectionMatrix();
      }
      this.camera.position.copy(this._camPos);
      this.camera.up.set(Math.sin(this._camRoll), Math.cos(this._camRoll), 0);
      this.camera.lookAt(this._camLook);
      this.camera.updateMatrixWorld();

      // 3D Hyperspace Speed Lines driven by real camera velocity + Warp Trail mode boost!
      const camSpeed = this._camPos.distanceTo(this._prevCamPos) / Math.max(0.004, dt);
      this._lastCamSpeed = camSpeed;
      const baseWarp = this.visualMode === 'warp' && !this.paused ? 0.32 : 0;
      const velWarp = !this.paused ? Math.max(0, (camSpeed - 75) / 310) * theme.warpGain : 0;
      const targetWarp = Math.min(1, baseWarp + velWarp);
      this._warpFactor += (targetWarp - this._warpFactor) * expDamp(6.5, dt);

      if (this.speedLines && this.speedLines.visible) {
        const slOp = this._qualityStep >= 1 ? this._warpFactor * 0.42 : this._warpFactor * 0.80;
        this.speedLineMat.opacity = slOp;
        if (slOp > 0.015) {
          const slPos = this.speedLines.geometry.attributes.position;
          const boost = 1 + this._warpFactor * 3.8;
          for (let i = 0; i < this._speedLineMeta.length; i++) {
            const m = this._speedLineMeta[i];
            m.z += m.speed * boost * dt;
            if (m.z > -8) m.z = -340 - Math.random() * 80;
            const stretch = m.len * (0.72 + this._warpFactor * 2.4 * theme.trailMult * 0.65);
            slPos.setXYZ(i * 2, m.x, m.y, m.z);
            slPos.setXYZ(i * 2 + 1, m.x, m.y, m.z - stretch);
          }
          slPos.needsUpdate = true;
        }
      }

      if (this.nebulaClouds) {
        for (const cl of this.nebulaClouds) {
          if (!cl.mesh.visible) continue;
          cl.spin += dt * cl.spinSpeed;
          cl.breathPhase = (cl.breathPhase + dt * 0.42) % (Math.PI * 2);
          cl.uniforms.uBreath.value = 0.90 + 0.14 * Math.sin(cl.breathPhase);
          cl.uniforms.uTint.value.x += (theme.veilTint[0] - cl.uniforms.uTint.value.x) * expDamp(4, dt);
          cl.uniforms.uTint.value.y += (theme.veilTint[1] - cl.uniforms.uTint.value.y) * expDamp(4, dt);
          cl.uniforms.uTint.value.z += (theme.veilTint[2] - cl.uniforms.uTint.value.z) * expDamp(4, dt);
          cl.mesh.lookAt(this.camera.position);
          cl.mesh.rotateZ(cl.spin);
        }
      }

      // Animate expanding 3D shockwave rings (star impacts, red error supernovas, firework fan-outs)
      for (const sw of this._shockPool) {
        if (!sw.active) continue;
        if (!this.paused) sw.elapsed += dt;
        const p = sw.elapsed / sw.duration;
        if (p >= 1) {
          sw.active = false;
          sw.mesh.visible = false;
        } else {
          const eased = 1 - Math.pow(1 - p, 2.4);
          sw.mesh.scale.setScalar(14 + eased * sw.maxScale);
          sw.mesh.lookAt(this.camera.position);
          sw.mat.opacity = (1 - p) * 0.90;
        }
      }

      // 4. Emit ambient call-rate pulses + time-compressed span comets + live wave pulses + embers + sparks
      const pPos = this.pulsePoints.geometry.attributes.position;
      const pCol = this.pulsePoints.geometry.attributes.aColor;
      const pSiz = this.pulsePoints.geometry.attributes.aSize;
      const sPos = this.pulseStreaks.geometry.attributes.position;
      const sCol = this.pulseStreaks.geometry.attributes.color;
      let pIdx = 0;
      let sIdx = 0;

      const emitPulse = (pt, tail, r, g, b, size) => {
        if (pIdx < this.maxPulses) {
          pPos.setXYZ(pIdx, pt.x, pt.y, pt.z);
          pCol.setXYZ(pIdx, r, g, b);
          pSiz.setX(pIdx, size);
          pIdx++;
        }
        if (sIdx < this.maxStreaks && tail) {
          sPos.setXYZ(sIdx * 2, pt.x, pt.y, pt.z);
          sPos.setXYZ(sIdx * 2 + 1, tail.x, tail.y, tail.z);
          sCol.setXYZ(sIdx * 2, r, g, b);
          sCol.setXYZ(sIdx * 2 + 1, r * 0.12, g * 0.12, b * 0.12);
          sIdx++;
        }
      };

      const tailSpan = Math.min(0.28, 0.095 * theme.trailMult);
      for (const ed of this.edgeMap.values()) {
        for (const ap of ed.ambientPulses) {
          if (!this.paused) ap.t = (ap.t + ed.speed * (this.visualMode === 'warp' ? 1.55 : 1.1) * dt) % 1;
          const tHead = ap.t;
          const tTail = Math.max(0, tHead - tailSpan);
          ed.curve.getPoint(tHead, this._tmpPt);
          ed.curve.getPoint(tTail, this._tmpTail);
          emitPulse(
            this._tmpPt,
            this._tmpTail,
            ed.tubeMat.color.r,
            ed.tubeMat.color.g,
            ed.tubeMat.color.b,
            5.8 + ed.tubeR * 1.55 + ed.excite * 4.5,
          );
        }
      }

      // Active time-compressed span comets + firework comets
      for (let i = this.comets.length - 1; i >= 0; i--) {
        const cm = this.comets[i];
        if (!this.paused) cm.t += cm.speed * dt;
        if (cm.t >= 1) {
          this._flareStar(cm.ed.edge.target, cm.isError ? 1.4 : 0.95, cm.isError);
          this.comets.splice(i, 1);
          continue;
        }
        const c = this._tmpCol.set(cm.colorHex);
        const tHead = cm.t;
        const tTail = Math.max(0, tHead - Math.min(0.32, 0.14 * theme.trailMult));
        cm.ed.curve.getPoint(tHead, this._tmpPt);
        cm.ed.curve.getPoint(tTail, this._tmpTail);
        emitPulse(this._tmpPt, this._tmpTail, c.r, c.g, c.b, cm.size);

        // Multi-bead Thought Stream / Warp Trail luminous tail particles
        if (pIdx < this.maxPulses - 2) {
          for (let k = 1; k <= 2; k++) {
            const tk = Math.max(0, tHead - k * 0.045 * theme.trailMult);
            cm.ed.curve.getPoint(tk, this._tmpTail);
            const fade = 1 - k * 0.32;
            pPos.setXYZ(pIdx, this._tmpTail.x, this._tmpTail.y, this._tmpTail.z);
            pCol.setXYZ(pIdx, c.r * fade, c.g * fade, c.b * fade);
            pSiz.setX(pIdx, cm.size * fade * 0.72);
            pIdx++;
          }
        }
      }

      for (const wd of waveDots) {
        const c = this._tmpCol.set(wd.color);
        const tHead = Math.max(0, Math.min(1, wd.t));
        const tTail = wd.forward ? Math.max(0, tHead - 0.18) : Math.min(1, tHead + 0.18);
        wd.ed.curve.getPoint(tHead, this._tmpPt);
        wd.ed.curve.getPoint(tTail, this._tmpTail);
        emitPulse(this._tmpPt, this._tmpTail, c.r, c.g, c.b, 14.0);
      }

      for (let i = this.embers.length - 1; i >= 0; i--) {
        const em = this.embers[i];
        if (!this.paused) {
          em.age += dt;
          em.x += em.vx * dt;
          em.y += em.vy * dt;
          em.z += em.vz * dt;
          em.vx *= 0.96;
          em.vy *= 0.96;
          em.vz *= 0.96;
        }
        if (em.age >= em.life) {
          this.embers.splice(i, 1);
          continue;
        }
        const f = 1 - em.age / em.life;
        if (pIdx < this.maxPulses) {
          pPos.setXYZ(pIdx, em.x, em.y, em.z);
          pCol.setXYZ(pIdx, em.r * f, em.g * f, em.b * f);
          pSiz.setX(pIdx, em.size * f);
          pIdx++;
        }
      }

      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        if (!this.paused) {
          sp.age += dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.z += sp.vz * dt;
          sp.vx *= 0.94;
          sp.vy *= 0.94;
          sp.vz *= 0.94;
        }
        if (sp.age >= sp.life) {
          this.sparks.splice(i, 1);
          continue;
        }
        const f = 1 - sp.age / sp.life;
        this._tmpPt.set(sp.x, sp.y, sp.z);
        this._tmpTail.set(sp.x - sp.vx * 0.048, sp.y - sp.vy * 0.048, sp.z - sp.vz * 0.048);
        emitPulse(this._tmpPt, this._tmpTail, sp.r * f, sp.g * f, sp.b * f, sp.size * f);
      }

      for (let i = pIdx; i < this.maxPulses; i++) pSiz.setX(i, 0);
      this.pulseStreaks.geometry.setDrawRange(0, sIdx * 2);
      pPos.needsUpdate = true;
      pCol.needsUpdate = true;
      pSiz.needsUpdate = true;
      sPos.needsUpdate = true;
      sCol.needsUpdate = true;
    }

    _project(worldVec) {
      const dist = worldVec.distanceTo(this.camera.position);
      this._tmpVec.copy(worldVec).project(this.camera);
      if (this._tmpVec.z > 1) return null;
      return {
        sx: (this._tmpVec.x * 0.5 + 0.5) * this.w,
        sy: (-this._tmpVec.y * 0.5 + 0.5) * this.h,
        dist,
      };
    }

    _measureTextCached(ctx, font, text) {
      const k = `${font}|${text}`;
      let w = this._textWidthCache.get(k);
      if (w === undefined) {
        ctx.font = font;
        w = ctx.measureText(text).width;
        if (this._textWidthCache.size > 400) this._textWidthCache.clear();
        this._textWidthCache.set(k, w);
      }
      return w;
    }

    _buildStarLabelSprite(st, title, sub, accentHex, isFocus, compact, dpr) {
      const c = st._labelCanvas || document.createElement('canvas');
      const titleFont = isFocus
        ? `800 ${compact ? 11 : 12.5}px JetBrains Mono, monospace`
        : `700 ${compact ? 10 : 11}px JetBrains Mono, monospace`;
      const subFont = `600 ${compact ? 8.5 : 9.5}px JetBrains Mono, monospace`;
      const sctx = c.getContext('2d');
      const tw = this._measureTextCached(sctx, titleFont, title);
      const sw = sub ? this._measureTextCached(sctx, subFont, sub) : 0;
      const bw = Math.ceil(Math.max(tw, sw) + 14);
      const bh = sub ? (compact ? 27 : 30) : 18;
      const pad = 3;
      const pxW = Math.round((bw + pad * 2) * dpr);
      const pxH = Math.round((bh + pad * 2) * dpr);
      if (c.width !== pxW || c.height !== pxH) {
        c.width = pxW;
        c.height = pxH;
      }
      st._labelCanvas = c;
      const exactW = pxW / dpr;
      const exactH = pxH / dpr;
      const snapPx = (v) => Math.round(v * dpr) / dpr;

      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, exactW, exactH);
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';
      sctx.lineJoin = 'round';

      // Clean in-globe outlined typography (no floating pill boxes!)
      const cx = snapPx(pad + bw * 0.5);
      sctx.font = titleFont;
      sctx.strokeStyle = 'rgba(2, 5, 14, 0.96)';
      sctx.lineWidth = 4.2;
      const ty = snapPx(sub ? pad + (compact ? 9 : 10.5) : pad + bh * 0.5);
      sctx.strokeText(title, cx, ty);
      sctx.fillStyle = '#ffffff';
      sctx.fillText(title, cx, ty);

      if (sub) {
        sctx.font = subFont;
        sctx.lineWidth = 3.6;
        const sy = snapPx(pad + (compact ? 20 : 22));
        sctx.strokeText(sub, cx, sy);
        sctx.fillStyle = accentHex;
        sctx.fillText(sub, cx, sy);
      }
      return { drawW: exactW, drawH: exactH, bw, bh };
    }

    // Crisp translucent HUD cockpit brackets for FLIGHT PATH mode
    _drawCockpitHud(ctx) {
      const cx = this.w * 0.5;
      const cy = this.h * 0.5;
      const r = Math.min(this.w, this.h) * 0.22;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-this._camRoll * 1.4);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1.25;
      // Left & right pitch brackets
      ctx.beginPath();
      ctx.arc(0, 0, r, -0.45, 0.45);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI - 0.45, Math.PI + 0.45);
      ctx.stroke();
      // Center crosshair ticks
      ctx.strokeStyle = 'rgba(94, 242, 192, 0.42)';
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-7, 0);
      ctx.moveTo(7, 0);
      ctx.lineTo(18, 0);
      ctx.moveTo(0, -14);
      ctx.lineTo(0, -6);
      ctx.moveTo(0, 6);
      ctx.lineTo(0, 14);
      ctx.stroke();
      ctx.restore();

      // Compact velocity + FOV telemetry readout top-right below status pill
      ctx.save();
      ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
      ctx.textAlign = 'right';
      ctx.fillText(`VEL ${Math.round(this._lastCamSpeed)} u/s · FOV ${Math.round(this._camFov)}°`, this.w - 16, 62);
      ctx.restore();
    }

    _drawHudOverlay() {
      const ctx = this.hudCtx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.w, this.h);

      const compact = this.w < 640;
      const dpr = this._hudDpr();
      const snapPx = (v) => Math.round(v * dpr) / dpr;
      const fovRad = (this.camera.fov * Math.PI) / 180;
      const pxPerUnitAt1 = this.h / (2 * Math.tan(fovRad / 2));

      const projected = [];
      for (const st of this.starMap.values()) {
        const pr = this._project(st.pos);
        if (!pr) continue;
        if (pr.sx < -90 || pr.sx > this.w + 90 || pr.sy < -90 || pr.sy > this.h + 90) continue;
        const screenR = Math.max(10, Math.min(92, (st.radius / Math.max(40, pr.dist)) * pxPerUnitAt1));
        projected.push({ star: st, sx: pr.sx, sy: pr.sy, dist: pr.dist, screenR });
      }
      this.projectedHud = projected;

      // 1. Subtle screen-space optical bloom discs for excited stars & Hero Orb (clamped so it NEVER washes out!)
      if (this._qualityStep === 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const it of projected) {
          const st = it.star;
          const boost = st.pulseExcite + st.hoverMix * 0.5 + st.errorFlash;
          if (boost < 0.25) continue;
          const rad = Math.min(62, it.screenR * (1.8 + boost * 0.55));
          const hex = st.errorFlash > 0.2 ? '#FF2A14' : errorRateColorHex(st.node.errorRatePct || 0);
          const g = ctx.createRadialGradient(it.sx, it.sy, 0, it.sx, it.sy, rad);
          g.addColorStop(0, `${hex}24`);
          g.addColorStop(0.5, `${hex}0e`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(it.sx, it.sy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        if (this.heroGroup.visible) {
          const hp = this._project(this.heroGroup.position);
          if (hp && hp.sx > -80 && hp.sx < this.w + 80 && hp.sy > -80 && hp.sy < this.h + 80) {
            const hRad = Math.max(22, Math.min(58, (14 / Math.max(60, hp.dist)) * pxPerUnitAt1));
            const hc = this.follow.heroColorHex || '#38BDF8';
            const g = ctx.createRadialGradient(hp.sx, hp.sy, 0, hp.sx, hp.sy, hRad);
            g.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
            g.addColorStop(0.38, `${hc}28`);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(hp.sx, hp.sy, hRad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 2. Circular 12-segment Sparkline Telemetry Rings around every star!
      ctx.save();
      for (const it of projected) {
        if (it.screenR < 11) continue;
        const st = it.star;
        const spark = st.node.sparkline;
        if (!Array.isArray(spark) || !spark.length) continue;
        const ringR = it.screenR + 7;
        const hex = st.errorFlash > 0.2 ? '#FF2A14' : errorRateColorHex(st.node.errorRatePct || 0);
        const alpha = Math.min(0.92, 0.34 + st.pulseExcite * 0.42 + st.hoverMix * 0.35);
        ctx.strokeStyle = hex;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = st.pulseExcite > 0.35 ? 2.1 : 1.5;
        const segCount = spark.length;
        const step = (Math.PI * 2) / segCount;
        for (let i = 0; i < segCount; i++) {
          const v = Math.max(0.12, Math.min(1, Number(spark[i]) || 0.15));
          const a = i * step - Math.PI * 0.5;
          const len = 3 + v * Math.min(12, it.screenR * 0.36);
          ctx.beginPath();
          ctx.moveTo(it.sx + Math.cos(a) * ringR, it.sy + Math.sin(a) * ringR);
          ctx.lineTo(it.sx + Math.cos(a) * (ringR + len), it.sy + Math.sin(a) * (ringR + len));
          ctx.stroke();
        }
      }
      ctx.restore();

      // 2b. Cross-world highlight rings, keyboard focus reticle, and alert crimson beacon
      const nowHud = performance.now();
      const hasLinked = this._linkedHighlightIds.size > 0 && nowHud < this._linkedHighlightUntil;
      if (hasLinked || this.kbdFocusedId || this._alertChoreo.active) {
        ctx.save();
        const pulse = 0.5 + 0.5 * Math.sin(nowHud * 0.008);
        for (const it of projected) {
          const id = it.star.id;
          if (this._alertChoreo.active && id === this._alertChoreo.toService) {
            ctx.strokeStyle = `rgba(244, 63, 94, ${0.55 + pulse * 0.4})`;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, it.screenR + 14 + pulse * 8, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (hasLinked && this._linkedHighlightIds.has(id)) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.48 + pulse * 0.42})`;
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, it.screenR + 12 + pulse * 6, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (this.kbdFocusedId === id) {
            ctx.strokeStyle = '#5EF2C0';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, it.screenR + 16, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        ctx.restore();
      }

      // 3. Cockpit HUD overlay in FLIGHT PATH mode
      if (this.visualMode === 'flight' && !compact) {
        this._drawCockpitHud(ctx);
      }

      // 4. perf-v10: priority-ordered pixel-snapped floating labels (req/s · p95 · err%) with smooth overlap fade
      const byPriority = [...projected].sort((a, b) => {
        const prio = (it) => {
          const id = it.star.id;
          if (id === this.hoveredId) return 12000;
          if (id === this.follow.activeStarId || id === this.follow.armedService) return 9500;
          if (id === this.selectedId) return 8000;
          if (it.star.pulseExcite > 0.15) return 5000 + it.star.pulseExcite * 500;
          if (id === 'ask-larry' || id === 'execute-tool' || id === 'graf-showcase') return 2500;
          return (it.star.node.reqPerSec || 0) * 1000 + it.screenR * 10 - it.dist * 0.15;
        };
        return prio(b) - prio(a);
      });

      const placed = [];
      const overlapTarget = new Map();
      const bottomSafe = 110;
      for (const it of byPriority) {
        const st = it.star;
        const n = st.node;
        const isFocus =
          st.id === this.hoveredId ||
          st.id === this.selectedId ||
          st.id === this.follow.activeStarId ||
          st.id === this.follow.armedService ||
          st.pulseExcite > 0.32;
        const title = n.label;
        const sub = fmtRate(n.reqPerSec, n.callsInWindow);
        const accentHex = st.errorFlash > 0.2 ? '#FF2A14' : errorRateColorHex(n.errorRatePct || 0);
        const key = `${title}|${sub}|${accentHex}|${isFocus ? 1 : 0}|${compact ? 1 : 0}|${dpr}`;
        if (st._labelKey !== key) {
          st._labelMetrics = this._buildStarLabelSprite(st, title, sub, accentHex, isFocus, compact, dpr);
          st._labelKey = key;
        }
        const m = st._labelMetrics;
        const topSafe = compact ? 54 : 44;
        const lx = Math.max(8, Math.min(this.w - m.drawW - 8, it.sx - m.drawW * 0.5));
        const ly = Math.max(topSafe, Math.min(this.h - m.drawH - 24, it.sy - m.drawH * 0.5));
        const box = { x: lx, y: ly, w: m.drawW, h: m.drawH };

        let targetAlpha = 1;
        if (!isFocus) {
          for (const prev of placed) {
            const ox = Math.min(box.x + box.w, prev.x + prev.w) - Math.max(box.x, prev.x);
            const oy = Math.min(box.y + box.h, prev.y + prev.h) - Math.max(box.y, prev.y);
            if (ox > 0 && oy > 0) {
              const frac = (ox * oy) / Math.max(1, box.w * box.h);
              if (frac > 0.08) targetAlpha = Math.min(targetAlpha, Math.max(0.12, 1 - frac * 1.95));
            }
          }
        }
        overlapTarget.set(st.id, { alpha: targetAlpha, lx, ly });
        placed.push(box);
      }

      const ordered = [...projected].sort((a, b) => b.dist - a.dist);
      const fadeStep = expDamp(9.0, this._smoothDt || 0.016);

      ctx.save();
      for (const it of ordered) {
        const st = it.star;
        const rec = overlapTarget.get(st.id);
        if (!rec || !st._labelCanvas || !st._labelMetrics) continue;
        st._labelOverlapAlpha = (st._labelOverlapAlpha ?? 1) + (rec.alpha - (st._labelOverlapAlpha ?? 1)) * fadeStep;
        ctx.globalAlpha = st._labelOverlapAlpha;
        const m = st._labelMetrics;
        ctx.drawImage(st._labelCanvas, snapPx(rec.lx), snapPx(rec.ly), m.drawW, m.drawH);
      }
      ctx.restore();
    }
  }

  window.ServiceGraphConstellation = ServiceGraphConstellation;
})();
