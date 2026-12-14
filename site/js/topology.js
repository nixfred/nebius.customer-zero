(function () {
  'use strict';

  /**
   * 3D NixNet Celestial Sphere v2 — IMAX-Grade Hardware-Accelerated WebGL Telemetry Universe.
   *
   * - Central molten Dyson Fusion Star: hex (custom 3D fBm GLSL plasma convection shader +
   *   4 animated 3D magnetic solar prominence loops + spinning volumetric coronal god-rays +
   *   twin counter-rotating plasma gyro rings + 2 vault sentinel moons + real PointLight)
   * - Live UniFi Dream Router 7 (UDR7) 3D Hyperspace Warp-Gate on the outer WAN edge:
   *   counter-rotating energy rings + animated GLSL swirling quantum vortex portal + live
   *   volumetric plasma beam feeding real-time WAN Mbps straight into hex!
   * - 15 procedural rotating 3D worlds in full 360° spherical shells (live morph to Galaxy Disk):
   *   dual counter-rotating cloud decks on gas giants, glowing night-side cyber-circuits on
   *   Proxmox worlds, custom GLSL Fresnel atmospheres, Cassini-gap rings, vertex-fading 3D
   *   comet trails, and orbiting mini-moons (5 LGTM+P moons on graf, 3 GPU moons on ai,
   *   1 LGMS sentinel moon on larry).
   * - Animated GLSL volumetric 3D plasma conduits linking top-bandwidth worlds & UDR7 to hex.
   * - 3-Axis Live Telemetry Physics: Size = live bandwidth; 3D Distance = live ICMP RTT ms;
   *   Orbital Speed, Axial Spin & Comet Wake = live CPU utilization (%).
   * - Autonomous "Director Tour" multi-shot camera choreography + 6 view presets (zero mouse
   *   drag or scroll hijacking; hover tooltips & click-planet deep dive remain active).
   */

  const GOLDEN_ANGLE = 2.39996323;

  /* ==========================================================================
     CUSTOM GLSL SHADERS (iOS Safari Metal + Desktop WebGL2 + SwiftShader Safe)
     ========================================================================== */

  const SUN_VERT = `
    varying vec3 vNormal;
    varying vec3 vPos;
    varying vec3 vViewDir;
    void main() {
      vPos = position;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const SUN_FRAG = `
    precision highp float;
    uniform float uTime;
    uniform float uPower;
    varying vec3 vNormal;
    varying vec3 vPos;
    varying vec3 vViewDir;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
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

    float fbm(vec3 p) {
      float v = 0.0;
      float a = 0.52;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = p * 2.05 + vec3(1.7, -1.3, 0.9);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec3 dir = normalize(vPos);
      float t = uTime * (0.3 + uPower * 0.45);
      float n1 = fbm(dir * 3.8 + vec3(t, -t * 0.6, t * 0.4));
      float n2 = fbm(dir * 7.6 - vec3(t * 0.7, t * 0.5, -t * 0.8) + n1 * 1.45);
      float plasma = clamp(n1 * 0.52 + n2 * 0.68, 0.0, 1.0);

      vec3 deep = vec3(0.42, 0.05, 0.0);
      vec3 flame = vec3(1.0, 0.36, 0.02);
      vec3 gold = vec3(1.0, 0.74, 0.22);
      vec3 hot = vec3(1.0, 0.98, 0.88);

      vec3 col = mix(deep, flame, smoothstep(0.16, 0.50, plasma));
      col = mix(col, gold, smoothstep(0.46, 0.76, plasma));
      col = mix(col, hot, smoothstep(0.74, 0.95, plasma + uPower * 0.14));

      float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
      float rim = pow(1.0 - ndotv, 2.1);
      col += vec3(1.0, 0.62, 0.16) * rim * (0.95 + uPower * 0.65);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const CORONA_RAY_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const CORONA_RAY_FRAG = `
    precision highp float;
    uniform float uTime;
    uniform float uPower;
    varying vec2 vUv;
    void main() {
      vec2 p = vUv - vec2(0.5);
      float r = length(p) * 2.0;
      if (r > 1.0) discard;
      float ang = atan(p.y, p.x);
      float rays1 = 0.5 + 0.5 * sin(ang * 14.0 + uTime * 0.55);
      float rays2 = 0.5 + 0.5 * sin(ang * 9.0 - uTime * 0.38 + 1.3);
      float rayField = pow(rays1 * 0.6 + rays2 * 0.4, 2.2);
      float coreGlow = exp(-r * 3.1);
      float rayFalloff = smoothstep(1.0, 0.14, r) * smoothstep(0.08, 0.32, r);
      float alpha = (coreGlow * 0.65 + rayFalloff * rayField * (0.28 + uPower * 0.26));
      vec3 col = mix(vec3(1.0, 0.36, 0.03), vec3(1.0, 0.86, 0.48), coreGlow + rayField * 0.35);
      gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
    }
  `;

  const PROMINENCE_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const PROMINENCE_FRAG = `
    precision highp float;
    uniform float uTime;
    uniform float uSpeed;
    uniform float uOpacity;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    varying vec2 vUv;
    void main() {
      float archFade = sin(vUv.x * 3.14159265);
      float wave1 = 0.5 + 0.5 * sin(vUv.x * 20.0 - uTime * uSpeed);
      float wave2 = 0.5 + 0.5 * sin(vUv.x * 36.0 - uTime * uSpeed * 1.65 + 2.1);
      float pulse = pow(wave1 * 0.65 + wave2 * 0.35, 1.8);
      vec3 col = mix(uColorA, uColorB, pulse);
      float alpha = archFade * (0.28 + pulse * 0.72) * uOpacity;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const PORTAL_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const PORTAL_FRAG = `
    precision highp float;
    uniform float uTime;
    uniform float uFlow;
    varying vec2 vUv;
    void main() {
      vec2 p = (vUv - vec2(0.5)) * 2.0;
      float r = length(p);
      if (r > 1.0) discard;
      float ang = atan(p.y, p.x);
      float swirl = sin(ang * 5.0 - r * 11.0 + uTime * (2.2 + uFlow * 4.5));
      float swirl2 = cos(ang * 3.0 + r * 8.0 - uTime * (1.5 + uFlow * 3.0));
      float energy = 0.5 + 0.5 * (swirl * 0.6 + swirl2 * 0.4);
      float rim = smoothstep(0.55, 0.96, r) * smoothstep(1.0, 0.92, r);
      float core = exp(-r * 2.8);
      vec3 cMint = vec3(0.37, 0.95, 0.75);
      vec3 cCyan = vec3(0.22, 0.74, 0.97);
      vec3 cViol = vec3(0.65, 0.55, 0.98);
      vec3 col = mix(cViol, cCyan, energy);
      col = mix(col, cMint, rim * 0.85 + core * 0.65);
      col += vec3(0.95, 1.0, 1.0) * core * 0.55;
      float alpha = clamp((0.35 + energy * 0.45) * smoothstep(1.0, 0.82, r) + rim * 0.7, 0.0, 0.92);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const ATMOS_VERT = `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const ATMOS_FRAG = `
    precision highp float;
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uPower;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
      float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
      gl_FragColor = vec4(uColor, rim * uIntensity);
    }
  `;

  const STAR_VERT = `
    uniform float uTime;
    attribute float aSize;
    attribute float aPhase;
    attribute vec3 aColor;
    varying vec3 vColor;
    varying float vTwinkle;
    void main() {
      vColor = aColor;
      vTwinkle = 0.68 + 0.32 * sin(uTime * 1.9 + aPhase);
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = clamp(aSize * (520.0 / max(80.0, -mvPos.z)), 1.8, 12.5);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const STAR_FRAG = `
    precision highp float;
    varying vec3 vColor;
    varying float vTwinkle;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float core = exp(-d * 9.5);
      float halo = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 2.4);
      vec3 col = mix(vColor, vec3(1.0, 1.0, 1.0), core * 0.78);
      float alpha = clamp((halo * 0.65 + core * 0.95) * vTwinkle, 0.0, 1.0);
      gl_FragColor = vec4(col, alpha * 0.92);
    }
  `;

  const PACKET_VERT = `
    attribute float aSize;
    attribute vec3 aColor;
    varying vec3 vColor;
    void main() {
      vColor = aColor;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize <= 0.01 ? 0.0 : clamp(aSize * (420.0 / max(75.0, -mvPos.z)), 2.8, 16.0);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const PACKET_FRAG = `
    precision highp float;
    varying vec3 vColor;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float core = exp(-d * 9.0);
      float halo = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 1.45);
      vec3 col = mix(vColor, vec3(1.0, 1.0, 1.0), core * 0.85);
      float alpha = clamp(halo * 0.82 + core * 0.95, 0.0, 1.0);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  /* Infinite-resolution GPU-baked 3D Deep-Space Nebula Sky-Dome (full 41-octave JWST/Hubble detail baked once on GPU -> 1 texture fetch/px at runtime!) */
  const BAKE_QUAD_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
    }
  `;

  const NEBULA_SKY_BAKE_FRAG = `
    precision highp float;
    varying vec2 vUv;

    float h31(vec3 p) {
      p = fract(p * 0.1031);
      p += dot(p, p.yzx + 33.33);
      return fract((p.x + p.y) * p.z);
    }

    // C2-smooth quintic 3D gradient-like value noise (zero voxel seams or blocky artifacts at 5K!)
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
      mat3 rot = mat3(
         0.00,  0.80,  0.60,
        -0.80,  0.36, -0.48,
        -0.60, -0.48,  0.64
      );
      for (int i = 0; i < 5; i++) {
        v += a * n3(p);
        p = rot * p * 2.04 + vec3(1.9, -1.4, 2.3);
        a *= 0.5;
      }
      return v;
    }

    float fbm7(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      mat3 rot = mat3(
         0.00,  0.80,  0.60,
        -0.80,  0.36, -0.48,
        -0.60, -0.48,  0.64
      );
      for (int i = 0; i < 7; i++) {
        v += a * n3(p);
        p = rot * p * 2.06 + vec3(1.7, -1.3, 2.1);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));

      // Tilted Galactic Milky Way band
      vec3 galAxis = normalize(vec3(0.26, 0.88, -0.39));
      float galLat = dot(d, galAxis);
      float band = exp(-galLat * galLat * 4.8);
      float coreGlow = exp(-galLat * galLat * 14.0);

      // Multi-scale domain-warped JWST/Hubble cosmic gas filaments (silky 41-octave detail!)
      vec3 q = vec3(
        fbm5(d * 2.4),
        fbm5(d * 2.4 + vec3(4.2, 0.0, -2.1)),
        fbm5(d * 2.4 + vec3(-3.1, 2.7, 0.0))
      );
      float nebA = fbm7(d * 3.8 + q * 2.05);
      float nebB = fbm7(d * 6.4 - q * 1.65 + vec3(2.4, -1.7, 3.1));
      float fineWisp = fbm5(d * 13.5 + q * 2.4 - vec3(1.3, 2.8, -0.9));

      float ridge = 1.0 - abs(nebB * 2.0 - 1.0);
      float filament = pow(clamp(ridge, 0.0, 1.0), 2.8);
      float microFilament = pow(clamp(1.0 - abs(fineWisp * 2.0 - 1.0), 0.0, 1.0), 3.4);

      // Sculpted dark molecular dust lanes & Bok pillars carved across the bright nebula core
      float dustRaw = fbm7(d * 5.2 + q * 1.35 + vec3(7.1, -4.3, 1.8));
      float dustMask = smoothstep(0.44, 0.76, dustRaw);
      float dustEdge = smoothstep(0.38, 0.50, dustRaw) * (1.0 - smoothstep(0.50, 0.64, dustRaw));
      float dustAbsorb = 1.0 - dustMask * (0.28 + band * 0.62);

      vec3 voidCol = vec3(0.008, 0.015, 0.036);
      vec3 cyanGas = vec3(0.05, 0.36, 0.64);
      vec3 mintGas = vec3(0.10, 0.60, 0.50);
      vec3 violetGas = vec3(0.32, 0.14, 0.64);
      vec3 amberGas = vec3(0.84, 0.36, 0.10);

      float cloudA = smoothstep(0.34, 0.84, nebA) * (0.34 + band * 0.96);
      float cloudV = smoothstep(0.42, 0.86, q.y) * (0.26 + band * 0.74);
      float cloudWarm = smoothstep(0.52, 0.88, nebA * q.x * 1.68) * (0.22 + band * 0.92);

      vec3 col = voidCol;
      col += cyanGas * cloudA * 0.44;
      col += mintGas * (filament * 0.75 + microFilament * 0.35) * cloudA * 0.52;
      col += violetGas * cloudV * 0.40;
      col += amberGas * cloudWarm * (0.45 + filament * 0.75) * 0.48;
      // Crisp ionized rim lighting along the edges of dark dust pillars
      col += vec3(0.42, 0.82, 1.0) * dustEdge * band * (0.32 + microFilament * 0.45) * 0.36;
      col += vec3(0.52, 0.76, 1.0) * coreGlow * filament * 0.16;
      col *= dustAbsorb;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  const NEBULA_SKY_RUNTIME_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const NEBULA_SKY_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb;
      float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(max(col + dither, 0.0), 1.0);
    }
  `;

  /* GPU-baked 6-octave Parallax Volumetric Nebula Cloud Curtains (premultiplied additive light on black) */
  const NEBULA_CLOUD_BAKE_FRAG = `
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
      f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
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
      for (int i = 0; i < 6; i++) {
        v += a * n2(p);
        p = rot * p * 2.06 + vec2(1.7, -2.1);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }
      float radial = pow(smoothstep(1.0, 0.08, r), 1.75);

      vec2 uv = p * 2.25 + vec2(uSeed * 3.7, -uSeed * 2.3);
      vec2 warp = vec2(fbm(uv), fbm(uv + vec2(0.0, 3.1)));
      float d1 = fbm(uv * 1.45 + warp * 1.65);
      float d2 = fbm(uv * 3.1 - warp * 1.25);
      float wisp = smoothstep(0.30, 0.85, d1 * 0.60 + d2 * 0.55);
      float ridge = pow(clamp(1.0 - abs(d2 * 2.0 - 1.0), 0.0, 1.0), 2.7);

      vec3 col = mix(uColorB, uColorA, clamp(d1 * 0.88 + ridge * 0.48, 0.0, 1.0));
      col += vec3(0.92, 0.97, 1.0) * ridge * wisp * 0.24;
      float alpha = clamp(radial * (wisp * 0.68 + ridge * 0.38) * uOpacity, 0.0, 0.52);
      gl_FragColor = vec4(col * alpha, 1.0);
    }
  `;

  const NEBULA_CLOUD_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const NEBULA_CLOUD_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    uniform float uBreath;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb * uBreath;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // perf-v10: lighter 3/4-octave sky bake shader for small screens / phones (desktop keeps full 41-octave bake)
  const NEBULA_SKY_BAKE_LITE_FRAG = `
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
        p = rot * p * 2.04 + vec3(1.9, -1.4, 2.3);
        a *= 0.5;
      }
      return v;
    }

    float fbm4(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      mat3 rot = mat3(0.0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
      for (int i = 0; i < 4; i++) {
        v += a * n3(p);
        p = rot * p * 2.06 + vec3(1.7, -1.3, 2.1);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));

      vec3 galAxis = normalize(vec3(0.26, 0.88, -0.39));
      float galLat = dot(d, galAxis);
      float band = exp(-galLat * galLat * 4.8);
      float coreGlow = exp(-galLat * galLat * 14.0);

      vec3 q = vec3(
        fbm3(d * 2.4),
        fbm3(d * 2.4 + vec3(4.2, 0.0, -2.1)),
        fbm3(d * 2.4 + vec3(-3.1, 2.7, 0.0))
      );
      float nebA = fbm4(d * 3.8 + q * 2.05);
      float nebB = fbm4(d * 6.2 - q * 1.6 + vec3(2.4, -1.7, 3.1));
      float ridge = 1.0 - abs(nebB * 2.0 - 1.0);
      float filament = pow(clamp(ridge, 0.0, 1.0), 2.7);
      float dustRaw = fbm4(d * 5.2 + q * 1.35 + vec3(7.1, -4.3, 1.8));
      float dustMask = smoothstep(0.44, 0.76, dustRaw);
      float dustEdge = smoothstep(0.38, 0.50, dustRaw) * (1.0 - smoothstep(0.50, 0.64, dustRaw));
      float dustAbsorb = 1.0 - dustMask * (0.28 + band * 0.62);

      vec3 col = vec3(0.008, 0.015, 0.036);
      float cloudA = smoothstep(0.34, 0.84, nebA) * (0.34 + band * 0.96);
      float cloudV = smoothstep(0.42, 0.86, q.y) * (0.26 + band * 0.74);
      float cloudWarm = smoothstep(0.52, 0.88, nebA * q.x * 1.68) * (0.22 + band * 0.92);
      col += vec3(0.05, 0.36, 0.64) * cloudA * 0.44;
      col += vec3(0.10, 0.60, 0.50) * filament * cloudA * 0.54;
      col += vec3(0.32, 0.14, 0.64) * cloudV * 0.40;
      col += vec3(0.84, 0.36, 0.10) * cloudWarm * (0.45 + filament * 0.75) * 0.48;
      col += vec3(0.42, 0.82, 1.0) * dustEdge * band * 0.36;
      col += vec3(0.52, 0.76, 1.0) * coreGlow * filament * 0.16;
      col *= dustAbsorb;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  // perf-v10: lighter 4-octave parallax curtain bake for small screens
  const NEBULA_CLOUD_BAKE_LITE_FRAG = `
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

    float fbm4(vec2 p) {
      float v = 0.0;
      float a = 0.52;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) {
        v += a * n2(p);
        p = rot * p * 2.06 + vec2(1.7, -2.1);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }
      float radial = pow(smoothstep(1.0, 0.08, r), 1.75);
      vec2 uv = p * 2.25 + vec2(uSeed * 3.7, -uSeed * 2.3);
      vec2 warp = vec2(fbm4(uv), fbm4(uv + vec2(0.0, 3.1)));
      float d1 = fbm4(uv * 1.45 + warp * 1.55);
      float d2 = fbm4(uv * 2.9 - warp * 1.15);
      float wisp = smoothstep(0.30, 0.85, d1 * 0.60 + d2 * 0.55);
      float ridge = pow(clamp(1.0 - abs(d2 * 2.0 - 1.0), 0.0, 1.0), 2.6);
      vec3 col = mix(uColorB, uColorA, clamp(d1 * 0.88 + ridge * 0.48, 0.0, 1.0));
      col += vec3(0.92, 0.97, 1.0) * ridge * wisp * 0.24;
      float alpha = clamp(radial * (wisp * 0.68 + ridge * 0.38) * uOpacity, 0.0, 0.52);
      gl_FragColor = vec4(col * alpha, 1.0);
    }
  `;

  const GL_DYNAMIC_DRAW = 35048;
  const WRAP_REPEAT = 1000;
  const WRAP_CLAMP = 1001;
  const expDamp = (rate, dt) => 1 - Math.exp(-rate * dt);

  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  /**
   * Procedural equirectangular planetary diffuse + night-side emissive + wispy cloud textures.
   */
  // perf-v10: support texScale=1 (512x256) on small screens while keeping 1024x512 on desktop
  function createPlanetTextures(THREE, id, tier, accentHex, maxAniso = 4, texScale = 2) {
    const rand = seededRand(hashString(id) + 17);
    const w = 512;
    const h = 256;
    const sc = texScale === 1 ? 1 : 2;

    const diffC = document.createElement('canvas');
    diffC.width = w * sc;
    diffC.height = h * sc;
    const dctx = diffC.getContext('2d');
    dctx.scale(sc, sc);

    const emisC = document.createElement('canvas');
    emisC.width = w * sc;
    emisC.height = h * sc;
    const ectx = emisC.getContext('2d');
    ectx.scale(sc, sc);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Procedural 3D topographic relief / storm-band bump map (1024x512 desktop, 512x256 phone)
    const bumpC = document.createElement('canvas');
    bumpC.width = w * sc;
    bumpC.height = h * sc;
    const bctx = bumpC.getContext('2d');
    bctx.scale(sc, sc);
    bctx.fillStyle = '#707070';
    bctx.fillRect(0, 0, w, h);
    for (let k = 0; k < 96; k++) {
      const bx = rand() * w;
      const by = 14 + rand() * (h - 28);
      const rx = tier === 'workstation' || id === 'larry' ? 20 + rand() * 64 : 6 + rand() * 30;
      const ry = tier === 'workstation' || id === 'larry' ? 2.5 + rand() * 9 : 6 + rand() * 22;
      const bright = k % 2 === 0 ? 242 : 26;
      const bg = bctx.createRadialGradient(bx, by, 0.8, bx, by, rx);
      bg.addColorStop(0, `rgba(${bright},${bright},${bright},0.82)`);
      bg.addColorStop(0.65, `rgba(${bright},${bright},${bright},0.22)`);
      bg.addColorStop(1, 'rgba(112,112,112,0)');
      bctx.fillStyle = bg;
      bctx.beginPath();
      bctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2);
      bctx.fill();
    }

    const baseCol = new THREE.Color(accentHex || '#5EF2C0');
    const darkCol = baseCol.clone().multiplyScalar(0.18);
    const midCol = baseCol.clone().multiplyScalar(0.64);
    const hiCol = baseCol.clone().lerp(new THREE.Color('#ffffff'), 0.46);
    const toCss = (c, a = 1) => `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;

    if (tier === 'workstation' || id === 'larry') {
      const bg = dctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, toCss(hiCol));
      bg.addColorStop(0.18, toCss(midCol));
      bg.addColorStop(0.5, toCss(darkCol));
      bg.addColorStop(0.82, toCss(midCol));
      bg.addColorStop(1, toCss(hiCol));
      dctx.fillStyle = bg;
      dctx.fillRect(0, 0, w, h);

      for (let b = 0; b < 26; b++) {
        const y = rand() * h;
        const bh = 4 + rand() * 16;
        const c = b % 3 === 0 ? hiCol : b % 2 === 0 ? baseCol : darkCol;
        dctx.fillStyle = toCss(c, 0.28 + rand() * 0.44);
        dctx.beginPath();
        dctx.moveTo(0, y);
        const amp = 2 + rand() * 6;
        const freq = 1 + Math.floor(rand() * 3);
        const phase = rand() * Math.PI * 2;
        for (let x = 0; x <= w; x += 16) {
          dctx.lineTo(x, y + Math.sin((x / w) * Math.PI * 2 * freq + phase) * amp);
        }
        for (let x = w; x >= 0; x -= 16) {
          dctx.lineTo(x, y + bh + Math.sin((x / w) * Math.PI * 2 * freq + phase + 0.5) * amp);
        }
        dctx.closePath();
        dctx.fill();
      }

      for (let s = 0; s < 6; s++) {
        const sx = rand() * w;
        const sy = 38 + rand() * (h - 76);
        const rx = 14 + rand() * 26;
        const ry = 7 + rand() * 11;
        const sg = dctx.createRadialGradient(sx, sy, 1, sx, sy, rx);
        sg.addColorStop(0, toCss(hiCol, 0.85));
        sg.addColorStop(0.55, toCss(baseCol, 0.35));
        sg.addColorStop(1, toCss(baseCol, 0));
        dctx.fillStyle = sg;
        dctx.beginPath();
        dctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
        dctx.fill();
      }

      const aurTop = ectx.createLinearGradient(0, 0, 0, 44);
      aurTop.addColorStop(0, toCss(baseCol, 0.72));
      aurTop.addColorStop(1, 'rgba(0,0,0,0)');
      ectx.fillStyle = aurTop;
      ectx.fillRect(0, 0, w, 44);
      const aurBot = ectx.createLinearGradient(0, h, 0, h - 44);
      aurBot.addColorStop(0, toCss(baseCol, 0.72));
      aurBot.addColorStop(1, 'rgba(0,0,0,0)');
      ectx.fillStyle = aurBot;
      ectx.fillRect(0, h - 44, w, 44);
    } else if (tier === 'hex-guest') {
      dctx.fillStyle = toCss(darkCol.clone().multiplyScalar(0.72));
      dctx.fillRect(0, 0, w, h);

      for (let c = 0; c < 42; c++) {
        const cx = rand() * w;
        const cy = 22 + rand() * (h - 44);
        const rad = 14 + rand() * 44;
        const cg = dctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        cg.addColorStop(0, toCss(c % 3 === 0 ? hiCol : midCol, 0.76));
        cg.addColorStop(0.6, toCss(baseCol, 0.26));
        cg.addColorStop(1, toCss(darkCol, 0));
        dctx.fillStyle = cg;
        dctx.beginPath();
        dctx.arc(cx, cy, rad, 0, Math.PI * 2);
        dctx.fill();
      }

      ectx.strokeStyle = toCss(baseCol, 0.8);
      ectx.lineWidth = 1.7;
      for (let g = 0; g < 18; g++) {
        const y = 30 + rand() * (h - 60);
        const x0 = rand() * w;
        const len = 36 + rand() * 110;
        ectx.beginPath();
        ectx.moveTo(x0, y);
        ectx.lineTo(x0 + len * 0.55, y);
        ectx.lineTo(x0 + len * 0.7, y + (rand() > 0.5 ? 14 : -14));
        ectx.lineTo(x0 + len, y + (rand() > 0.5 ? 14 : -14));
        ectx.stroke();
      }
      for (let p = 0; p < 60; p++) {
        ectx.fillStyle = toCss(p % 3 === 0 ? hiCol : baseCol, 0.68 + rand() * 0.32);
        ectx.beginPath();
        ectx.arc(rand() * w, 24 + rand() * (h - 48), 1.2 + rand() * 2.2, 0, Math.PI * 2);
        ectx.fill();
      }
    } else {
      dctx.fillStyle = toCss(darkCol);
      dctx.fillRect(0, 0, w, h);

      for (let m = 0; m < 38; m++) {
        const mx = rand() * w;
        const my = rand() * h;
        const mr = 18 + rand() * 52;
        const mg = dctx.createRadialGradient(mx, my, 2, mx, my, mr);
        mg.addColorStop(0, toCss(m % 4 === 0 ? hiCol : baseCol, 0.72));
        mg.addColorStop(0.5, toCss(midCol, 0.32));
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        dctx.fillStyle = mg;
        dctx.beginPath();
        dctx.ellipse(mx, my, mr * 1.4, mr * 0.65, rand() * Math.PI, 0, Math.PI * 2);
        dctx.fill();
      }
      ectx.strokeStyle = toCss(hiCol, 0.62);
      ectx.lineWidth = 1.5;
      for (let v = 0; v < 15; v++) {
        ectx.beginPath();
        let x = rand() * w;
        let y = 24 + rand() * (h - 48);
        ectx.moveTo(x, y);
        for (let step = 0; step < 4; step++) {
          x += 16 + rand() * 28;
          y += (rand() - 0.5) * 26;
          ectx.lineTo(x, y);
        }
        ectx.stroke();
      }
    }

    const diffTex = new THREE.CanvasTexture(diffC);
    diffTex.colorSpace = THREE.SRGBColorSpace;
    diffTex.anisotropy = maxAniso;
    const emisTex = new THREE.CanvasTexture(emisC);
    emisTex.colorSpace = THREE.SRGBColorSpace;
    emisTex.anisotropy = maxAniso;
    const bumpTex = new THREE.CanvasTexture(bumpC);
    bumpTex.anisotropy = maxAniso;
    return { map: diffTex, emissiveMap: emisTex, bumpMap: bumpTex };
  }

  // perf-v10: support 512x256 cloud deck on small screens (1024x512 desktop unchanged)
  function createCloudDeckTexture(THREE, seed, maxAniso = 4, texScale = 2) {
    const rand = seededRand(seed);
    const sc = texScale === 1 ? 0.5 : 1;
    const c = document.createElement('canvas');
    c.width = Math.round(1024 * sc);
    c.height = Math.round(512 * sc);
    const ctx = c.getContext('2d');
    ctx.scale(sc, sc);
    ctx.clearRect(0, 0, 1024, 512);
    // High-resolution 1024x512 swirling atmospheric cloud bands + fine cirrus tendrils!
    for (let i = 0; i < 96; i++) {
      const x = rand() * 1024;
      const y = 36 + rand() * 440;
      const rx = 34 + rand() * 150;
      const ry = 5 + rand() * 24;
      const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
      g.addColorStop(0, `rgba(255,255,255,${(0.28 + rand() * 0.24).toFixed(2)})`);
      g.addColorStop(0.45, 'rgba(214,242,255,0.16)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }
    // Fine sheared cyclone wisps for razor-sharp fullscreen close-ups
    ctx.lineCap = 'round';
    for (let s = 0; s < 54; s++) {
      const sx = rand() * 1024;
      const sy = 44 + rand() * 424;
      const len = 45 + rand() * 140;
      const amp = 4 + rand() * 14;
      ctx.strokeStyle = `rgba(235, 248, 255, ${(0.14 + rand() * 0.22).toFixed(2)})`;
      ctx.lineWidth = 1.2 + rand() * 2.6;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(sx + len * 0.33, sy - amp, sx + len * 0.66, sy + amp, sx + len, sy);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  // perf-v10: support 512x16 ring texture on small screens (1024x32 desktop unchanged)
  function createRingTexture(THREE, hexColor, maxAniso = 4, texScale = 2) {
    const sc = texScale === 1 ? 0.5 : 1;
    const c = document.createElement('canvas');
    c.width = Math.round(1024 * sc);
    c.height = Math.round(32 * sc);
    const ctx = c.getContext('2d');
    ctx.scale(sc, sc);
    const col = new THREE.Color(hexColor);
    const rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`;
    const grad = ctx.createLinearGradient(0, 0, 1024, 0);
    grad.addColorStop(0.0, `rgba(${rgb}, 0)`);
    grad.addColorStop(0.12, `rgba(${rgb}, 0.52)`);
    grad.addColorStop(0.24, `rgba(255,255,255, 0.72)`);
    grad.addColorStop(0.32, `rgba(${rgb}, 0.42)`);
    grad.addColorStop(0.45, `rgba(${rgb}, 0.66)`);
    grad.addColorStop(0.52, `rgba(${rgb}, 0.03)`);
    grad.addColorStop(0.58, `rgba(255,255,255, 0.82)`);
    grad.addColorStop(0.70, `rgba(${rgb}, 0.56)`);
    grad.addColorStop(0.80, `rgba(${rgb}, 0.14)`);
    grad.addColorStop(0.86, `rgba(${rgb}, 0.44)`);
    grad.addColorStop(1.0, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 32);
    // Crisp Saturn-style micro-ringlets
    for (let x = 80; x < 960; x += 7) {
      const a = 0.08 + ((x * 13) % 19) * 0.014;
      ctx.fillStyle = x % 21 === 0 ? `rgba(255,255,255,${a.toFixed(2)})` : `rgba(0,0,0,${(a * 0.75).toFixed(2)})`;
      ctx.fillRect(x, 0, 2, 32);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  }

  class TopologyConstellation {
    constructor(canvas, tooltipEl, onSelectHost) {
      this.canvas = canvas;
      this.hudCanvas = document.getElementById('topology-hud-canvas');
      this.hudCtx = this.hudCanvas ? this.hudCanvas.getContext('2d') : null;
      this.tooltip = tooltipEl;
      this.onSelectHost = onSelectHost;

      this.nodes = [];
      this.planets = new Map();
      this.packets = [];
      this.ripples = [];
      this.meteors = [];
      this.conduits = [];
      this.projectedHud = [];

      this.reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.tierFilter = 'all';
      this.flowFilter = 'both';
      this.hoveredId = null;
      this.kbdFocusedId = null;
      this._linkedHostIds = new Set();
      this._linkedHostUntil = 0;
      this._alertChoreo = { active: false, simulated: false, hostId: 'graf', ruleName: '', until: 0 };
      this._presence = { viewers: 1, asksLast5m: 0 };
      this.followTopBw = false;
      this.orbitsPaused = this.reducedMotion;
      this.layoutMode = 'sphere'; // 'sphere' | 'disk'

      this.hexPowerW = 120;
      this.hexGpuTempC = 65;
      this.topBwNode = null;
      this.topCpuNode = null;
      this.unifi = null;
      this.matrixEdges = [];
      this.outwardPackets = [];
      this.inViewport = true;
      this.raf = 0;
      this.directorShotIdx = 0;
      this.directorShotLabel = 'CELESTIAL SPHERE';

      this.w = 900;
      this.h = 720;
      this._startTime = performance.now();
      this.lastTime = this._startTime;
      this._smoothDt = 1 / 60;
      this.simTime = 0;
      this._smoothMaxBw = 250000;
      this._topBwStreakId = null;
      this._topBwStreakCount = 0;
      this.topConduitIds = new Set(['graf']);
      this._textWidthCache = new Map();
      // perf-v10: adaptive quality guard state (0=full, 1=half curtains, 2=0 curtains, 3=dpr 0.80, 4=dpr 0.65)
      this._qualityStep = 0;
      this._dprScale = 1.0;
      this._avgFrameMs = 16.6;
      this._perfSampleCount = 0;
      this._lastQualityAdjustMs = 0;
      this._lastHudBadgeSyncMs = 0;
      this._headPt = { x: 0, y: 0, z: 0 };
      this._tailPt = { x: 0, y: 0, z: 0 };

      // Smooth 3D Spherical Camera with autonomous Director Tour choreography
      this.cam = {
        yaw: 0.48,
        pitch: 0.34,
        dist: 820,
        targetYaw: 0.48,
        targetPitch: 0.34,
        targetDist: 820,
        focus: null,
        targetFocus: null,
        autoPilot: !this.reducedMotion,
        preset: 'director',
      };

      this.THREE = window.THREE;
      this.webglReady = false;
      if (this.THREE) {
        try {
          this._initThree();
          this.webglReady = true;
        } catch (err) {
          console.error('[topology] WebGL init failed:', err);
        }
      }

      this._initHudBindings();
      this._bindEvents();
      this._resize();
      if (this.reducedMotion) {
        const pauseOrbBtn = document.getElementById('topo-orbit-pause');
        if (pauseOrbBtn) {
          pauseOrbBtn.classList.add('active');
          pauseOrbBtn.setAttribute('aria-pressed', 'true');
          pauseOrbBtn.textContent = 'Resume Orbits';
        }
        this._syncHudBadges();
      }
      // perf-v10: pause rAF immediately when canvas scrolls offscreen or tab becomes hidden
      if ('IntersectionObserver' in window) {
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
      this._ensureLoop();
    }

    _initThree() {
      const THREE = this.THREE;
      this.cam.focus = new THREE.Vector3(0, 0, 0);
      this.cam.targetFocus = new THREE.Vector3(0, 0, 0);
      this.raycaster = new THREE.Raycaster();
      this.pointerNdc = new THREE.Vector2();
      this._tmpVec = new THREE.Vector3();
      this._tmpMid = new THREE.Vector3();

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
      this._gpuProfile = this._detectGpuProfile();
      this.renderer.setPixelRatio(this._effectiveDpr());
      this.maxAnisotropy = Math.min(8, this.renderer.capabilities?.getMaxAnisotropy?.() || 4);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.35;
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

      // perf-v10: lower sphere segments on small screens while keeping full 64x64 / 48x48 on desktop
      const lite = Boolean(this._gpuProfile?.isSmallScreen);
      const pSeg = lite ? 32 : 64;
      const cSeg = lite ? 24 : 48;
      const aSeg = lite ? 20 : 28;
      const oSeg = lite ? 64 : 96;
      this._sharedUnitSphere = new THREE.SphereGeometry(1, pSeg, pSeg);
      this._sharedCloudSphere = new THREE.SphereGeometry(1.045, cSeg, cSeg);
      this._sharedAtmosSphere = new THREE.SphereGeometry(1.27, aSeg, aSeg);
      this._sharedPulseRingGeo = new THREE.RingGeometry(1.22, 1.27, lite ? 32 : 48);
      this._sharedMoonSphere = new THREE.SphereGeometry(0.11, lite ? 10 : 14, lite ? 10 : 14);
      this._sharedRippleRingGeo = new THREE.RingGeometry(0.9, 1.0, lite ? 28 : 40);
      const unitOrbitPts = [];
      for (let i = 0; i < oSeg; i++) {
        const a = (i / oSeg) * Math.PI * 2;
        unitOrbitPts.push(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
      }
      this._sharedOrbitCircleGeo = new THREE.BufferGeometry().setFromPoints(unitOrbitPts);

      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x040712, 0.00018);

      this.camera = new THREE.PerspectiveCamera(46, 16 / 9, 2, 4800);

      // Dramatic NASA-grade 3D PBR planetary lighting: deep shadow terminator + bright solar illumination + specular rim!
      this.scene.add(new THREE.AmbientLight(0x162442, 0.26));
      this.scene.add(new THREE.HemisphereLight(0x88ccff, 0x050814, 0.36));
      const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.55);
      keyLight.position.set(-280, 360, 420);
      this.scene.add(keyLight);
      const rimBack = new THREE.DirectionalLight(0x4fc3f7, 1.15);
      rimBack.position.set(340, -190, -340);
      this.scene.add(rimBack);
      this.sunLight = new THREE.PointLight(0xffb866, 13.5, 2800, 0.08);
      this.sunLight.position.set(0, 0, 0);
      this.scene.add(this.sunLight);

      this.cosmosGroup = new THREE.Group();
      this.astrolabeGroup = new THREE.Group();
      this.orbitsGroup = new THREE.Group();
      this.linksGroup = new THREE.Group();
      this.conduitsGroup = new THREE.Group();
      this.planetsGroup = new THREE.Group();
      this.ripplesGroup = new THREE.Group();
      this.scene.add(this.cosmosGroup);
      this.scene.add(this.astrolabeGroup);
      this.scene.add(this.orbitsGroup);
      this.scene.add(this.linksGroup);
      this.scene.add(this.conduitsGroup);
      this.scene.add(this.planetsGroup);
      this.scene.add(this.ripplesGroup);

      this._buildDeepSpaceStarfield();
      this._buildDataDustBelt();
      this._buildVolumetricNebulae();
      this._buildShootingMeteors();
      this._buildGeodesicLatencyShells();
      this._buildPeerMatrix();
      this._buildPacketCloud();
      this._buildHexSun();
      this._buildUnifiWarpGate();
      this._buildOutwardInternetStreams();
    }

    // perf-v10: classify small screens and mobile devices for tiered asset budgets and 1.5x DPR cap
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

    // perf-v10: cap WebGL pixel ratio at 1.5 on mobile / small screens, 2.0 on desktop
    _nativeDpr() {
      const raw = window.devicePixelRatio || 1;
      const cap = this._gpuProfile?.isSmallScreen || window.innerWidth <= 680 ? 1.5 : 2;
      return Math.min(raw, cap);
    }

    // perf-v10: render 2D HUD planet labels at true display DPR (up to 3x) independent of WebGL 3D cap
    _hudDpr() {
      return Math.min(window.devicePixelRatio || 1, 3);
    }

    // perf-v10: allow adaptive quality guard to step down to 0.60x on weak GPUs when frame time > 40ms
    _effectiveDpr() {
      const native = this._nativeDpr();
      return Math.max(0.6, Math.min(native, Math.round(native * this._dprScale * 20) / 20));
    }

    /**
     * Bakes an expensive procedural GLSL fragment shader ONCE onto a high-res CanvasTexture
     * using this renderer's own GPU context (zero extra WebGL contexts, zero visual quality loss).
     */
    _bakeShaderToTexture(width, height, fragmentShader, uniforms, wrapS = WRAP_CLAMP, wrapT = WRAP_CLAMP) {
      const THREE = this.THREE;
      const bakeScene = new THREE.Scene();
      const quadGeo = new THREE.PlaneGeometry(1, 1);
      const quadMat = new THREE.ShaderMaterial({
        uniforms: uniforms || {},
        vertexShader: BAKE_QUAD_VERT,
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
      const outCtx = outCanvas.getContext('2d');
      outCtx.drawImage(this.canvas, 0, 0, width, height);

      quadGeo.dispose();
      quadMat.dispose();

      const tex = new THREE.CanvasTexture(outCanvas);
      tex.wrapS = wrapS;
      tex.wrapT = wrapT;
      tex.anisotropy = this.maxAnisotropy;
      tex.needsUpdate = true;
      return tex;
    }

    _buildDeepSpaceStarfield() {
      const THREE = this.THREE;
      // perf-v10: 1400 stars on small screens, full 3600 on desktop
      const count = this._gpuProfile?.isSmallScreen ? 1400 : 3600;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const phases = new Float32Array(count);
      const palette = [
        new THREE.Color('#e3eeff'),
        new THREE.Color('#9cc4ff'),
        new THREE.Color('#ffd39e'),
        new THREE.Color('#7ff7d4'),
        new THREE.Color('#cbb6ff'),
      ];
      const rand = seededRand(42069);

      for (let i = 0; i < count; i++) {
        const u = rand();
        const v = rand();
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const r = 680 + rand() * 1550;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        const col = palette[Math.floor(rand() * palette.length)];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
        sizes[i] = 2.4 + Math.pow(rand(), 2.1) * 7.4;
        phases[i] = rand() * Math.PI * 2;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
      geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));

      this.starUniforms = { uTime: { value: 0 } };
      const mat = new THREE.ShaderMaterial({
        uniforms: this.starUniforms,
        vertexShader: STAR_VERT,
        fragmentShader: STAR_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.starField = new THREE.Points(geo, mat);
      this.cosmosGroup.add(this.starField);
    }

    /**
     * Rotating 3D volumetric belt of 900 sparkling micro-data dust particles floating
     * between the LAN and WAN latency shells for rich cosmic depth.
     */
    _buildDataDustBelt() {
      const THREE = this.THREE;
      // perf-v10: 360 dust particles on small screens, full 900 on desktop
      const count = this._gpuProfile?.isSmallScreen ? 360 : 900;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const phases = new Float32Array(count);
      const rand = seededRand(90210);
      const cMint = new THREE.Color('#5EF2C0');
      const cCyan = new THREE.Color('#38BDF8');
      const cViol = new THREE.Color('#A78BFA');
      const cFlame = new THREE.Color('#FF8A2B');

      for (let i = 0; i < count; i++) {
        const ang = rand() * Math.PI * 2;
        const r = 174 + rand() * 170;
        const elev = (rand() - 0.5) * 1.1;
        positions[i * 3] = Math.cos(ang) * Math.cos(elev) * r;
        positions[i * 3 + 1] = Math.sin(elev) * r * 0.65;
        positions[i * 3 + 2] = Math.sin(ang) * Math.cos(elev) * r;

        const c = i % 9 === 0 ? cFlame : i % 3 === 0 ? cMint : i % 2 === 0 ? cCyan : cViol;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        sizes[i] = 1.4 + rand() * 2.4;
        phases[i] = rand() * Math.PI * 2;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
      geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));

      const mat = new THREE.ShaderMaterial({
        uniforms: this.starUniforms,
        vertexShader: STAR_VERT,
        fragmentShader: STAR_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.dustBelt = new THREE.Points(geo, mat);
      this.cosmosGroup.add(this.dustBelt);
    }

    /**
     * Full 41-octave JWST/Hubble procedural 3D Nebula Sky-Dome + 6 parallax 6-octave cloud curtains,
     * GPU-baked ONCE at full high resolution (up to 4096x2048 sky + 1024x1024 clouds) so runtime
     * renders 100% identical cosmic filaments at ~1 texture lookup/px on every GPU (Intel/AMD/NVIDIA/Apple).
     */
    _buildVolumetricNebulae() {
      const THREE = this.THREE;
      const gp = this._gpuProfile || { maxTex: 2048, isSoftware: false, isMobile: false, isSmallScreen: false };
      // perf-v10: small screens use fewer noise octaves, lower-res sky render target, and 2 parallax curtains (desktop unchanged!)
      const lite = Boolean(gp.isSmallScreen);
      const skyW = lite ? (gp.isSoftware ? 512 : 1024) : gp.isSoftware ? 1024 : gp.maxTex < 4096 ? 2048 : 4096;
      const skyH = skyW / 2;
      const cloudSz = lite ? 384 : gp.isSoftware ? 512 : 1024;
      const skyFrag = lite ? NEBULA_SKY_BAKE_LITE_FRAG : NEBULA_SKY_BAKE_FRAG;
      const cloudFrag = lite ? NEBULA_CLOUD_BAKE_LITE_FRAG : NEBULA_CLOUD_BAKE_FRAG;

      const skyTex = this._bakeShaderToTexture(skyW, skyH, skyFrag, {}, WRAP_REPEAT, WRAP_CLAMP);
      const skyMat = new THREE.ShaderMaterial({
        uniforms: { uMap: { value: skyTex } },
        vertexShader: NEBULA_SKY_RUNTIME_VERT,
        fragmentShader: NEBULA_SKY_RUNTIME_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      });
      this.nebulaSkyDome = new THREE.Mesh(new THREE.SphereGeometry(2400, lite ? 32 : 64, lite ? 24 : 48), skyMat);
      this.cosmosGroup.add(this.nebulaSkyDome);

      // 6 Mid-deep 3D parallax volumetric nebula curtains on desktop, 2 primary curtains on small screens (perf-v10)
      this.nebulaClouds = [];
      const allCloudDefs = [
        { pos: [-780, 320, -820], scale: 960, seed: 1.3, cA: '#5EF2C0', cB: '#1d4ed8', op: 0.34, spin: 0.011 },
        { pos: [840, -260, -760], scale: 1020, seed: 2.7, cA: '#a78bfa', cB: '#312e81', op: 0.36, spin: -0.009 },
        { pos: [240, 560, 880], scale: 920, seed: 4.1, cA: '#ff8a2b', cB: '#6d28d9', op: 0.28, spin: 0.013 },
        { pos: [-680, -480, 740], scale: 940, seed: 5.9, cA: '#38bdf8', cB: '#0f766e', op: 0.32, spin: -0.012 },
        { pos: [880, 410, 520], scale: 880, seed: 7.4, cA: '#c084fc', cB: '#0284c7', op: 0.28, spin: 0.01 },
        { pos: [-920, 140, 340], scale: 900, seed: 9.2, cA: '#ffb347', cB: '#4f46e5', op: 0.26, spin: -0.011 },
      ];
      const cloudDefs = lite ? allCloudDefs.slice(0, 2) : allCloudDefs;
      const planeGeo = new THREE.PlaneGeometry(1, 1);
      for (let ci = 0; ci < cloudDefs.length; ci++) {
        const cl = cloudDefs[ci];
        const cloudTex = this._bakeShaderToTexture(
          cloudSz,
          cloudSz,
          cloudFrag,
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
          uMap: { value: cloudTex },
          uBreath: { value: 1.0 },
        };
        const mat = new THREE.ShaderMaterial({
          uniforms: u,
          vertexShader: NEBULA_CLOUD_VERT,
          fragmentShader: NEBULA_CLOUD_RUNTIME_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          fog: false,
        });
        const mesh = new THREE.Mesh(planeGeo, mat);
        mesh.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
        mesh.scale.set(cl.scale, cl.scale, 1);
        this.cosmosGroup.add(mesh);
        this.nebulaClouds.push({ mesh, uniforms: u, spin: ci * 0.9, spinSpeed: cl.spin, breathPhase: ci * 1.4 });
      }
    }

    /**
     * Periodic shooting telemetry meteors arcing softly through outer deep space.
     */
    _buildShootingMeteors() {
      const THREE = this.THREE;
      for (let i = 0; i < 4; i++) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3).setUsage(GL_DYNAMIC_DRAW));
        const mat = new THREE.LineBasicMaterial({
          color: i % 2 === 0 ? 0x5ef2c0 : 0xffb347,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const line = new THREE.Line(geo, mat);
        line.frustumCulled = false;
        this.cosmosGroup.add(line);
        this.meteors.push({
          line,
          mat,
          start: new THREE.Vector3(),
          dir: new THREE.Vector3(),
          age: -1.5 - i * 3.2,
          dur: 1.4,
          len: 52,
        });
      }
    }

    _buildGeodesicLatencyShells() {
      const THREE = this.THREE;
      this.latencyShellDefs = [
        { r: 248, label: '< 1 ms · H200 CORE', color: 0x5ef2c0, opacity: 0.14, tagVec: new THREE.Vector3(248 * 0.78, 248 * 0.56, 248 * 0.27) },
        { r: 334, label: '1-15 ms · LAN / WIFI', color: 0x38bdf8, opacity: 0.13, tagVec: new THREE.Vector3(334 * 0.94, -334 * 0.22, -334 * 0.25) },
        { r: 414, label: '35+ ms · CLOUD / WAN', color: 0xa78bfa, opacity: 0.14, tagVec: new THREE.Vector3(-414 * 0.72, -414 * 0.52, 414 * 0.45) },
      ];

      const makeCirclePoints = (r, segments = 96) => {
        const pts = [];
        for (let i = 0; i < segments; i++) {
          const a = (i / segments) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
        }
        return new THREE.BufferGeometry().setFromPoints(pts);
      };

      for (const sh of this.latencyShellDefs) {
        const shellGroup = new THREE.Group();
        const geo = makeCirclePoints(sh.r, 96);

        const eq = new THREE.LineLoop(
          geo,
          new THREE.LineBasicMaterial({ color: sh.color, transparent: true, opacity: sh.opacity, depthWrite: false }),
        );
        shellGroup.add(eq);

        const m1 = new THREE.LineLoop(
          geo,
          new THREE.LineBasicMaterial({ color: sh.color, transparent: true, opacity: sh.opacity * 0.62, depthWrite: false }),
        );
        m1.rotation.x = Math.PI / 2;
        shellGroup.add(m1);

        const m2 = new THREE.LineLoop(
          geo,
          new THREE.LineBasicMaterial({ color: sh.color, transparent: true, opacity: sh.opacity * 0.62, depthWrite: false }),
        );
        m2.rotation.z = Math.PI / 2;
        shellGroup.add(m2);

        this.astrolabeGroup.add(shellGroup);
      }
    }

    /**
     * Central hex Dyson Fusion Core: GLSL boiling solar plasma + 4 animated magnetic
     * solar prominence arcs + spinning volumetric coronal god-rays + twin gyro rings +
     * 2 orbiting Proxmox storage sentinel moons.
     */
    _buildHexSun() {
      const THREE = this.THREE;
      const group = new THREE.Group();
      this.planetsGroup.add(group);

      this.sunUniforms = {
        uTime: { value: 0 },
        uPower: { value: 0.55 },
      };
      const sunMat = new THREE.ShaderMaterial({
        uniforms: this.sunUniforms,
        vertexShader: SUN_VERT,
        fragmentShader: SUN_FRAG,
      });
      // perf-v10: 40x40 sun on small screens, full 72x72 on desktop (hex radius stays 70 units everywhere)
      const sunSegs = this._gpuProfile?.isSmallScreen ? 40 : 72;
      const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(70, sunSegs, sunSegs), sunMat);
      sunMesh.userData.hostId = 'hex';
      group.add(sunMesh);

      // Volumetric 3D Fresnel Solar Corona
      const coronaMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#ff7b1c') },
          uIntensity: { value: 1.12 },
          uPower: { value: 2.15 },
        },
        vertexShader: ATMOS_VERT,
        fragmentShader: ATMOS_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      });
      const coronaSegs = this._gpuProfile?.isSmallScreen ? 28 : 48;
      const coronaMesh = new THREE.Mesh(new THREE.SphereGeometry(84, coronaSegs, coronaSegs), coronaMat);
      group.add(coronaMesh);

      // Spinning volumetric coronal god-ray billboard behind hex
      this.coronaRayUniforms = { uTime: { value: 0 }, uPower: { value: 0.55 } };
      const rayPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(310, 310),
        new THREE.ShaderMaterial({
          uniforms: this.coronaRayUniforms,
          vertexShader: CORONA_RAY_VERT,
          fragmentShader: CORONA_RAY_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      group.add(rayPlane);

      // 4 Animated 3D Magnetic Solar Prominence Loops arching off hex's boiling surface!
      const prominences = [];
      const promConfigs = [
        { rot: [0.3, 0.2, 0.4], apex: 96, span: 1.05, speed: 3.4 },
        { rot: [2.1, -1.2, 0.7], apex: 92, span: 0.95, speed: 4.1 },
        { rot: [-1.1, 2.3, -0.5], apex: 100, span: 1.12, speed: 2.9 },
        { rot: [0.9, -2.4, 1.8], apex: 90, span: 0.9, speed: 3.8 },
      ];
      for (const pc of promConfigs) {
        const pts = [];
        for (let i = 0; i <= 20; i++) {
          const t = i / 20;
          const a = (t - 0.5) * pc.span;
          const r = 61.5 + Math.sin(t * Math.PI) * (pc.apex - 61.5);
          pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, Math.sin(t * Math.PI) * 11));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const tubeGeo = new THREE.TubeGeometry(curve, 32, 1.65, 10, false);
        const pUniforms = {
          uTime: { value: 0 },
          uSpeed: { value: pc.speed },
          uOpacity: { value: 0.88 },
          uColorA: { value: new THREE.Color('#ff4d00') },
          uColorB: { value: new THREE.Color('#fff1b8') },
        };
        const pMat = new THREE.ShaderMaterial({
          uniforms: pUniforms,
          vertexShader: PROMINENCE_VERT,
          fragmentShader: PROMINENCE_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const pMesh = new THREE.Mesh(tubeGeo, pMat);
        pMesh.rotation.set(pc.rot[0], pc.rot[1], pc.rot[2]);
        group.add(pMesh);
        prominences.push({ mesh: pMesh, uniforms: pUniforms, baseSpeed: pc.speed });
      }

      // Twin counter-rotating 3D plasma gyroscope rings
      const gyro1 = new THREE.Mesh(
        new THREE.TorusGeometry(88, 1.0, 14, 112),
        new THREE.MeshBasicMaterial({ color: 0xffa03c, transparent: true, opacity: 0.54, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      gyro1.rotation.set(1.12, 0.35, 0.2);
      group.add(gyro1);

      const gyro2 = new THREE.Mesh(
        new THREE.TorusGeometry(98, 0.72, 12, 112),
        new THREE.MeshBasicMaterial({ color: 0x5ef2c0, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      gyro2.rotation.set(-0.85, 0.9, 0.45);
      group.add(gyro2);

      // 2 Proxmox Vault Sentinel Moons skimming outside hex's gyro rings
      const hexMoons = [];
      ['#FFB347', '#5EF2C0'].forEach((mc, mi) => {
        const mMesh = new THREE.Mesh(
          new THREE.SphereGeometry(3.1, 20, 20),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(mc) }),
        );
        group.add(mMesh);
        hexMoons.push({ mesh: mMesh, dist: 108 + mi * 12, angle: mi * 3.1, speed: 0.65 - mi * 0.14, tilt: mi === 0 ? 0.45 : -0.52 });
      });

      // 8x H200 HGX + 400G Quantum-2 InfiniBand 3D Cluster Expansion Rig (ignites in 8x scale mode!)
      const hgx8Group = new THREE.Group();
      hgx8Group.rotation.set(0.32, 0, -0.14);
      hgx8Group.visible = false;
      const hgxCores = [];
      const coreGeo = new THREE.SphereGeometry(21, 24, 24);
      const coreHaloGeo = new THREE.TorusGeometry(27, 1.5, 12, 48);
      const coreHaloMat = new THREE.MeshBasicMaterial({
        color: 0xc084fc,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spokeMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spokePos = new Float32Array(7 * 2 * 3); // 7 radial 400G IB spokes from sun to sibling cores
      const spokeGeo = new THREE.BufferGeometry();
      spokeGeo.setAttribute('position', new THREE.Float32BufferAttribute(spokePos, 3));
      const ibSpokeLines = new THREE.LineSegments(spokeGeo, spokeMat);
      hgx8Group.add(ibSpokeLines);

      for (let hi = 0; hi < 7; hi++) {
        const ang = (hi / 7) * Math.PI * 2;
        const cGroup = new THREE.Group();
        const cMesh = new THREE.Mesh(coreGeo, sunMesh.material);
        const cHalo = new THREE.Mesh(coreHaloGeo, coreHaloMat);
        cHalo.rotation.x = Math.PI * 0.5;
        cGroup.add(cMesh);
        cGroup.add(cHalo);
        hgx8Group.add(cGroup);
        hgxCores.push({ group: cGroup, mesh: cMesh, halo: cHalo, angle: ang });
      }

      const ibRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(132, 2.8, 16, 112),
        new THREE.MeshBasicMaterial({
          color: 0x5ef2c0,
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      ibRing1.rotation.x = Math.PI * 0.5;
      hgx8Group.add(ibRing1);

      const ibRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(140, 1.8, 14, 112),
        new THREE.MeshBasicMaterial({
          color: 0xc084fc,
          transparent: true,
          opacity: 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      ibRing2.rotation.x = Math.PI * 0.5;
      hgx8Group.add(ibRing2);

      group.add(hgx8Group);
      this._hgxTarget = 0;
      this._hgxMix = 0;

      this.hexRig = { group, sunMesh, coronaMesh, coronaMat, rayPlane, prominences, gyro1, gyro2, hexMoons, hgx8Group, hgxCores, ibSpokeLines, spokePos, ibRing1, ibRing2, spokeMat, coreHaloMat };
    }

    /**
     * Live UniFi Dream Router 7 (UDR7) 3D Hyperspace Warp-Gate floating on the outer WAN edge,
     * beaming real-time Internet WAN Mbps straight into hex via a volumetric GLSL plasma conduit!
     */
    _buildUnifiWarpGate() {
      const THREE = this.THREE;
      const pos = new THREE.Vector3(-410, 168, 232);
      const group = new THREE.Group();
      group.position.copy(pos);
      group.lookAt(0, 0, 0);
      this.planetsGroup.add(group);

      // Outer structural cyan energy ring + inner counter-rotating mint ring + amber beacon rim
      const outerRing = new THREE.Mesh(
        new THREE.TorusGeometry(26, 1.65, 16, 64),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.85,
          roughness: 0.25,
          metalness: 0.7,
        }),
      );
      outerRing.userData.hostId = '__unifi_gate__';
      group.add(outerRing);

      const innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(19.6, 0.95, 12, 56),
        new THREE.MeshBasicMaterial({ color: 0x5ef2c0, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      group.add(innerRing);

      const accentRing = new THREE.Mesh(
        new THREE.TorusGeometry(30.5, 0.52, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0xff8a2b, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      accentRing.rotation.x = 0.35;
      group.add(accentRing);

      // Swirling GLSL Quantum Event-Horizon Portal Disc
      this.portalUniforms = { uTime: { value: 0 }, uFlow: { value: 0.25 } };
      const portalDisc = new THREE.Mesh(
        new THREE.PlaneGeometry(40, 40),
        new THREE.ShaderMaterial({
          uniforms: this.portalUniforms,
          vertexShader: PORTAL_VERT,
          fragmentShader: PORTAL_FRAG,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      portalDisc.userData.hostId = '__unifi_gate__';
      group.add(portalDisc);

      // Volumetric 3D GLSL Plasma Conduit beaming live WAN traffic from UDR7 Warp-Gate -> hex!
      const mid = pos.clone().multiplyScalar(0.5).add(new THREE.Vector3(0, 52, -28));
      const wanCurve = new THREE.QuadraticBezierCurve3(pos.clone(), mid, new THREE.Vector3(0, 0, 0));
      const wanTubeGeo = new THREE.TubeGeometry(wanCurve, 44, 1.8, 10, false);
      this.wanConduitUniforms = {
        uTime: { value: 0 },
        uSpeed: { value: 3.0 },
        uOpacity: { value: 0.62 },
        uColorA: { value: new THREE.Color('#5EF2C0') },
        uColorB: { value: new THREE.Color('#FF8A2B') },
      };
      const wanConduit = new THREE.Mesh(
        wanTubeGeo,
        new THREE.ShaderMaterial({
          uniforms: this.wanConduitUniforms,
          vertexShader: PROMINENCE_VERT,
          fragmentShader: PROMINENCE_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.conduitsGroup.add(wanConduit);

      // Deep-space upstream WAN intake beam extending behind the gate into the cosmos
      const farPt = pos.clone().multiplyScalar(1.85);
      const extCurve = new THREE.QuadraticBezierCurve3(farPt, pos.clone().multiplyScalar(1.38), pos.clone());
      const extGeo = new THREE.TubeGeometry(extCurve, 24, 0.9, 8, false);
      const extBeam = new THREE.Mesh(
        extGeo,
        new THREE.ShaderMaterial({
          uniforms: this.wanConduitUniforms,
          vertexShader: PROMINENCE_VERT,
          fragmentShader: PROMINENCE_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.conduitsGroup.add(extBeam);

      this.warpGate = { group, pos, outerRing, innerRing, accentRing, portalDisc, wanConduit, extBeam };
    }

    /**
     * Full 3D Inter-Planetary WireGuard Mesh Matrix: single batched LineSegments draw call
     * weaving peer-to-peer filaments across all 16 planets in 3D space.
     */
    _buildPeerMatrix() {
      const THREE = this.THREE;
      this.maxMatrixEdges = 120;
      const positions = new Float32Array(this.maxMatrixEdges * 2 * 3);
      const colors = new Float32Array(this.maxMatrixEdges * 2 * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setDrawRange(0, 0);

      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
      });
      this.peerMatrixLines = new THREE.LineSegments(geo, mat);
      this.peerMatrixLines.frustumCulled = false;
      this.linksGroup.add(this.peerMatrixLines);
    }

    /**
     * True Network Topology Internet Routing:
     * 1) Planet <-> UniFi UDR7 Warp-Gate WAN Feeder Lines (all planet Internet traffic routes THROUGH UDR7!)
     * 2) UniFi UDR7 Warp-Gate ONLY -> Outward Deep-Space Interstellar WAN Plume shooting radially AWAY from hex!
     */
    _buildOutwardInternetStreams() {
      const THREE = this.THREE;

      // 1. Planet <-> UniFi UDR7 WAN Feeder Lines (single batched draw call)
      this.maxWanFeeders = 24;
      const fPos = new Float32Array(this.maxWanFeeders * 2 * 3);
      const fCol = new Float32Array(this.maxWanFeeders * 2 * 3);
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fPos, 3).setUsage(GL_DYNAMIC_DRAW));
      fGeo.setAttribute('color', new THREE.Float32BufferAttribute(fCol, 3).setUsage(GL_DYNAMIC_DRAW));
      fGeo.setDrawRange(0, 0);
      this.wanFeederLines = new THREE.LineSegments(
        fGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.wanFeederLines.frustumCulled = false;
      this.linksGroup.add(this.wanFeederLines);

      // 2. UniFi UDR7 ONLY -> Outward Radial Deep-Space WAN Plume (static geometry built ONCE!)
      this.maxOutwardRays = 12;
      const rPos = new Float32Array(this.maxOutwardRays * 2 * 3);
      const rCol = new Float32Array(this.maxOutwardRays * 2 * 3);
      const rPosAttr = new THREE.Float32BufferAttribute(rPos, 3);
      const rColAttr = new THREE.Float32BufferAttribute(rCol, 3);
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute('position', rPosAttr);
      rGeo.setAttribute('color', rColAttr);
      let staticRayCount = 0;
      if (this.warpGate) {
        const gPos = this.warpGate.pos;
        const gLen = gPos.length() || 1;
        const dx = gPos.x / gLen;
        const dy = gPos.y / gLen;
        const dz = gPos.z / gLen;
        let ux = -dz;
        let uz = dx;
        const ulen = Math.hypot(ux, uz) || 1;
        ux /= ulen;
        uz /= ulen;
        this._udrBasis = { dx, dy, dz, ux, uz };
        const udrFans = [
          { f: 0, fy: 0, s: 0.92, col: [0.22, 0.88, 1.0] },
          { f: -0.08, fy: 0.05, s: 0.62, col: [1.0, 0.68, 0.24] },
          { f: 0.08, fy: -0.05, s: 0.62, col: [0.35, 0.95, 0.78] },
          { f: -0.16, fy: -0.07, s: 0.4, col: [0.22, 0.78, 1.0] },
          { f: 0.16, fy: 0.07, s: 0.4, col: [1.0, 0.6, 0.2] },
          { f: -0.23, fy: 0.1, s: 0.26, col: [0.35, 0.9, 0.82] },
          { f: 0.23, fy: -0.1, s: 0.26, col: [1.0, 0.68, 0.28] },
        ];
        const reach = 460;
        for (const rf of udrFans) {
          const rx = dx + ux * rf.f;
          const ry = dy + rf.fy;
          const rz = dz + uz * rf.f;
          const rl = Math.hypot(rx, ry, rz) || 1;
          const v0 = staticRayCount * 2;
          const v1 = v0 + 1;
          rPosAttr.setXYZ(v0, gPos.x, gPos.y, gPos.z);
          rPosAttr.setXYZ(v1, gPos.x + (rx / rl) * reach, gPos.y + (ry / rl) * reach, gPos.z + (rz / rl) * reach);
          rColAttr.setXYZ(v0, rf.col[0] * rf.s, rf.col[1] * rf.s, rf.col[2] * rf.s);
          rColAttr.setXYZ(v1, 0, 0, 0);
          staticRayCount++;
        }
      }
      rGeo.setDrawRange(0, staticRayCount * 2);
      this.outwardRays = new THREE.LineSegments(
        rGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.outwardRays.frustumCulled = false;
      this.linksGroup.add(this.outwardRays);

      // 3. Batched GPU packet orbs + laser tracer streaks for BOTH Planet <-> UDR7 feeders AND UDR7 -> Outer Universe
      this.maxOutwardPackets = 160;
      const pPos = new Float32Array(this.maxOutwardPackets * 3);
      const pCol = new Float32Array(this.maxOutwardPackets * 3);
      const pSiz = new Float32Array(this.maxOutwardPackets);
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pPos, 3).setUsage(GL_DYNAMIC_DRAW));
      pGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(pCol, 3).setUsage(GL_DYNAMIC_DRAW));
      pGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(pSiz, 1).setUsage(GL_DYNAMIC_DRAW));
      this.outwardPacketPoints = new THREE.Points(
        pGeo,
        new THREE.ShaderMaterial({
          vertexShader: PACKET_VERT,
          fragmentShader: PACKET_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.outwardPacketPoints.frustumCulled = false;
      this.linksGroup.add(this.outwardPacketPoints);

      const sPos = new Float32Array(this.maxOutwardPackets * 2 * 3);
      const sCol = new Float32Array(this.maxOutwardPackets * 2 * 3);
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sPos, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setAttribute('color', new THREE.Float32BufferAttribute(sCol, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setDrawRange(0, 0);
      this.outwardPacketStreaks = new THREE.LineSegments(
        sGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.94,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.outwardPacketStreaks.frustumCulled = false;
      this.linksGroup.add(this.outwardPacketStreaks);
    }

    _buildPacketCloud() {
      const THREE = this.THREE;
      this.maxPackets = 320;
      const positions = new Float32Array(this.maxPackets * 3);
      const colors = new Float32Array(this.maxPackets * 3);
      const sizes = new Float32Array(this.maxPackets);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1).setUsage(GL_DYNAMIC_DRAW));

      const mat = new THREE.ShaderMaterial({
        vertexShader: PACKET_VERT,
        fragmentShader: PACKET_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.packetPoints = new THREE.Points(geo, mat);
      this.packetPoints.frustumCulled = false;
      this.linksGroup.add(this.packetPoints);

      // Luminous 3D laser-tracer streaks trailing behind every moving data packet across the matrix!
      const streakPos = new Float32Array(this.maxPackets * 2 * 3);
      const streakCol = new Float32Array(this.maxPackets * 2 * 3);
      const streakGeo = new THREE.BufferGeometry();
      streakGeo.setAttribute('position', new THREE.Float32BufferAttribute(streakPos, 3).setUsage(GL_DYNAMIC_DRAW));
      streakGeo.setAttribute('color', new THREE.Float32BufferAttribute(streakCol, 3).setUsage(GL_DYNAMIC_DRAW));
      streakGeo.setDrawRange(0, 0);

      const streakMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.packetStreaks = new THREE.LineSegments(streakGeo, streakMat);
      this.packetStreaks.frustumCulled = false;
      this.linksGroup.add(this.packetStreaks);
    }

    /* ========================================================================
       HUD BUTTON BINDINGS & VIEW PRESETS
       ======================================================================== */

    _initHudBindings() {
      const presetWrap = document.getElementById('topo-cam-presets');
      if (presetWrap) {
        presetWrap.addEventListener('click', (ev) => {
          const btn = ev.target.closest('button[data-preset]');
          if (!btn) return;
          this.setCameraPreset(btn.dataset.preset);
        });
      }
      const layoutBtn = document.getElementById('topo-layout-btn');
      if (layoutBtn) {
        layoutBtn.addEventListener('click', () => {
          this.layoutMode = this.layoutMode === 'sphere' ? 'disk' : 'sphere';
          layoutBtn.classList.toggle('active', this.layoutMode === 'sphere');
          layoutBtn.setAttribute('aria-pressed', String(this.layoutMode === 'sphere'));
          layoutBtn.textContent = this.layoutMode === 'sphere' ? '3D Sphere' : 'Galaxy Disk';
          this._recomputeOrbitTargets();
          this._syncHudBadges();
          this._ensureLoop();
        });
      }
      const autoBtn = document.getElementById('topo-auto-btn');
      if (autoBtn) {
        autoBtn.addEventListener('click', () => {
          this.cam.autoPilot = !this.cam.autoPilot;
          this._syncHudBadges();
          this._ensureLoop();
        });
      }
      const pauseOrbBtn = document.getElementById('topo-orbit-pause');
      if (pauseOrbBtn) {
        pauseOrbBtn.addEventListener('click', () => {
          this.orbitsPaused = !this.orbitsPaused;
          pauseOrbBtn.classList.toggle('active', this.orbitsPaused);
          pauseOrbBtn.setAttribute('aria-pressed', String(this.orbitsPaused));
          pauseOrbBtn.textContent = this.orbitsPaused ? 'Resume Orbits' : 'Freeze Orbits';
          this._ensureLoop();
        });
      }
      const resetBtn = document.getElementById('topo-cam-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetCamera());
      }
      const fsBtn = document.getElementById('topo-fullscreen-btn');
      if (fsBtn) {
        fsBtn.addEventListener('click', () => this.toggleFullscreen());
      }
      const fsExitFab = document.getElementById('topo-fs-exit-fab');
      if (fsExitFab) {
        fsExitFab.addEventListener('click', () => this.exitFullscreen());
      }
      const onFsChange = () => this._syncFullscreenUi();
      document.addEventListener('fullscreenchange', onFsChange);
      document.addEventListener('webkitfullscreenchange', onFsChange);
    }

    isFullscreen() {
      const stage = document.getElementById('topo-stage');
      if (!stage) return false;
      const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
      return nativeEl === stage || stage.classList.contains('is-fullscreen');
    }

    async toggleFullscreen() {
      const stage = document.getElementById('topo-stage');
      if (!stage) return;
      if (this.isFullscreen()) {
        await this.exitFullscreen();
        return;
      }
      const req = stage.requestFullscreen || stage.webkitRequestFullscreen;
      if (req) {
        try {
          await req.call(stage);
          this._syncFullscreenUi();
          return;
        } catch {
          // Fallback to fixed-viewport fullscreen (e.g., iOS Safari or headless browser)
        }
      }
      stage.classList.add('is-fullscreen');
      document.body.classList.add('topo-is-fullscreen');
      this._syncFullscreenUi();
    }

    async exitFullscreen() {
      const stage = document.getElementById('topo-stage');
      if (!stage) return;
      const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (nativeEl === stage) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFn) {
          try {
            await exitFn.call(document);
          } catch {}
        }
      }
      stage.classList.remove('is-fullscreen');
      document.body.classList.remove('topo-is-fullscreen');
      this._syncFullscreenUi();
    }

    _syncFullscreenUi() {
      const active = this.isFullscreen();
      const stage = document.getElementById('topo-stage');
      if (stage && !active) {
        stage.classList.remove('is-fullscreen');
        document.body.classList.remove('topo-is-fullscreen');
      } else if (active) {
        document.body.classList.add('topo-is-fullscreen');
        this.inViewport = true;
      }
      const btn = document.getElementById('topo-fullscreen-btn');
      const lbl = document.getElementById('topo-fs-label');
      if (btn) {
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      if (lbl) {
        lbl.textContent = active ? 'Exit Full' : 'Fullscreen';
      }
      requestAnimationFrame(() => this._resize());
      setTimeout(() => this._resize(), 140);
    }

    setCameraPreset(preset) {
      this.cam.preset = preset;
      this.followTopBw = preset === 'topbw';
      this.cam.autoPilot = true;

      if (preset === 'director' || preset === 'orbit') {
        this.cam.targetPitch = 0.34;
        this.cam.targetDist = this._defaultDist();
        if (this.cam.targetFocus) this.cam.targetFocus.set(0, this._framingOffsetY(), 0);
      } else if (preset === 'top') {
        this.cam.targetPitch = 1.32;
        this.cam.targetDist = this._defaultDist() * 1.24;
        if (this.cam.targetFocus) this.cam.targetFocus.set(0, this._framingOffsetY(), 0);
      } else if (preset === 'edge') {
        this.cam.targetPitch = 0.04;
        this.cam.targetDist = this._defaultDist() * 0.96;
        if (this.cam.targetFocus) this.cam.targetFocus.set(0, this._framingOffsetY(), 0);
      } else if (preset === 'topbw') {
        this.cam.targetPitch = 0.28;
        this.cam.targetDist = this._closeFlybyDist(290, 375);
      } else if (preset === 'warpgate') {
        this.cam.targetPitch = 0.26;
        this.cam.targetDist = this._closeFlybyDist(280, 355);
        if (this.warpGate && this.cam.targetFocus) {
          this.cam.targetFocus.copy(this.warpGate.pos).multiplyScalar(0.76);
        }
      }

      document.querySelectorAll('#topo-cam-presets button[data-preset]').forEach((b) => {
        const active = b.dataset.preset === preset;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      this._syncHudBadges();
      this._ensureLoop();
    }

    resetCamera() {
      this.setCameraPreset('director');
    }

    // perf-v10: responsive framing profile so tablet portrait/landscape (700..1100px) and phones clear overlaid HUD
    _framingProfile() {
      const vw = window.innerWidth || this.w;
      const aspect = Math.max(0.55, this.w / Math.max(1, this.h));
      const fovRad = ((this.camera?.fov || 46) * Math.PI) / 180;
      const tanHalfV = Math.tan(fovRad / 2);
      const tanHalfH = tanHalfV * aspect;

      // Desktop (>1120px) keeps original framing untouched
      if (vw > 1120 && !this.isFullscreen()) {
        return { dist: 820, offsetY: 0, flyScale: 1.0 };
      }
      if (this.isFullscreen()) {
        const fsDist = Math.max(820, Math.round(470 / Math.max(0.36, tanHalfH)));
        return { dist: fsDist, offsetY: 0, flyScale: 1.0 };
      }
      // Phone (<700px): clear stacked top HUD pills while keeping outer planets inside viewport
      if (vw < 700) {
        const phoneDist = Math.max(1140, Math.round(545 / Math.max(0.28, tanHalfH)));
        return { dist: Math.min(1420, phoneDist), offsetY: 18, flyScale: 1.24 };
      }
      // Tablet portrait & landscape (700..1120px): keep full outer WAN orbit + UDR7 Warp-Gate inside safe HUD margins
      const fitH = Math.round(575 / Math.max(0.32, tanHalfH));
      const fitV = Math.round(525 / Math.max(0.34, tanHalfV));
      const dist = Math.min(1420, Math.max(1080, fitH, fitV));
      const offsetY = aspect < 1.3 ? -10 : 4;
      return { dist, offsetY, flyScale: aspect < 1.25 ? 1.18 : 1.1 };
    }

    _defaultDist() {
      return this._framingProfile().dist;
    }

    _framingOffsetY() {
      return this._framingProfile().offsetY;
    }

    _closeFlybyDist(desktopDist, phoneDist) {
      if (this.w < 640) return phoneDist;
      return Math.round(desktopDist * this._framingProfile().flyScale);
    }

    _fmtLatency(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '0 ms';
      if (ms < 1) return `${ms.toFixed(2)} ms`;
      if (ms < 10) return `${ms.toFixed(1)} ms`;
      return `${Math.round(ms)} ms`;
    }

    _latencyToRawOrbitR(ms) {
      const clamped = Math.max(0.04, Math.min(90, Number.isFinite(ms) && ms > 0 ? ms : 0.4));
      const logMin = Math.log10(0.04);
      const logMax = Math.log10(70);
      const frac = Math.max(0, Math.min(1.04, (Math.log10(clamped) - logMin) / (logMax - logMin)));
      return 158 + frac * 260;
    }

    _cpuToPhysics(cpuPct, orbitR) {
      const pct = Math.max(0, Math.min(100, Number.isFinite(cpuPct) ? cpuPct : 0));
      const cpuNorm = Math.pow(pct / 100, 0.72);
      // True 3D tangential speed (world units/sec) driven purely by CPU load so speed is visually honest across shells
      const linearSpeed = 11 + cpuNorm * 88;
      const angularSpeed = Math.max(0.032, Math.min(0.48, linearSpeed / Math.max(158, orbitR)));
      const spinSpeed = 0.1 + cpuNorm * 1.65;
      const trailPts = Math.round(10 + cpuNorm * 34);
      return { cpuPct: pct, cpuNorm, linearSpeed, angularSpeed, spinSpeed, trailPts };
    }

    setTierFilter(tier) {
      this.tierFilter = tier;
      this._applyVisibility();
    }

    setFlowFilter(flow) {
      this.flowFilter = flow;
      this._applyVisibility();
    }

    _isPlanetVisible(p) {
      if (this.tierFilter === 'all') return true;
      if (this.tierFilter === 'core') return p.node.tier === 'core' || p.node.tier === 'hex-guest';
      return p.id === 'hex' || p.id === 'graf' || p.node.tier === this.tierFilter;
    }

    _applyVisibility() {
      if (!this.webglReady) return;
      for (const p of this.planets.values()) {
        const vis = this._isPlanetVisible(p);
        if (p.group) p.group.visible = vis;
        if (p.orbitLine) p.orbitLine.visible = vis;
        if (p.trailLine) p.trailLine.visible = vis;
        if (p.meshBeam) p.meshBeam.visible = vis && (this.flowFilter === 'both' || this.flowFilter === 'mesh');
        if (p.alloyArc) p.alloyArc.visible = vis && (this.flowFilter === 'both' || this.flowFilter === 'alloy');
        if (p.plasmaConduit) p.plasmaConduit.visible = vis && (this.flowFilter === 'both' || this.flowFilter === 'mesh');
      }
    }

    /* ========================================================================
       DATA INGESTION, 3D PLANET RIGS, CLOUD DECKS, MOONS & PLASMA CONDUITS
       ======================================================================== */

    _nodeBandwidth(n) {
      return (n.meshRxBps || 0) + (n.meshTxBps || 0) + (n.physRxBps || 0) + (n.physTxBps || 0);
    }

    _createPlanetRig(n, rank, orbitR, inc, nodeYaw, size) {
      const THREE = this.THREE;
      const group = new THREE.Group();
      this.planetsGroup.add(group);

      const accent = n.accent || '#5EF2C0';
      // perf-v10: 512x256 planet/cloud/ring textures on small screens (1024x512 desktop unchanged)
      const texScale = this._gpuProfile?.isSmallScreen ? 1 : 2;
      const { map, emissiveMap, bumpMap } = createPlanetTextures(THREE, n.id, n.tier, accent, this.maxAnisotropy, texScale);

      const spinAxis = new THREE.Group();
      spinAxis.rotation.z = (((rank * 41) % 100) / 100 - 0.5) * 0.45;
      group.add(spinAxis);

      // True sculpted 3D PBR planet shader: glossy specular + 1024x512 relief bumpMap + night-side circuit glow
      const bodyMat = new THREE.MeshStandardMaterial({
        map,
        emissiveMap,
        emissive: new THREE.Color(accent),
        emissiveIntensity: n.tier === 'hex-guest' ? 0.36 : 0.2,
        bumpMap,
        bumpScale: 0.28,
        roughness: n.tier === 'workstation' || n.id === 'larry' ? 0.26 : 0.36,
        metalness: n.tier === 'hex-guest' ? 0.22 : 0.14,
      });
      const mesh = new THREE.Mesh(this._sharedUnitSphere, bodyMat);
      mesh.userData.hostId = n.id;
      spinAxis.add(mesh);

      // Counter-rotating 1024x512 HD 3D atmospheric cloud-deck layer for crisp spherical depth parallax!
      let cloudMesh = null;
      if (n.tier === 'workstation' || n.id === 'larry' || n.id === 'graf' || n.id === 'nixnet' || n.id === 'whi') {
        const cloudTex = createCloudDeckTexture(THREE, hashString(n.id) + 99, this.maxAnisotropy, texScale);
        cloudMesh = new THREE.Mesh(
          this._sharedCloudSphere,
          new THREE.MeshStandardMaterial({
            map: cloudTex,
            transparent: true,
            opacity: n.tier === 'workstation' || n.id === 'larry' ? 0.72 : 0.48,
            depthWrite: false,
            roughness: 0.85,
            metalness: 0.04,
          }),
        );
        spinAxis.add(cloudMesh);
      }

      // Volumetric 3D Fresnel Atmospheric Halo
      const atmosMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(accent) },
          uIntensity: { value: 0.98 },
          uPower: { value: 2.35 },
        },
        vertexShader: ATMOS_VERT,
        fragmentShader: ATMOS_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
      });
      const atmosMesh = new THREE.Mesh(this._sharedAtmosSphere, atmosMat);
      group.add(atmosMesh);

      // Razor-thin expanding 3D bandwidth energy pulse wave
      const pulseRingMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(accent),
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pulseRing = new THREE.Mesh(this._sharedPulseRingGeo, pulseRingMat);
      pulseRing.rotation.x = Math.PI / 2;
      group.add(pulseRing);

      // Multi-band translucent Saturn rings with Cassini division
      let ringMesh = null;
      if (n.id === 'graf' || n.id === 'fnix' || n.id === 'ai' || n.id === 'larry') {
        const ringColor = n.id === 'graf' ? '#FF8A2B' : n.id === 'fnix' ? '#C084FC' : n.id === 'ai' ? '#5EF2C0' : '#38BDF8';
        const ringTex = createRingTexture(THREE, ringColor, this.maxAnisotropy, texScale);
        const rGeo = new THREE.RingGeometry(1.3, 1.84, 64);
        const posAttr = rGeo.attributes.position;
        const uvAttr = rGeo.attributes.uv;
        for (let i = 0; i < posAttr.count; i++) {
          const rad = Math.hypot(posAttr.getX(i), posAttr.getY(i));
          uvAttr.setXY(i, (rad - 1.3) / (1.84 - 1.3), 0.5);
        }
        const rMat = new THREE.MeshBasicMaterial({
          map: ringTex,
          transparent: true,
          opacity: 0.8,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        ringMesh = new THREE.Mesh(rGeo, rMat);
        ringMesh.rotation.x = Math.PI / 2 + (n.id === 'graf' ? 0.35 : -0.28);
        ringMesh.rotation.y = 0.25;
        group.add(ringMesh);
      }

      // Orbiting 3D micro-moons + hair-thin miniature orbital rings!
      const moons = [];
      const moonPalette =
        n.id === 'graf'
          ? ['#FF8A2B', '#FB7185', '#5EF2C0', '#38BDF8', '#A78BFA'] // 5 LGTM+P moons!
          : n.id === 'ai'
            ? ['#5EF2C0', '#38BDF8', '#FFB347'] // 3 GPU Model moons!
            : n.id === 'larry'
              ? ['#5EF2C0'] // LGMS Shared Memory sentinel moon!
              : [];

      moonPalette.forEach((mc, mi) => {
        const dist = 1.46 + mi * 0.18;
        const tilt = (mi % 2 === 0 ? 1 : -1) * (0.28 + mi * 0.16);
        const mMesh = new THREE.Mesh(
          this._sharedMoonSphere,
          new THREE.MeshBasicMaterial({ color: new THREE.Color(mc) }),
        );
        group.add(mMesh);

        // Delicate miniature moon orbit track
        const mPts = [];
        for (let s = 0; s < 36; s++) {
          const a = (s / 36) * Math.PI * 2;
          mPts.push(new THREE.Vector3(Math.cos(a) * dist, Math.sin(a) * dist * Math.sin(tilt), Math.sin(a) * dist * Math.cos(tilt)));
        }
        const mOrbit = new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(mPts),
          new THREE.LineBasicMaterial({ color: new THREE.Color(mc), transparent: true, opacity: 0.24, depthWrite: false }),
        );
        group.add(mOrbit);

        moons.push({
          mesh: mMesh,
          dist,
          angle: (mi / moonPalette.length) * Math.PI * 2,
          speed: 1.15 - mi * 0.14,
          tilt,
        });
      });

      // True 3D great-circle orbital track line (shared immutable unit circle VBO!)
      const orbitMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(accent),
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      const orbitLine = new THREE.LineLoop(this._sharedOrbitCircleGeo, orbitMat);
      this.orbitsGroup.add(orbitLine);

      // True vertex-colored fading 3D orbital comet trail (length & glow scale dynamically with CPU speed!)
      const maxTrailLen = 44;
      const trailPos = new Float32Array(maxTrailLen * 3);
      const trailCol = new Float32Array(maxTrailLen * 3);
      const cAccent = new THREE.Color(accent);
      for (let i = 0; i < maxTrailLen; i++) {
        const fade = Math.pow(i / (maxTrailLen - 1), 1.85);
        trailCol[i * 3] = cAccent.r * fade;
        trailCol[i * 3 + 1] = cAccent.g * fade;
        trailCol[i * 3 + 2] = cAccent.b * fade;
      }
      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(trailPos, 3).setUsage(GL_DYNAMIC_DRAW));
      trailGeo.setAttribute('color', new THREE.Float32BufferAttribute(trailCol, 3));
      const trailMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const trailLine = new THREE.Line(trailGeo, trailMat);
      trailLine.frustumCulled = false;
      this.orbitsGroup.add(trailLine);

      // Live WireGuard mesh beam (planet <-> hex)
      const meshBeamGeo = new THREE.BufferGeometry();
      meshBeamGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3).setUsage(GL_DYNAMIC_DRAW));
      const meshBeamMat = new THREE.LineBasicMaterial({
        color: n.tier === 'edge' ? 0xa78bfa : n.tier === 'workstation' ? 0x38bdf8 : 0x5ef2c0,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const meshBeam = new THREE.Line(meshBeamGeo, meshBeamMat);
      meshBeam.frustumCulled = false;
      this.linksGroup.add(meshBeam);

      // Live 3D arched Alloy telemetry curve (planet -> graf)
      let alloyArc = null;
      let alloyArcMat = null;
      if (n.id !== 'graf') {
        const arcSegs = 20;
        const arcGeo = new THREE.BufferGeometry();
        arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((arcSegs + 1) * 3), 3).setUsage(GL_DYNAMIC_DRAW));
        alloyArcMat = new THREE.LineBasicMaterial({
          color: 0xff8a2b,
          transparent: true,
          opacity: 0.12,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        alloyArc = new THREE.Line(arcGeo, alloyArcMat);
        alloyArc.frustumCulled = false;
        this.linksGroup.add(alloyArc);
      }

      // Volumetric 3D GLSL Plasma Conduit (enabled dynamically for top-bandwidth giants & graf!)
      const conduitGeo = new THREE.BufferGeometry();
      const conduitSegs = 28;
      // Thin ribbon quad strip built along curve in _updatePlasmaConduit for zero GC & silky 60fps!
      const cVerts = new Float32Array((conduitSegs + 1) * 2 * 3);
      const cUvs = new Float32Array((conduitSegs + 1) * 2 * 2);
      const cIdx = [];
      for (let i = 0; i <= conduitSegs; i++) {
        const u = i / conduitSegs;
        cUvs[i * 4] = u;
        cUvs[i * 4 + 1] = 0;
        cUvs[i * 4 + 2] = u;
        cUvs[i * 4 + 3] = 1;
        if (i < conduitSegs) {
          const a = i * 2;
          cIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      conduitGeo.setAttribute('position', new THREE.Float32BufferAttribute(cVerts, 3).setUsage(GL_DYNAMIC_DRAW));
      conduitGeo.setAttribute('uv', new THREE.Float32BufferAttribute(cUvs, 2));
      conduitGeo.setIndex(cIdx);
      const conduitUniforms = {
        uTime: { value: 0 },
        uSpeed: { value: 3.2 },
        uOpacity: { value: 0 },
        uColorA: { value: new THREE.Color(accent) },
        uColorB: { value: new THREE.Color('#ffffff') },
      };
      const plasmaConduit = new THREE.Mesh(
        conduitGeo,
        new THREE.ShaderMaterial({
          uniforms: conduitUniforms,
          vertexShader: PROMINENCE_VERT,
          fragmentShader: PROMINENCE_FRAG,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      plasmaConduit.frustumCulled = false;
      this.conduitsGroup.add(plasmaConduit);

      group.scale.setScalar(size);

      return {
        group,
        spinAxis,
        mesh,
        cloudMesh,
        atmosMesh,
        atmosMat,
        pulseRing,
        pulseRingMat,
        ringMesh,
        moons,
        orbitLine,
        orbitMat,
        trailLine,
        trailMat,
        meshBeam,
        meshBeamMat,
        alloyArc,
        alloyArcMat,
        plasmaConduit,
        conduitUniforms,
      };
    }

    _recomputeOrbitTargets() {
      const orbiters = [...this.planets.values()]
        .filter((p) => p.id !== 'hex')
        .sort((a, b) => (a.latencyMs !== b.latencyMs ? a.latencyMs - b.latencyMs : a.id.localeCompare(b.id)));

      orbiters.forEach((p, rank) => {
        if (this.layoutMode === 'sphere') {
          const bands = [0.46, 0.84, 1.16, 0.62, 1.0, 1.26, 0.42, 0.92];
          p.targetInc = bands[rank % bands.length];
        } else {
          p.targetInc = (((rank * 37) % 100) / 100 - 0.5) * 0.24;
        }
      });
    }

    setScale8x(enable8x) {
      this._hgxTarget = enable8x ? 1 : 0;
      const hexP = this.planets.get('hex');
      if (hexP) hexP._labelKey = '';
      this._syncHudBadges();
    }

    pulsePlanet(id) {
      this._voiceFocusPlanetId = id || null;
      this.hoveredId = id || null;
      if (id) {
        const p = this.planets.get(id);
        if (p) {
          p._voicePulse = 1.0;
          p._labelKey = '';
        }
      }
    }

    updateData(fleet, hexPowerW, hexGpuTempC, unifi) {
      this.nodes = fleet || [];
      if (Number.isFinite(hexPowerW)) this.hexPowerW = hexPowerW;
      if (Number.isFinite(hexGpuTempC)) this.hexGpuTempC = hexGpuTempC;
      if (unifi) this.unifi = unifi;
      if (!this.webglReady) return;

      let rawMaxBw = 250000;
      let leader = null;
      let leaderBw = -1;
      let fastLeader = null;
      let fastCpu = -1;
      for (const n of this.nodes) {
        const bw = this._nodeBandwidth(n);
        if (bw > rawMaxBw) rawMaxBw = bw;
        if (n.id !== 'hex' && bw > leaderBw) {
          leaderBw = bw;
          leader = n;
        }
        if (n.id !== 'hex' && (n.cpuPct || 0) > fastCpu) {
          fastCpu = n.cpuPct || 0;
          fastLeader = n;
        }
      }
      // Smooth global bandwidth reference so a transient 2s spike on one host never resizes all 15 planets abruptly
      this._smoothMaxBw = this.planets.size > 0 ? this._smoothMaxBw * 0.8 + rawMaxBw * 0.2 : rawMaxBw;
      const maxBw = Math.max(250000, this._smoothMaxBw);

      // Leader hysteresis: avoid camera focus whiplash when two busy hosts trade #1 by <12%
      if (this.topBwNode && leader && leader.id !== this.topBwNode.id) {
        const curNode = this.nodes.find((n) => n.id === this.topBwNode.id);
        const curBw = curNode ? this._nodeBandwidth(curNode) : 0;
        if (leaderBw > curBw * 1.12) {
          this.topBwNode = leader;
          this._topBwStreakId = null;
          this._topBwStreakCount = 0;
        } else {
          if (this._topBwStreakId === leader.id) {
            this._topBwStreakCount++;
            if (this._topBwStreakCount >= 2) {
              this.topBwNode = leader;
              this._topBwStreakCount = 0;
            } else if (curNode) {
              this.topBwNode = curNode;
            }
          } else {
            this._topBwStreakId = leader.id;
            this._topBwStreakCount = 1;
            if (curNode) this.topBwNode = curNode;
          }
        }
      } else {
        this.topBwNode = leader;
      }
      this.topCpuNode = fastLeader;

      // Central star hex (0 ms origin)
      const hex = this.nodes.find((n) => n.id === 'hex');
      if (hex) {
        const prev = this.planets.get('hex');
        const hexBw = this._nodeBandwidth(hex);
        const powerNorm = Math.max(0.15, Math.min(1, this.hexPowerW / 170));
        const hexCpuNorm = Math.pow(Math.max(0, Math.min(100, hex.cpuPct || 0)) / 100, 0.72);
        if (prev) {
          prev.node = hex;
          prev.bw = hexBw;
          prev.targetBwNorm = powerNorm;
          prev.targetCpuNorm = hexCpuNorm;
        } else {
          this.planets.set('hex', {
            id: 'hex',
            node: hex,
            orbitR: 0,
            targetOrbitR: 0,
            latencyMs: 0,
            smoothLatencyMs: 0,
            angle: 0,
            speed: 0,
            targetSpeed: 0,
            linearSpeed: 0,
            cpuNorm: hexCpuNorm,
            targetCpuNorm: hexCpuNorm,
            inc: 0,
            targetInc: 0,
            nodeYaw: 0,
            size: 70,
            targetSize: 70,
            bw: hexBw,
            bwNorm: powerNorm,
            targetBwNorm: powerNorm,
            pulsePhase: 0,
            ringPhase: 0,
            hoverMix: 0,
            pos: new this.THREE.Vector3(0, 0, 0),
            group: this.hexRig.group,
            mesh: this.hexRig.sunMesh,
          });
        }
      }

      // Bucketed latency sort prevents 0.02ms ICMP noise from swapping sibling orbital lanes every SSE tick
      const laneSortKey = (n) => {
        const prev = this.planets.get(n.id);
        const rawLat = Number.isFinite(n.latencyMs) && n.latencyMs > 0 ? n.latencyMs : 0.4;
        const sm = prev ? prev.smoothLatencyMs * 0.78 + rawLat * 0.22 : rawLat;
        if (sm < 2) return Math.round(sm * 4) / 4;
        if (sm < 15) return Math.round(sm);
        return Math.round(sm / 3) * 3;
      };

      const orbiters = this.nodes
        .filter((n) => n.id !== 'hex')
        .sort((a, b) => {
          const ka = laneSortKey(a);
          const kb = laneSortKey(b);
          return ka !== kb ? ka - kb : a.id.localeCompare(b.id);
        });

      let prevLaneR = 0;

      orbiters.forEach((n, rank) => {
        const prev = this.planets.get(n.id);
        const bw = this._nodeBandwidth(n);
        const rawLatMs = Number.isFinite(n.latencyMs) && n.latencyMs > 0 ? n.latencyMs : 0.4;
        const smoothLatMs = prev ? prev.smoothLatencyMs * 0.78 + rawLatMs * 0.22 : rawLatMs;

        // 1. DISTANCE = Smoothed ICMP RTT Latency from hex (minimal 9-unit clearance with 2.5u deadband against noise)
        let targetOrbitR = this._latencyToRawOrbitR(smoothLatMs);
        if (prevLaneR > 0 && targetOrbitR < prevLaneR + 9) {
          targetOrbitR = prevLaneR + 9;
        }
        prevLaneR = targetOrbitR;

        // 2. SIZE = Live Total Network Bandwidth scaled cleanly so every planet holds its name + speeds inside!
        const logScore = Math.min(1, Math.log10(Math.max(1500, bw) / 1500) / 4.5);
        const relScore = maxBw > 0 ? Math.pow(bw / maxBw, 0.5) : 0;
        const bwFactor = Math.min(1, logScore * 0.42 + relScore * 0.58);
        const nameFloor = 17.5 + Math.min(5.2, Math.max(0, n.id.length - 4) * 0.72);
        const targetRadius = nameFloor + bwFactor * 17.0;

        // 3. SPEED = Live CPU Utilization (%) driving orbital tangential speed, axial spin, & comet wake
        const cpuPhys = this._cpuToPhysics(n.cpuPct, targetOrbitR);

        if (prev && bw > prev.bw * 1.18 + 60_000) {
          this._spawnRipple(prev.pos, n.accent || '#5EF2C0', prev.size);
        }

        if (prev) {
          prev.node = n;
          prev.bw = bw;
          prev.targetBwNorm = bwFactor;
          prev.latencyMs = rawLatMs;
          prev.smoothLatencyMs = smoothLatMs;
          if (Math.abs(targetOrbitR - prev.targetOrbitR) > 2.5) {
            prev.targetOrbitR = targetOrbitR;
          }
          prev.targetSpeed = cpuPhys.angularSpeed;
          prev.linearSpeed = cpuPhys.linearSpeed;
          prev.targetSpinSpeed = cpuPhys.spinSpeed;
          prev.targetCpuNorm = cpuPhys.cpuNorm;
          prev.targetTrailPts = cpuPhys.trailPts;
          prev.targetSize = targetRadius;
        } else {
          const bands = [0.46, 0.84, 1.16, 0.62, 1.0, 1.26, 0.42, 0.92];
          const inc = this.layoutMode === 'sphere' ? bands[rank % bands.length] : (((rank * 37) % 100) / 100 - 0.5) * 0.24;
          const nodeYaw = (rank * GOLDEN_ANGLE) % (Math.PI * 2);
          const hemiBase = rank % 2 === 0 ? Math.PI + 0.45 : 0.45;
          const angle0 = (hemiBase + ((rank * 0.67) % 2.1)) % (Math.PI * 2);
          const rig = this._createPlanetRig(n, rank, targetOrbitR, inc, nodeYaw, targetRadius);

          this.planets.set(n.id, {
            id: n.id,
            node: n,
            orbitR: targetOrbitR,
            targetOrbitR,
            latencyMs: rawLatMs,
            smoothLatencyMs: smoothLatMs,
            angle: angle0,
            speed: cpuPhys.angularSpeed,
            targetSpeed: cpuPhys.angularSpeed,
            linearSpeed: cpuPhys.linearSpeed,
            inc,
            targetInc: inc,
            nodeYaw,
            size: targetRadius,
            targetSize: targetRadius,
            bw,
            bwNorm: bwFactor,
            targetBwNorm: bwFactor,
            cpuNorm: cpuPhys.cpuNorm,
            targetCpuNorm: cpuPhys.cpuNorm,
            spinSpeed: cpuPhys.spinSpeed,
            targetSpinSpeed: cpuPhys.spinSpeed,
            targetTrailPts: cpuPhys.trailPts,
            pulsePhase: rank * 1.37,
            ringPhase: (rank * 0.23) % 1,
            hoverMix: 0,
            _hudTier: 2,
            _hudSplit: null,
            _labelOverlapAlpha: 1,
            pos: new this.THREE.Vector3(),
            trailBuf: new Float32Array(44 * 3),
            trailHead: 0,
            trailCount: 0,
            trailAccum: 0,
            ...rig,
          });
        }
      });

      // Cache top 3 bandwidth conduit IDs on telemetry updates (avoid per-frame array sorting!)
      const nextConduits = new Set(['graf']);
      const byBw = [...this.planets.values()]
        .filter((p) => p.id !== 'hex')
        .sort((a, b) => b.bw - a.bw);
      for (const p of byBw.slice(0, 3)) nextConduits.add(p.id);
      this.topConduitIds = nextConduits;

      this._syncMatrixEdges();
      this._syncPackets();
      this._syncOutwardPackets();
      this._applyVisibility();
      this._syncHudBadges();
      if (this.webglReady && !this.inViewport) {
        this._renderSingleFrame();
      } else {
        this._ensureLoop();
      }
    }

    _spawnRipple(originVec, colorHex, planetSize) {
      const THREE = this.THREE;
      if (this.ripples.length > 18) return;
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this._sharedRippleRingGeo, mat);
      mesh.position.copy(originVec);
      mesh.lookAt(this.camera.position);
      this.ripplesGroup.add(mesh);
      this.ripples.push({ mesh, mat, age: 0, maxAge: 1.5, baseScale: Math.max(6, planetSize * 1.1) });
    }

    /**
     * Builds the full peer-to-peer 3D Tailnet WireGuard Mesh Matrix between planets
     * (combining real NixNet architectural flows + cross-sphere mesh chords).
     */
    _syncMatrixEdges() {
      const THREE = this.THREE;
      const present = new Set(this.planets.keys());
      const seen = new Set();
      const edges = [];

      const addEdge = (a, b, colorHex, weight = 0.6) => {
        if (a === b || !present.has(a) || !present.has(b)) return;
        const key = a < b ? `${a}|${b}` : `${b}|${a}`;
        if (seen.has(key)) return;
        seen.add(key);
        edges.push({
          a,
          b,
          color: new THREE.Color(colorHex),
          weight,
        });
      };

      // 1. Real NixNet inter-planetary fabric routes
      // LGMS shared live brain (whi <-> fleet)
      for (const h of ['larry', 'vic', 'gus', 'fnix', 'red', 'for']) addEdge(h, 'whi', '#A78BFA', 0.85);
      // Fleet dev & herdr cross-machine mesh
      for (const [a, b] of [
        ['vic', 'larry'],
        ['gus', 'larry'],
        ['fnix', 'larry'],
        ['vic', 'gus'],
        ['vic', 'fnix'],
        ['gus', 'fnix'],
      ]) {
        addEdge(a, b, '#38BDF8', 0.92);
      }
      // Local AI GPU Ollama inference mesh (ai <-> fleet & web)
      for (const h of ['larry', 'vic', 'gus', 'fnix', 'nixnet', 'nixnet-jupyter', 'nnm', 'graf']) {
        addEdge(h, 'ai', '#5EF2C0', 0.82);
      }
      // Forgejo private git mirror mesh (for <-> fleet & edge)
      for (const h of ['larry', 'vic', 'gus', 'fnix', 'red', 'nixnet']) addEdge(h, 'for', '#818CF8', 0.72);
      // Cloudflare public ingress & NixNet app fabric
      for (const [a, b] of [
        ['cf-tunnel', 'graf'],
        ['cf-tunnel', 'nixnet'],
        ['cf-tunnel', 'nnm'],
        ['cf-tunnel', 'ai'],
        ['nixnet', 'nixnet-jupyter'],
        ['nixnet', 'nnm'],
        ['nnm', 'graf'],
        ['red', 'nixnet'],
        ['red', 'vic'],
        ['red', 'larry'],
      ]) {
        addEdge(a, b, '#5EF2C0', 0.78);
      }
      // DNS (pihole) & audio/control (ears) fabric
      for (const h of ['vic', 'gus', 'fnix', 'larry', 'nixnet', 'red']) addEdge(h, 'pihole', '#38BDF8', 0.65);
      for (const h of ['larry', 'vic', 'gus', 'ai', 'graf']) addEdge(h, 'ears', '#5EF2C0', 0.62);

      // 2. Ensure every orbiting planet has rich cross-sphere matrix density (>= 5 peer links)
      const orbiters = [...this.planets.values()]
        .filter((p) => p.id !== 'hex')
        .sort((a, b) => a.latencyMs - b.latencyMs);
      const deg = new Map();
      for (const e of edges) {
        deg.set(e.a, (deg.get(e.a) || 0) + 1);
        deg.set(e.b, (deg.get(e.b) || 0) + 1);
      }
      const nCount = orbiters.length;
      for (let i = 0; i < nCount; i++) {
        const a = orbiters[i];
        const offsets = [1, 3, Math.floor(nCount / 2)];
        for (const off of offsets) {
          if ((deg.get(a.id) || 0) >= 6) break;
          const b = orbiters[(i + off) % nCount];
          if (a.id === b.id) continue;
          const col = a.node.tier === 'edge' || b.node.tier === 'edge' ? '#A78BFA' : '#5EF2C0';
          const before = edges.length;
          addEdge(a.id, b.id, col, 0.56);
          if (edges.length > before) {
            deg.set(a.id, (deg.get(a.id) || 0) + 1);
            deg.set(b.id, (deg.get(b.id) || 0) + 1);
          }
        }
      }

      this.matrixEdges = edges.slice(0, this.maxMatrixEdges);
    }

    _syncPackets() {
      const prevT = new Map();
      for (const old of this.packets) {
        if (old.key) prevT.set(old.key, old.t);
      }
      const next = [];
      const THREE = this.THREE;
      const pushPacket = (key, spec) => {
        spec.key = key;
        if (prevT.has(key)) spec.t = prevT.get(key);
        next.push(spec);
      };

      // 1. Peer-to-peer planet-to-planet matrix data streams (bidirectional!)
      for (const edge of this.matrixEdges) {
        const pa = this.planets.get(edge.a);
        const pb = this.planets.get(edge.b);
        if (!pa || !pb) continue;
        const pairBw = Math.max(pa.bwNorm || 0, pb.bwNorm || 0);
        const count = pairBw > 0.55 ? 3 : pairBw > 0.25 ? 2 : 1;
        for (let c = 0; c < count; c++) {
          const rev = c % 2 === 1;
          const from = rev ? edge.b : edge.a;
          const to = rev ? edge.a : edge.b;
          pushPacket(`m:${from}>${to}#${c}`, {
            from,
            to,
            kind: 'mesh',
            isMatrix: true,
            t: (Math.random() + c / count) % 1,
            speed: 0.16 + pairBw * 0.34 + ((c * 0.037) % 0.08),
            tailLen: 0.07 + pairBw * 0.07,
            color: edge.color.clone(),
            size: 6.2 + pairBw * 4.4,
          });
        }
      }

      // 2. Alloy telemetry curves (every world -> graf) & core mesh (every world <-> hex)
      for (const p of this.planets.values()) {
        if (p.id !== 'graf') {
          const count = p.id === 'hex' || p.bwNorm > 0.45 ? 2 : 1;
          for (let c = 0; c < count; c++) {
            pushPacket(`a:${p.id}>graf#${c}`, {
              from: p.id,
              to: 'graf',
              kind: 'alloy',
              isMatrix: false,
              t: (Math.random() + c * 0.5) % 1,
              speed: 0.24 + ((c * 0.055) % 0.14),
              tailLen: 0.08,
              color: new THREE.Color('#FF8A2B'),
              size: 7.4,
            });
          }
        }
        if (p.id !== 'hex') {
          const count = p.bwNorm > 0.5 ? 2 : 1;
          const col = new THREE.Color(
            p.node.tier === 'edge' ? '#A78BFA' : p.node.tier === 'workstation' ? '#38BDF8' : '#5EF2C0',
          );
          for (let c = 0; c < count; c++) {
            const rev = c % 2 === 1;
            const from = rev ? 'hex' : p.id;
            const to = rev ? p.id : 'hex';
            pushPacket(`c:${from}>${to}#${c}`, {
              from,
              to,
              kind: 'mesh',
              isMatrix: false,
              t: (Math.random() + c / count) % 1,
              speed: 0.2 + p.bwNorm * 0.38 + ((c * 0.041) % 0.08),
              tailLen: 0.085 + p.bwNorm * 0.06,
              color: col,
              size: 6.8 + p.bwNorm * 4.2,
            });
          }
        }
      }

      // 3. Live WAN packets streaming between UDR7 Warp-Gate and hex!
      for (let w = 0; w < 8; w++) {
        pushPacket(`w:gate>hex#${w}`, {
          from: '__unifi_gate__',
          to: 'hex',
          kind: 'mesh',
          isMatrix: false,
          t: w / 8,
          speed: 0.34 + (w % 2) * 0.12,
          tailLen: 0.095,
          color: new THREE.Color(w % 2 === 0 ? '#5EF2C0' : '#FF8A2B'),
          size: 8.6,
        });
      }
      this.packets = next.slice(0, this.maxPackets);
    }

    /**
     * Populates true network topology Internet streams:
     * 1) Planet <-> UniFi UDR7 Warp-Gate feeder packets (all planet Internet traffic goes THROUGH UDR7!)
     * 2) UniFi UDR7 ONLY -> Deep Outer Universe outward plume (amber outbound TX / cyan inbound RX)
     */
    _syncOutwardPackets() {
      const THREE = this.THREE;
      const prevT = new Map();
      for (const old of this.outwardPackets) {
        if (old.key) prevT.set(old.key, old.t);
      }
      const next = [];
      const wanTotalMbps = this.unifi && this.unifi.available ? this.unifi.wan.totalBps / 1e6 : 14;
      const wanRxMbps = this.unifi && this.unifi.available ? this.unifi.wan.rxBps / 1e6 : 10;
      const wanTxMbps = this.unifi && this.unifi.available ? this.unifi.wan.txBps / 1e6 : 4;
      const wanNorm = Math.min(1, Math.log10(Math.max(1, wanTotalMbps)) / 2.4);
      const rxBoost = Math.min(1, Math.log10(Math.max(0.5, wanRxMbps) * 2) / 2.4);
      const txBoost = Math.min(1, Math.log10(Math.max(0.5, wanTxMbps) * 2) / 2.4);

      // 1. SOLE Internet Gateway -> Outward Universe radial plume (UniFi UDR7 ONLY!)
      const udrRayCount = 52;
      const fanAngles = [0, -0.07, 0.07, -0.14, 0.14, -0.21, 0.21];
      for (let i = 0; i < udrRayCount; i++) {
        const outbound = i % 2 === 0;
        const key = `udr-space#${i}`;
        const fan = fanAngles[i % fanAngles.length];
        const fanY = ((((i * 7) % 5) - 2) / 2) * 0.13;
        const dirBoost = outbound ? txBoost : rxBoost;
        next.push({
          key,
          mode: 'space',
          outbound,
          reach: 460,
          fan,
          fanY,
          t: prevT.has(key) ? prevT.get(key) : (i / udrRayCount + Math.random() * 0.1) % 1,
          speed: 0.28 + dirBoost * 0.44 + ((i * 0.029) % 0.12),
          tailLen: 0.085 + dirBoost * 0.085,
          color: new THREE.Color(outbound ? '#FFB347' : '#38BDF8'),
          size: (outbound ? 8.6 : 8.2) + dirBoost * 4.2,
        });
      }

      // 2. All Planet Internet Traffic routing directly THROUGH the UniFi UDR7 Warp-Gate!
      const wanPeers = [...this.planets.values()].filter((p) => p.id !== 'hex');
      for (const p of wanPeers) {
        const isPrimaryWan =
          p.id === 'cf-tunnel' ||
          p.id === 'nixnet' ||
          p.id === 'whi' ||
          p.id === 'for' ||
          p.id === 'red' ||
          p.id === 'pihole' ||
          p.node.tier === 'workstation' ||
          p.id === 'larry';
        const cnt = p.id === 'cf-tunnel' || p.id === 'vic' || p.id === 'fnix' || p.id === 'larry'
          ? 6
          : isPrimaryWan
            ? 4
            : 2;
        for (let c = 0; c < cnt; c++) {
          const outbound = c % 2 === 0; // outbound: planet -> UDR7; inbound: UDR7 -> planet
          const key = `feeder:${p.id}#${c}`;
          next.push({
            key,
            mode: 'feeder',
            hostId: p.id,
            outbound,
            t: prevT.has(key) ? prevT.get(key) : (c / cnt + Math.random() * 0.15) % 1,
            speed: 0.24 + (p.bwNorm || 0) * 0.34 + wanNorm * 0.16 + ((c * 0.031) % 0.09),
            tailLen: 0.075 + (p.bwNorm || 0) * 0.06,
            color: new THREE.Color(outbound ? '#FFB347' : '#38BDF8'),
            size: 6.4 + (p.bwNorm || 0) * 3.8,
          });
        }
      }

      this.outwardPackets = next.slice(0, this.maxOutwardPackets);
    }

    _syncHudBadges() {
      const camBadge = document.getElementById('topo-cam-status');
      const autoBtn = document.getElementById('topo-auto-btn');
      const bwBadge = document.getElementById('topo-topbw-badge');
      const solarEl = document.getElementById('topo-stat-solar');
      const gateEl = document.getElementById('topo-stat-gate');
      const speedEl = document.getElementById('topo-stat-speed');
      const spanEl = document.getElementById('topo-stat-span');

      const modeTag = this.layoutMode === 'sphere' ? '3D SPHERE' : 'GALAXY';
      if (camBadge) {
        if (this._alertChoreo.active) {
          camBadge.textContent = `${this._alertChoreo.simulated ? 'ALERT DRILL' : 'LIVE ALERT'} · ${String(this._alertChoreo.hostId || 'graf').toUpperCase()}`;
        } else if (!this.cam.autoPilot) camBadge.textContent = `CAM PAUSED · ${modeTag}`;
        else if (this.cam.preset === 'director') camBadge.textContent = `DIRECTOR · ${this.directorShotLabel}`;
        else if (this.cam.preset === 'warpgate') camBadge.textContent = 'WEBGL 3D · NEBIUS US-CENTRAL1 GATE';
        else if (this.followTopBw && this.topBwNode) camBadge.textContent = `WEBGL 3D · TRACKING ${(this.topBwNode.label || this.topBwNode.id).toUpperCase()}`;
        else camBadge.textContent = `WEBGL ${modeTag} · ${this.cam.preset === 'orbit' ? 'FLYING' : this.cam.preset.toUpperCase()}`;
      }
      if (autoBtn) {
        autoBtn.classList.toggle('active', this.cam.autoPilot);
        autoBtn.setAttribute('aria-pressed', String(this.cam.autoPilot));
        autoBtn.textContent = this.cam.autoPilot ? 'Auto-Cam: ON' : 'Auto-Cam: OFF';
      }
      if (bwBadge && this.topBwNode && window.GrafCharts) {
        const rate = window.GrafCharts.fmtBytesRate(this._nodeBandwidth(this.topBwNode), true);
        bwBadge.textContent = `LARGEST WORLD: ${this.topBwNode.label || this.topBwNode.id} · ${rate}`;
      }
      if (solarEl) {
        solarEl.textContent = this._hgxTarget > 0.5
          ? `8x H200 HGX: ${Math.round(this.hexPowerW)}W · 1.1 TB HBM3e · 400G IB`
          : `H200 CORE: ${Math.round(this.hexPowerW)}W · ${Math.round(this.hexGpuTempC)}°C`;
      }
      if (gateEl && window.GrafCharts) {
        if (this.unifi && this.unifi.available) {
          gateEl.textContent = this._hgxTarget > 0.5
            ? `NEBIUS GATE: ${window.GrafCharts.fmtBytesRate(this.unifi.wan.totalBps, true)} · 400G QUANTUM-2 IB`
            : `NEBIUS GATE: ${window.GrafCharts.fmtBytesRate(this.unifi.wan.totalBps, true)} · ${this.scale8x ? 'IB' : 'VPC'} ${window.GrafCharts.fmtBytesRate(this.unifi.lan.totalBps, true)}`;
        } else {
          gateEl.textContent = 'NEBIUS GATE: us-central1 LIVE';
        }
      }
      if (speedEl && this.topCpuNode) {
        speedEl.textContent = `FASTEST ORBIT: ${this.topCpuNode.label || this.topCpuNode.id} · ${Math.round(this.topCpuNode.cpuPct || 0)}% LOAD`;
      }
      if (spanEl) {
        const orbiters = [...this.planets.values()].filter((p) => p.id !== 'hex' && Number.isFinite(p.latencyMs));
        if (orbiters.length) {
          orbiters.sort((a, b) => a.latencyMs - b.latencyMs);
          const fast = orbiters[0];
          const far = orbiters[orbiters.length - 1];
          spanEl.textContent = `RTT SPAN: ${fast.node.label || fast.id} ${this._fmtLatency(fast.latencyMs)} -> ${far.node.label || far.id} ${this._fmtLatency(far.latencyMs)}`;
        }
      }
    }

    /* ========================================================================
       PLANET HOVER TOOLTIP & CLICK-TO-INSPECT (ZERO MOUSE CAMERA HIJACKING)
       ======================================================================== */

    _hitTest(clientX, clientY, isTouch = false) {
      if (!this.webglReady) return null;
      const rect = this.canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      this.pointerNdc.x = (mx / rect.width) * 2 - 1;
      this.pointerNdc.y = -(my / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);

      const meshes = [];
      for (const p of this.planets.values()) {
        if (this._isPlanetVisible(p) && p.mesh) meshes.push(p.mesh);
      }
      if (this.warpGate) {
        meshes.push(this.warpGate.outerRing, this.warpGate.portalDisc);
      }
      const hits = this.raycaster.intersectObjects(meshes, false);
      if (hits.length > 0 && hits[0].object?.userData?.hostId) {
        const hid = hits[0].object.userData.hostId;
        if (hid === '__unifi_gate__') return { id: '__unifi_gate__', isWarpGate: true };
        const p = this.planets.get(hid);
        return p ? p.node : null;
      }

      const pad = isTouch ? 24 : 11;
      const sorted = [...this.projectedHud].sort((a, b) => a.dist - b.dist);
      for (const item of sorted) {
        const dx = mx - item.sx;
        const dy = my - item.sy;
        const r = item.screenR + pad;
        if (dx * dx + dy * dy <= r * r) {
          return item.planet.node;
        }
      }
      return null;
    }

    _bindEvents() {
      window.addEventListener('resize', () => this._resize());

      this.canvas.addEventListener('mousemove', (ev) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = ev.clientX - rect.left;
        const my = ev.clientY - rect.top;
        if (mx < 0 || my < 0 || mx > rect.width || my > rect.height) return;
        const hit = this._hitTest(ev.clientX, ev.clientY, false);
        this.hoveredId = hit ? hit.id : null;
        this.canvas.style.cursor = hit ? 'pointer' : 'default';
        this._renderTooltip(hit, mx, my);
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.hoveredId = null;
        this.canvas.style.cursor = 'default';
        this.tooltip.classList.add('hidden');
      });

      this.canvas.addEventListener('click', (ev) => {
        const hit = this._hitTest(ev.clientX, ev.clientY, this.w < 640);
        if (!hit) return;
        if (hit.isWarpGate) {
          window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'constellation', hostId: 'udr7' } }));
          if (this.isFullscreen()) this.exitFullscreen();
          document.getElementById('unifi-gateway')?.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'constellation', hostId: hit.id } }));
        if (this.onSelectHost) {
          this.onSelectHost(hit.id);
        }
      });

      // Keyboard World Navigator: arrows cycle planets, Enter opens deep-dive, 1-6 switch camera presets
      this.canvas.addEventListener('keydown', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
        const presetKeys = {
          '1': 'director',
          '2': 'orbit',
          '3': 'top',
          '4': 'edge',
          '5': 'topbw',
          '6': 'warpgate',
        };
        if (presetKeys[ev.key]) {
          ev.preventDefault();
          this.setCameraPreset(presetKeys[ev.key]);
          return;
        }
        if (ev.key === 'Escape') {
          this.kbdFocusedId = null;
          this.tooltip.classList.add('hidden');
          return;
        }
        const visible = [...this.planets.values()].filter((p) => this._isPlanetVisible(p)).map((p) => p.id);
        if (!visible.length) return;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          const dir = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1;
          const curIdx = this.kbdFocusedId ? visible.indexOf(this.kbdFocusedId) : -1;
          const nextId = visible[(curIdx + dir + visible.length) % visible.length];
          this.kbdFocusedId = nextId;
          const p = this.planets.get(nextId);
          if (p) {
            const pr = this._projectToScreen(p.pos);
            if (pr) this._renderTooltip(p.node, pr.sx, pr.sy);
            window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'constellation', hostId: nextId } }));
          }
          this._ensureLoop();
          return;
        }
        if ((ev.key === 'Enter' || ev.key === ' ') && this.kbdFocusedId) {
          ev.preventDefault();
          if (this.onSelectHost) this.onSelectHost(this.kbdFocusedId);
        }
      });

      this.canvas.addEventListener('blur', () => {
        this.kbdFocusedId = null;
        this.tooltip.classList.add('hidden');
      });
    }

    highlightHosts(hostIds) {
      this._linkedHostIds.clear();
      for (const id of hostIds || []) {
        if (id === 'udr7' || this.planets.has(id)) {
          this._linkedHostIds.add(id);
        }
      }
      if (!this._linkedHostIds.size) return;
      this._linkedHostUntil = performance.now() + 4500;
      this._ensureLoop();
    }

    setAlertChoreography(opts) {
      if (!opts || !opts.active) {
        this._alertChoreo.active = false;
        this._syncHudBadges();
        return;
      }
      const target = opts.hostId && this.planets.has(opts.hostId) ? opts.hostId : 'graf';
      this._alertChoreo = {
        active: true,
        simulated: Boolean(opts.simulated),
        hostId: target,
        ruleName: opts.ruleName || 'SLO Alert',
        until: performance.now() + Math.max(4000, Number(opts.durationMs) || 9500),
      };
      this._syncHudBadges();
      this._ensureLoop();
    }

    setPresence(snap) {
      if (!snap) return;
      this._presence = {
        viewers: Math.max(1, Number(snap.viewers) || 1),
        asksLast5m: Math.max(0, Number(snap.asksLast5m) || 0),
      };
    }

    _resize() {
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
        // perf-v10: exact rounded physical backing pixels for crisp pixel-snapped planet labels
        this.hudCanvas.width = Math.round(this.w * hudDpr);
        this.hudCanvas.height = Math.round(this.h * hudDpr);
        this.hudCtx.setTransform(hudDpr, 0, 0, hudDpr, 0, 0);
      }
      if (this.cam.preset === 'orbit' || this.cam.preset === 'director') {
        const fp = this._framingProfile();
        this.cam.targetDist = fp.dist;
        if (this.cam.targetFocus && this.directorShotIdx === 0) {
          this.cam.targetFocus.set(0, fp.offsetY, 0);
        }
      }
      if (this.webglReady && !this.inViewport) {
        this._renderSingleFrame();
      }
    }

    /**
     * perf-v10: Adaptive quality guard for phones & weak GPUs.
     * If rolling frame time stays above ~40ms: step 1 halves nebula curtains, step 2 drops all curtains,
     * step 3 lowers WebGL pixel ratio to 0.80x, step 4 lowers WebGL pixel ratio to 0.65x.
     * Steps back up smoothly when frame time recovers below 24ms.
     */
    _applyQualityStep(step) {
      this._qualityStep = step;
      if (this.nebulaClouds && this.nebulaClouds.length) {
        const keepCount = step === 0 ? this.nebulaClouds.length : step === 1 ? (this.nebulaClouds.length > 2 ? 2 : 0) : 0;
        for (let i = 0; i < this.nebulaClouds.length; i++) {
          this.nebulaClouds[i].mesh.visible = i < keepCount;
        }
      }
      const nextScale = step <= 2 ? 1.0 : step === 3 ? 0.8 : 0.65;
      if (Math.abs(nextScale - this._dprScale) >= 0.02) {
        this._dprScale = nextScale;
        if (this.webglReady) {
          this.renderer.setPixelRatio(this._effectiveDpr());
          this.renderer.setSize(this.w, this.h, false);
        }
      }
    }

    _updateDprGovernor(rawMs, now) {
      if (rawMs > 400) return; // ignore tab-switch pause spikes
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

    _renderTooltip(node, mx, my) {
      if (!node) {
        this.tooltip.classList.add('hidden');
        return;
      }
      this.tooltip.classList.remove('hidden');
      this.tooltip.innerHTML = '';

      if (node.isWarpGate) {
        const u = this.unifi;
        const h4 = document.createElement('h4');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = u?.gateway?.model || 'UniFi Dream Router 7';
        const badge = document.createElement('span');
        badge.className = 'tier-tag core';
        badge.textContent = '2.5G WARP-GATE';
        h4.appendChild(nameSpan);
        h4.appendChild(badge);
        this.tooltip.appendChild(h4);

        const role = document.createElement('div');
        role.className = 'tt-role';
        role.textContent = 'Live Internet WAN + Wired & Wi-Fi 7 LAN Gateway';
        this.tooltip.appendChild(role);

        if (u && u.available && window.GrafCharts) {
          const grid = document.createElement('div');
          grid.className = 'tt-grid';
          for (const [k, v] of [
            ['WAN DOWN', window.GrafCharts.fmtBytesRate(u.wan.rxBps, true)],
            ['WAN UP', window.GrafCharts.fmtBytesRate(u.wan.txBps, true)],
            ['LAN FABRIC', window.GrafCharts.fmtBytesRate(u.lan.totalBps, true)],
            ['CLIENTS', `${u.lan.totalClients} (${u.lan.wiredClients}W/${u.lan.wirelessClients}WF)`],
          ]) {
            const cell = document.createElement('div');
            cell.textContent = `${k}: ${v}`;
            grid.appendChild(cell);
          }
          this.tooltip.appendChild(grid);
        }

        const cta = document.createElement('div');
        cta.className = 'tt-cta';
        cta.textContent = 'Click Warp-Gate to jump to live UniFi charts →';
        this.tooltip.appendChild(cta);
      } else {
        const bw = window.GrafCharts.fmtBytesRate(this._nodeBandwidth(node), true);
        const latTxt =
          node.id === 'hex'
            ? '0 ms (Origin)'
            : `${this._fmtLatency(node.latencyMs)} (${node.latencySource === 'icmp' ? 'ICMP' : 'Bridge'})`;

        const h4 = document.createElement('h4');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = node.id;
        const badge = document.createElement('span');
        badge.className = `tier-tag ${node.tier}`;
        badge.textContent = node.badge;
        h4.appendChild(nameSpan);
        h4.appendChild(badge);
        this.tooltip.appendChild(h4);

        const role = document.createElement('div');
        role.className = 'tt-role';
        role.textContent = `${node.role} · ${node.os} ${node.arch}`;
        this.tooltip.appendChild(role);

        const grid = document.createElement('div');
        grid.className = 'tt-grid';
        const pObj = this.planets.get(node.id);
        const spdTxt =
          node.id === 'hex'
            ? `${node.cpuPct.toFixed(1)}% CPU (Core)`
            : `${node.cpuPct.toFixed(1)}% CPU (${(pObj?.linearSpeed || 0).toFixed(0)} u/s)`;
        for (const [k, v] of [
          ['SIZE · BW', bw],
          ['DIST · RTT', latTxt],
          ['SPEED · CPU', spdTxt],
          ['RAM', `${node.ramPct.toFixed(1)}% (${node.ramTotalGb}G)`],
        ]) {
          const cell = document.createElement('div');
          cell.textContent = `${k}: ${v}`;
          grid.appendChild(cell);
        }
        this.tooltip.appendChild(grid);

        const cta = document.createElement('div');
        cta.className = 'tt-cta';
        cta.textContent = 'Click planet for live single-host deep dive →';
        this.tooltip.appendChild(cta);
      }

      const tx = mx + 290 > this.w ? Math.max(12, mx - 270) : mx + 18;
      const ty = my + 165 > this.h ? Math.max(12, my - 150) : my + 12;
      this.tooltip.style.left = `${tx}px`;
      this.tooltip.style.top = `${ty}px`;
    }

    /* ========================================================================
       60FPS WEBGL SIMULATION + VOLUMETRIC PLASMA CONDUITS + DIRECTOR CAMERA
       ======================================================================== */

    _renderSingleFrame() {
      if (!this.webglReady) return;
      const now = performance.now();
      this._step(0.016, now);
      this.renderer.render(this.scene, this.camera);
      this._drawHudOverlay(now);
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

      if (document.hidden || !this.webglReady || !this.inViewport) {
        return;
      }

      // Smooth rAF dt so occasional main-thread SSE DOM updates or 120Hz/60Hz VSync jitter never jolt planet orbits
      const rawDt = Math.min(0.033, Math.max(0.001, rawMs / 1000));
      if (rawMs > 150) {
        this._smoothDt = rawDt;
      } else {
        this._smoothDt += (rawDt - this._smoothDt) * 0.28;
      }
      this._updateDprGovernor(rawMs, now);

      this._step(this._smoothDt, now);
      this.renderer.render(this.scene, this.camera);
      this._drawHudOverlay(now);
      this.raf = requestAnimationFrame((t) => this._loop(t));
    }

    _orbitPosition3D(r, angle, inc, nodeYaw, targetVec) {
      const lx = Math.cos(angle) * r;
      const lz = Math.sin(angle) * r;
      const ci = Math.cos(inc);
      const si = Math.sin(inc);
      const y1 = -lz * si;
      const z1 = lz * ci;
      const cy = Math.cos(nodeYaw);
      const sy = Math.sin(nodeYaw);
      targetVec.set(lx * cy + z1 * sy, y1, -lx * sy + z1 * cy);
      return targetVec;
    }

    _updatePlasmaRibbon(mesh, p0, ctrl, p1, halfWidth) {
      const posAttr = mesh.geometry.attributes.position;
      const segs = posAttr.count / 2 - 1;
      const camPos = this.camera.position;

      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const inv = 1 - t;
        const px = inv * inv * p0.x + 2 * inv * t * ctrl.x + t * t * p1.x;
        const py = inv * inv * p0.y + 2 * inv * t * ctrl.y + t * t * p1.y;
        const pz = inv * inv * p0.z + 2 * inv * t * ctrl.z + t * t * p1.z;

        // Tangent along Bezier
        const tx = 2 * inv * (ctrl.x - p0.x) + 2 * t * (p1.x - ctrl.x);
        const ty = 2 * inv * (ctrl.y - p0.y) + 2 * t * (p1.y - ctrl.y);
        const tz = 2 * inv * (ctrl.z - p0.z) + 2 * t * (p1.z - ctrl.z);

        // View vector -> cross(tangent, view) gives camera-facing ribbon normal!
        const vx = camPos.x - px;
        const vy = camPos.y - py;
        const vz = camPos.z - pz;
        let sx = ty * vz - tz * vy;
        let sy = tz * vx - tx * vz;
        let sz = tx * vy - ty * vx;
        const slen = Math.hypot(sx, sy, sz) || 1;
        const w = halfWidth * (0.45 + 0.55 * Math.sin(t * Math.PI));
        sx = (sx / slen) * w;
        sy = (sy / slen) * w;
        sz = (sz / slen) * w;

        posAttr.setXYZ(i * 2, px + sx, py + sy, pz + sz);
        posAttr.setXYZ(i * 2 + 1, px - sx, py - sy, pz - sz);
      }
      posAttr.needsUpdate = true;
    }

    _step(dt, now) {
      if (!this.orbitsPaused) {
        this.simTime += dt;
      }
      // Monotonic elapsed seconds since init (prevents float32 shader/phase drift on long-running tabs)
      const sec = Math.max(0, (now - this._startTime) * 0.001);
      if (this.starUniforms) this.starUniforms.uTime.value = sec;
      if (this.nebulaSkyDome) this.nebulaSkyDome.rotation.y += dt * 0.003;

      // 1. Animate hex Dyson Fusion Core, solar prominences & sentinel moons (billboard aligned after camera update)
      const powerNorm = Math.max(0.15, Math.min(1, this.hexPowerW / 170));
      const dPow = expDamp(3.0, dt);
      if (this.hexRig) {
        this.sunUniforms.uTime.value = sec;
        this.sunUniforms.uPower.value += (powerNorm - this.sunUniforms.uPower.value) * dPow;
        this.coronaRayUniforms.uTime.value = sec;
        this.coronaRayUniforms.uPower.value = this.sunUniforms.uPower.value;

        const hexPlanet = this.planets.get('hex');
        if (hexPlanet) {
          hexPlanet.bwNorm += ((hexPlanet.targetBwNorm ?? powerNorm) - hexPlanet.bwNorm) * dPow;
          hexPlanet.cpuNorm += ((hexPlanet.targetCpuNorm ?? 0.25) - hexPlanet.cpuNorm) * dPow;
        }
        const hexCpuNorm = hexPlanet?.cpuNorm || 0.25;
        const smoothPower = this.sunUniforms.uPower.value;
        const sunBreath = 1 + Math.sin(sec * 3.2) * 0.03 + smoothPower * 0.1;
        this.hexRig.sunMesh.scale.setScalar(sunBreath);
        this.hexRig.sunMesh.rotation.y += dt * (0.08 + hexCpuNorm * 0.45);
        this.hexRig.coronaMesh.scale.setScalar(sunBreath * (1.03 + Math.sin(sec * 4.5) * 0.04));
        const rayScale = 1 + smoothPower * 0.25 + Math.sin(sec * 2.5) * 0.05;
        this.hexRig.rayPlane.scale.setScalar(rayScale);

        for (const pr of this.hexRig.prominences) {
          pr.uniforms.uTime.value = sec;
          pr.uniforms.uSpeed.value = pr.baseSpeed * (0.85 + smoothPower * 0.85);
          pr.uniforms.uOpacity.value = 0.65 + smoothPower * 0.35;
          pr.mesh.rotation.y += dt * 0.07;
        }

        this.hexRig.gyro1.rotation.z += dt * 0.24;
        this.hexRig.gyro1.rotation.y += dt * 0.15;
        this.hexRig.gyro2.rotation.x -= dt * 0.19;
        this.hexRig.gyro2.rotation.z -= dt * 0.13;
        this.sunLight.intensity = 11.0 + smoothPower * 3.5;

        for (const m of this.hexRig.hexMoons) {
          if (!this.orbitsPaused) m.angle += m.speed * dt;
          m.mesh.position.set(
            Math.cos(m.angle) * m.dist,
            Math.sin(m.angle) * m.dist * Math.sin(m.tilt),
            Math.sin(m.angle) * m.dist * Math.cos(m.tilt),
          );
        }

        // Animate 8x H200 HGX 7-core sibling ring + 400G Quantum-2 InfiniBand mesh
        if (this.hexRig.hgx8Group) {
          const targetMix = this._hgxTarget || 0;
          this._hgxMix = (this._hgxMix || 0) + (targetMix - (this._hgxMix || 0)) * Math.min(1, dt * 3.4);
          const mix = this._hgxMix;
          if (mix > 0.005) {
            this.hexRig.hgx8Group.visible = true;
            const e = 1 - Math.pow(1 - mix, 3);
            this.hexRig.hgx8Group.rotation.y += dt * (0.42 + 0.22 * e);
            this.hexRig.ibRing1.rotation.z += dt * 0.85;
            this.hexRig.ibRing2.rotation.z -= dt * 0.65;
            this.hexRig.ibRing1.scale.setScalar(0.18 + 0.82 * e);
            this.hexRig.ibRing2.scale.setScalar(0.18 + 0.82 * e);
            const ibPulse = 0.78 + 0.22 * Math.sin(sec * 6.5);
            this.hexRig.ibRing1.material.opacity = 0.88 * e * ibPulse;
            this.hexRig.ibRing2.material.opacity = 0.72 * e;
            this.hexRig.spokeMat.opacity = 0.76 * e * ibPulse;
            this.hexRig.coreHaloMat.opacity = 0.85 * e;
            const ringR = 18 + 114 * e;
            const sPos = this.hexRig.spokePos;
            for (let hi = 0; hi < this.hexRig.hgxCores.length; hi++) {
              const c = this.hexRig.hgxCores[hi];
              const cx = Math.cos(c.angle) * ringR;
              const cy = Math.sin(sec * 3.2 + hi * 1.1) * 10 * e;
              const cz = Math.sin(c.angle) * ringR;
              c.group.position.set(cx, cy, cz);
              const sc = Math.max(0.04, e * (0.94 + 0.08 * Math.sin(sec * 4.5 + hi)));
              c.group.scale.setScalar(sc);
              c.mesh.rotation.y += dt * 0.65;
              c.halo.rotation.z += dt * 1.1;

              const base = hi * 6;
              sPos[base] = 0; sPos[base + 1] = 0; sPos[base + 2] = 0;
              sPos[base + 3] = cx; sPos[base + 4] = cy; sPos[base + 5] = cz;
            }
            this.hexRig.ibSpokeLines.geometry.attributes.position.needsUpdate = true;
          } else {
            this.hexRig.hgx8Group.visible = false;
          }
        }
      }

      // 2. Animate UniFi Dream Router 7 (UDR7) Hyperspace Warp-Gate!
      if (this.warpGate) {
        const wanMbps = this.unifi && this.unifi.available ? this.unifi.wan.totalBps / 1e6 : 12;
        const wanNorm = Math.min(1, Math.log10(Math.max(1, wanMbps)) / 2.6);
        this.portalUniforms.uTime.value = sec;
        this.portalUniforms.uFlow.value += (wanNorm - this.portalUniforms.uFlow.value) * dPow;
        const smoothWan = this.portalUniforms.uFlow.value;
        this.wanConduitUniforms.uTime.value = sec;
        this.wanConduitUniforms.uSpeed.value = 2.4 + smoothWan * 5.2;
        this.wanConduitUniforms.uOpacity.value = 0.42 + smoothWan * 0.48;
        this.warpGate.outerRing.rotation.z += dt * (0.35 + smoothWan * 0.9);
        this.warpGate.innerRing.rotation.z -= dt * (0.55 + smoothWan * 1.25);
        this.warpGate.accentRing.rotation.y += dt * 0.42;
      }

      // 3. Cosmic starfield, rotating data-dust belt & shooting meteors
      if (this.starField) this.starField.rotation.y += dt * 0.008;
      if (this.dustBelt) {
        const presenceBoost = 1 + Math.min(0.75, (this._presence.viewers - 1) * 0.1 + this._presence.asksLast5m * 0.07);
        this.dustBelt.rotation.y -= dt * 0.022 * presenceBoost;
        this.dustBelt.rotation.x = Math.sin(sec * 0.08) * 0.14;
      }
      if (this._alertChoreo.active && now >= this._alertChoreo.until) {
        this.setAlertChoreography({ active: false });
      }
      for (const met of this.meteors) {
        met.age += dt;
        if (met.age < 0) continue;
        if (met.age > met.dur) {
          met.mat.opacity = 0;
          met.age = -(3.5 + Math.random() * 6.5);
          const a = Math.random() * Math.PI * 2;
          const elev = (Math.random() - 0.5) * 1.3;
          const r = 460 + Math.random() * 240;
          met.start.set(Math.cos(a) * Math.cos(elev) * r, Math.sin(elev) * r, Math.sin(a) * Math.cos(elev) * r);
          met.dir.set(Math.random() - 0.5, (Math.random() - 0.5) * 0.6, Math.random() - 0.5).normalize();
          continue;
        }
        const frac = met.age / met.dur;
        const travel = frac * 310;
        const attr = met.line.geometry.attributes.position;
        const hx = met.start.x + met.dir.x * travel;
        const hy = met.start.y + met.dir.y * travel;
        const hz = met.start.z + met.dir.z * travel;
        attr.setXYZ(0, hx, hy, hz);
        attr.setXYZ(1, hx - met.dir.x * met.len, hy - met.dir.y * met.len, hz - met.dir.z * met.len);
        attr.needsUpdate = true;
        met.mat.opacity = Math.sin(frac * Math.PI) * 0.72;
      }

      // 4. Advance all 15 orbiting planets with frame-rate-independent exponential damping & C1 continuous phase integration
      const grafPlanet = this.planets.get('graf');
      const topId = this.topBwNode ? this.topBwNode.id : null;
      const dSize = expDamp(3.2, dt);
      const dOrbit = expDamp(2.0, dt);
      const dInc = expDamp(3.0, dt);
      const dSpd = expDamp(2.4, dt);
      const dBw = expDamp(2.2, dt);
      const dHover = expDamp(10.0, dt);
      const showMeshLinks = this.flowFilter === 'both' || this.flowFilter === 'mesh';

      for (const p of this.planets.values()) {
        if (p.id === 'hex') continue;

        p.size += (p.targetSize - p.size) * dSize;
        p.orbitR += (p.targetOrbitR - p.orbitR) * dOrbit;
        p.inc += (p.targetInc - p.inc) * dInc;
        p.speed += ((p.targetSpeed ?? p.speed) - p.speed) * dSpd;
        p.spinSpeed += ((p.targetSpinSpeed ?? p.spinSpeed) - p.spinSpeed) * dSpd;
        p.cpuNorm += ((p.targetCpuNorm ?? p.cpuNorm ?? 0) - (p.cpuNorm ?? 0)) * dSpd;
        p.bwNorm += ((p.targetBwNorm ?? p.bwNorm ?? 0) - (p.bwNorm ?? 0)) * dBw;

        if (!this.orbitsPaused) {
          p.angle = (p.angle + p.speed * dt) % (Math.PI * 2);
          p.mesh.rotation.y += p.spinSpeed * dt;
          if (p.cloudMesh) p.cloudMesh.rotation.y += p.spinSpeed * 1.45 * dt;
        }

        this._orbitPosition3D(p.orbitR, p.angle, p.inc, p.nodeYaw, p.pos);
        p.group.position.copy(p.pos);

        // Monotonic phase integration eliminates wall-clock frequency-modulation scale jiggle completely!
        const pulseFreq = 2.0 + p.bwNorm * 2.8 + (p.cpuNorm || 0) * 3.6;
        p.pulsePhase = (p.pulsePhase + dt * pulseFreq) % (Math.PI * 2);
        const pulseAmp = 0.025 + p.bwNorm * 0.068;
        const pulse = 1 + Math.sin(p.pulsePhase) * pulseAmp;
        const hovered = this.hoveredId === p.id;
        p.hoverMix += ((hovered ? 1 : 0) - p.hoverMix) * dHover;
        p.group.scale.setScalar(p.size * pulse * (1 + p.hoverMix * 0.12));
        p.atmosMat.uniforms.uIntensity.value = 0.72 + p.hoverMix * 0.58 + p.bwNorm * 0.6;

        if (p.bwNorm > 0.32 || p.id === topId) {
          const ringFreq = 0.48 + p.bwNorm * 0.58;
          p.ringPhase = (p.ringPhase + dt * ringFreq) % 1;
          p.pulseRing.scale.setScalar(1.0 + p.ringPhase * (1.25 + p.bwNorm * 0.75));
          p.pulseRingMat.opacity = (1 - p.ringPhase) * (p.id === topId ? 0.65 : 0.42);
        } else {
          p.pulseRingMat.opacity = 0;
        }

        if (p.moons && p.moons.length) {
          for (const m of p.moons) {
            if (!this.orbitsPaused) m.angle += m.speed * (0.7 + (p.cpuNorm || 0) * 1.1) * dt;
            m.mesh.position.set(
              Math.cos(m.angle) * m.dist,
              Math.sin(m.angle) * m.dist * Math.sin(m.tilt),
              Math.sin(m.angle) * m.dist * Math.cos(m.tilt),
            );
          }
        }

        p.orbitLine.scale.setScalar(p.orbitR);
        p.orbitLine.rotation.order = 'YXZ';
        p.orbitLine.rotation.set(p.inc, p.nodeYaw, 0);
        p.orbitMat.opacity = hovered ? 0.58 : p.id === topId ? 0.28 : 0.13;

        // Zero-allocation fixed-cadence ring buffer comet trail (identical length at 60/120/240Hz!)
        if (!this.orbitsPaused || p.trailCount === 0) {
          const activeTrailLen = Math.max(10, Math.min(44, p.targetTrailPts || 20));
          p.trailAccum += dt;
          if (p.trailCount === 0 || p.trailAccum >= 0.016) {
            p.trailAccum = p.trailCount === 0 ? 0 : Math.min(0.016, p.trailAccum - 0.016);
            p.trailHead = (p.trailHead + 1) % 44;
            const hi = p.trailHead * 3;
            p.trailBuf[hi] = p.pos.x;
            p.trailBuf[hi + 1] = p.pos.y;
            p.trailBuf[hi + 2] = p.pos.z;
            if (p.trailCount < 44) p.trailCount++;
          }
          const used = Math.min(p.trailCount, activeTrailLen);
          const attr = p.trailLine.geometry.attributes.position;
          const offset = 44 - used;
          const oldestSlot = (p.trailHead - (used - 1) + 44) % 44;
          const ox = p.trailBuf[oldestSlot * 3];
          const oy = p.trailBuf[oldestSlot * 3 + 1];
          const oz = p.trailBuf[oldestSlot * 3 + 2];
          for (let i = 0; i < offset; i++) {
            attr.setXYZ(i, ox, oy, oz);
          }
          for (let j = 0; j < used - 1; j++) {
            const slot = (oldestSlot + j) % 44;
            const si = slot * 3;
            attr.setXYZ(offset + j, p.trailBuf[si], p.trailBuf[si + 1], p.trailBuf[si + 2]);
          }
          // Pin tip directly to live planet center so comet wake never separates from globe
          attr.setXYZ(43, p.pos.x, p.pos.y, p.pos.z);
          attr.needsUpdate = true;
          p.trailMat.opacity = 0.28 + (p.cpuNorm || 0) * 0.62;
        }

        if (p.meshBeam && showMeshLinks && p.meshBeam.visible) {
          const attr = p.meshBeam.geometry.attributes.position;
          attr.setXYZ(0, 0, 0, 0);
          attr.setXYZ(1, p.pos.x, p.pos.y, p.pos.z);
          attr.needsUpdate = true;
          p.meshBeamMat.opacity = hovered || p.bwNorm > 0.45 ? 0.26 + p.bwNorm * 0.28 : 0.14;
        }
      }

      // 5. Autonomous Director Tour & Preset Camera Choreography (updated BEFORE billboards/ribbons to eliminate 1-frame camera lag!)
      if (this.cam.autoPilot) {
        // perf-v10: apply responsive tablet/phone framing distance + vertical offset
        const fp = this._framingProfile();
        const baseD = fp.dist;
        const offY = fp.offsetY;
        if (this.cam.preset === 'director') {
          const shotIdx = Math.floor(sec / 11) % 5;
          if (shotIdx !== this.directorShotIdx) {
            this.directorShotIdx = shotIdx;
          }
          this.cam.targetYaw += 0.145 * dt;

          if (shotIdx === 0) {
            this.directorShotLabel = 'CELESTIAL SPHERE';
            this.cam.targetFocus.set(0, offY, 0);
            this.cam.targetPitch = 0.24 + Math.sin(sec * 0.35) * 0.28;
            this.cam.targetDist = baseD * 1.02;
          } else if (shotIdx === 1) {
            this.directorShotLabel = 'HEX SOLAR CORE & MOONS';
            if (grafPlanet) this.cam.targetFocus.copy(grafPlanet.pos).multiplyScalar(0.35);
            else this.cam.targetFocus.set(0, offY, 0);
            this.cam.targetPitch = 0.2 + Math.sin(sec * 0.5) * 0.18;
            this.cam.targetDist = this._closeFlybyDist(395, 470);
          } else if (shotIdx === 2 && this.topBwNode) {
            const tp = this.planets.get(this.topBwNode.id);
            this.directorShotLabel = `FLYBY · ${this.topBwNode.id.toUpperCase()}`;
            if (tp) this.cam.targetFocus.copy(tp.pos).multiplyScalar(0.84);
            this.cam.targetPitch = 0.24 + Math.sin(sec * 0.45) * 0.2;
            this.cam.targetDist = this._closeFlybyDist(295, 375);
          } else if (shotIdx === 3 && this.warpGate) {
            this.directorShotLabel = 'UNIFI UDR7 WARP-GATE';
            this.cam.targetFocus.copy(this.warpGate.pos).multiplyScalar(0.72);
            this.cam.targetPitch = 0.26 + Math.sin(sec * 0.4) * 0.14;
            this.cam.targetDist = this._closeFlybyDist(300, 380);
          } else {
            this.directorShotLabel = 'POLAR LATENCY SHELLS';
            this.cam.targetFocus.set(0, offY, 0);
            this.cam.targetPitch = 1.08 + Math.sin(sec * 0.3) * 0.16;
            this.cam.targetDist = baseD * 1.16;
          }
        } else if (this.cam.preset === 'orbit') {
          this.cam.targetYaw += 0.14 * dt;
          this.cam.targetPitch = 0.18 + Math.sin(sec * 0.32) * 0.46;
          this.cam.targetDist = baseD + Math.cos(sec * 0.24) * (baseD * 0.1);
          this.cam.targetFocus.set(0, offY, 0);
        } else if (this.cam.preset === 'warpgate' && this.warpGate) {
          this.cam.targetYaw += 0.12 * dt;
          this.cam.targetFocus.copy(this.warpGate.pos).multiplyScalar(0.74);
          this.cam.targetPitch = 0.24 + Math.sin(sec * 0.4) * 0.14;
        } else if (this.followTopBw && this.topBwNode) {
          this.cam.targetYaw += 0.14 * dt;
          const tp = this.planets.get(this.topBwNode.id);
          if (tp) {
            this.cam.targetFocus.copy(tp.pos).multiplyScalar(0.84);
            this.cam.targetPitch = 0.24 + Math.sin(sec * 0.45) * 0.22;
          }
        } else {
          this.cam.targetYaw += (this.cam.preset === 'top' ? 0.1 : 0.13) * dt;
        }
      }

      const camLerp = expDamp(2.8, dt);
      this.cam.yaw += (this.cam.targetYaw - this.cam.yaw) * camLerp;
      this.cam.pitch += (this.cam.targetPitch - this.cam.pitch) * camLerp;
      this.cam.dist += (this.cam.targetDist - this.cam.dist) * camLerp;
      this.cam.focus.lerp(this.cam.targetFocus, camLerp);

      const cp = Math.cos(this.cam.pitch);
      const sp = Math.sin(this.cam.pitch);
      const cy = Math.cos(this.cam.yaw);
      const sy = Math.sin(this.cam.yaw);
      this.camera.position.set(
        this.cam.focus.x + this.cam.dist * cp * sy,
        this.cam.focus.y + this.cam.dist * sp,
        this.cam.focus.z + this.cam.dist * cp * cy,
      );
      this.camera.lookAt(this.cam.focus);
      this.camera.updateMatrixWorld();

      // 5b. Align all camera-facing billboards, pulse rings & volumetric plasma conduits with CURRENT-frame camera!
      if (this.nebulaClouds) {
        for (const nc of this.nebulaClouds) {
          if (!nc.mesh.visible) continue; // perf-v10: skip hidden curtains when quality guard steps down
          nc.spin += dt * nc.spinSpeed;
          nc.breathPhase = (nc.breathPhase + dt * 0.35) % (Math.PI * 2);
          nc.uniforms.uBreath.value = 0.92 + 0.08 * Math.sin(nc.breathPhase);
          nc.mesh.lookAt(this.camera.position);
          nc.mesh.rotateZ(nc.spin);
        }
      }
      if (this.hexRig) {
        this.hexRig.rayPlane.lookAt(this.camera.position);
      }
      const topConduitIds = this.topConduitIds;
      for (const p of this.planets.values()) {
        if (p.id === 'hex') continue;
        if (p.pulseRingMat.opacity > 0.001) {
          p.pulseRing.lookAt(this.camera.position);
        }
        if (p.plasmaConduit) {
          const hovered = this.hoveredId === p.id;
          const activeConduit = (topConduitIds.has(p.id) || hovered) && this._isPlanetVisible(p) && this.flowFilter !== 'alloy';
          if (activeConduit) {
            p.plasmaConduit.visible = true;
            p.conduitUniforms.uTime.value = sec;
            p.conduitUniforms.uSpeed.value = 2.6 + p.bwNorm * 4.5;
            p.conduitUniforms.uOpacity.value = hovered ? 0.85 : p.id === topId ? 0.68 : 0.42;
            this._tmpMid.copy(p.pos).multiplyScalar(0.5);
            this._tmpMid.y += 28;
            this._updatePlasmaRibbon(p.plasmaConduit, p.pos, this._tmpMid, this.hexRig.group.position, hovered || p.id === topId ? 1.85 : 1.15);
          } else {
            p.plasmaConduit.visible = false;
            p.conduitUniforms.uOpacity.value = 0;
          }
        }
      }

      // 6. Arched Alloy telemetry curves -> graf (skip geometry work when Alloy flow filter is hidden)
      const showAlloy = this.flowFilter === 'both' || this.flowFilter === 'alloy';
      if (grafPlanet && showAlloy) {
        const gPos = grafPlanet.pos;
        for (const p of this.planets.values()) {
          if (!p.alloyArc || !p.alloyArc.visible) continue;
          const attr = p.alloyArc.geometry.attributes.position;
          const segs = 20;
          const mx = (p.pos.x + gPos.x) * 0.5;
          const my = (p.pos.y + gPos.y) * 0.5 + 34;
          const mz = (p.pos.z + gPos.z) * 0.5;
          for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const inv = 1 - t;
            attr.setXYZ(
              i,
              inv * inv * p.pos.x + 2 * inv * t * mx + t * t * gPos.x,
              inv * inv * p.pos.y + 2 * inv * t * my + t * t * gPos.y,
              inv * inv * p.pos.z + 2 * inv * t * mz + t * t * gPos.z,
            );
          }
          attr.needsUpdate = true;
          const hot = this.hoveredId === p.id || this.hoveredId === 'graf';
          p.alloyArcMat.opacity = hot ? 0.56 : 0.16;
        }
      }

      // 6b. Full 3D Inter-Planetary WireGuard Mesh Matrix (planet <-> planet filaments)
      if (this.peerMatrixLines) {
        this.peerMatrixLines.visible = showMeshLinks;
        if (showMeshLinks) {
          const posAttr = this.peerMatrixLines.geometry.attributes.position;
          const colAttr = this.peerMatrixLines.geometry.attributes.color;
          let segIdx = 0;
          const hasHover = Boolean(this.hoveredId && this.hoveredId !== '__unifi_gate__');

          for (let ei = 0; ei < this.matrixEdges.length; ei++) {
            const edge = this.matrixEdges[ei];
            const pa = this.planets.get(edge.a);
            const pb = this.planets.get(edge.b);
            if (!pa || !pb || !this._isPlanetVisible(pa) || !this._isPlanetVisible(pb)) continue;

            const isHot = hasHover && (this.hoveredId === edge.a || this.hoveredId === edge.b);
            const pairBw = Math.max(pa.bwNorm || 0, pb.bwNorm || 0);
            const pulse = 0.8 + 0.2 * Math.sin(sec * 1.5 + ei * 0.73);
            const intensity = isHot
              ? 1.0
              : hasHover
                ? 0.14
                : (0.26 + pairBw * 0.42) * edge.weight * pulse;

            const v0 = segIdx * 2;
            const v1 = v0 + 1;
            posAttr.setXYZ(v0, pa.pos.x, pa.pos.y, pa.pos.z);
            posAttr.setXYZ(v1, pb.pos.x, pb.pos.y, pb.pos.z);

            const r = Math.min(1, edge.color.r * intensity);
            const g = Math.min(1, edge.color.g * intensity);
            const b = Math.min(1, edge.color.b * intensity);
            colAttr.setXYZ(v0, r, g, b);
            colAttr.setXYZ(v1, r, g, b);
            segIdx++;
          }
          this.peerMatrixLines.geometry.setDrawRange(0, segIdx * 2);
          posAttr.needsUpdate = true;
          colAttr.needsUpdate = true;
        }
      }

      // 7. Luminous 3D energy packets + laser tracer streaks flying across the full planet-to-planet matrix
      if (this.packetPoints && this.packetStreaks) {
        const posAttr = this.packetPoints.geometry.attributes.position;
        const colAttr = this.packetPoints.geometry.attributes.aColor;
        const sizeAttr = this.packetPoints.geometry.attributes.aSize;
        const stPosAttr = this.packetStreaks.geometry.attributes.position;
        const stColAttr = this.packetStreaks.geometry.attributes.color;
        let idx = 0;

        const evalPacketPos = (pk, aPos, bPos, tVal, out) => {
          if (pk.kind === 'alloy' || pk.from === '__unifi_gate__') {
            const mx = (aPos.x + bPos.x) * 0.5;
            const my = (aPos.y + bPos.y) * 0.5 + (pk.from === '__unifi_gate__' ? 52 : 34);
            const mz = (aPos.z + bPos.z) * 0.5 + (pk.from === '__unifi_gate__' ? -28 : 0);
            const inv = 1 - tVal;
            out.x = inv * inv * aPos.x + 2 * inv * tVal * mx + tVal * tVal * bPos.x;
            out.y = inv * inv * aPos.y + 2 * inv * tVal * my + tVal * tVal * bPos.y;
            out.z = inv * inv * aPos.z + 2 * inv * tVal * mz + tVal * tVal * bPos.z;
          } else {
            out.x = aPos.x + (bPos.x - aPos.x) * tVal;
            out.y = aPos.y + (bPos.y - aPos.y) * tVal;
            out.z = aPos.z + (bPos.z - aPos.z) * tVal;
          }
        };

        const headPt = this._headPt;
        const tailPt = this._tailPt;

        for (const pk of this.packets) {
          if (this.flowFilter !== 'both' && pk.kind !== this.flowFilter) continue;
          const aPos = pk.from === '__unifi_gate__' ? this.warpGate?.pos : this.planets.get(pk.from)?.pos;
          const bPos = this.planets.get(pk.to)?.pos;
          if (!aPos || !bPos) continue;
          if (pk.from !== '__unifi_gate__' && !this._isPlanetVisible(this.planets.get(pk.from))) continue;
          if (!this._isPlanetVisible(this.planets.get(pk.to))) continue;

          pk.t = (pk.t + pk.speed * dt) % 1;
          const tailT = Math.max(0, pk.t - (pk.tailLen || 0.08));
          evalPacketPos(pk, aPos, bPos, pk.t, headPt);
          evalPacketPos(pk, aPos, bPos, tailT, tailPt);

          posAttr.setXYZ(idx, headPt.x, headPt.y, headPt.z);
          colAttr.setXYZ(idx, pk.color.r, pk.color.g, pk.color.b);
          sizeAttr.setX(idx, pk.size);

          const sv0 = idx * 2;
          const sv1 = sv0 + 1;
          stPosAttr.setXYZ(sv0, tailPt.x, tailPt.y, tailPt.z);
          stPosAttr.setXYZ(sv1, headPt.x, headPt.y, headPt.z);
          stColAttr.setXYZ(sv0, pk.color.r * 0.08, pk.color.g * 0.08, pk.color.b * 0.08);
          stColAttr.setXYZ(
            sv1,
            Math.min(1, pk.color.r * 0.7 + 0.35),
            Math.min(1, pk.color.g * 0.7 + 0.35),
            Math.min(1, pk.color.b * 0.7 + 0.35),
          );
          idx++;
        }
        for (let i = idx; i < this.maxPackets; i++) sizeAttr.setX(i, 0);
        this.packetStreaks.geometry.setDrawRange(0, idx * 2);
        posAttr.needsUpdate = true;
        colAttr.needsUpdate = true;
        sizeAttr.needsUpdate = true;
        stPosAttr.needsUpdate = true;
        stColAttr.needsUpdate = true;
      }

      // 7b. True Network Topology WAN Routing: ALL Planet Internet traffic -> UniFi UDR7 -> Outward Universe ONLY!
      if (this.warpGate && this.wanFeederLines && this.outwardRays && this.outwardPacketPoints && this.outwardPacketStreaks) {
        this.wanFeederLines.visible = showMeshLinks;
        this.outwardRays.visible = showMeshLinks;
        this.outwardPacketPoints.visible = showMeshLinks;
        this.outwardPacketStreaks.visible = showMeshLinks;

        if (showMeshLinks) {
          const gPos = this.warpGate.pos;
          const gateHover = this.hoveredId === '__unifi_gate__';

          // A) Planet <-> UniFi UDR7 WAN Feeder Lines
          const fPos = this.wanFeederLines.geometry.attributes.position;
          const fCol = this.wanFeederLines.geometry.attributes.color;
          let fIdx = 0;
          for (const p of this.planets.values()) {
            if (p.id === 'hex' || !this._isPlanetVisible(p) || fIdx >= this.maxWanFeeders) continue;
            const isHot = gateHover || this.hoveredId === p.id;
            const isEdge = p.node.tier === 'edge' || p.id === 'cf-tunnel' || p.id === 'nixnet';
            const strength = isHot ? 0.92 : isEdge ? 0.34 + (p.bwNorm || 0) * 0.24 : 0.14 + (p.bwNorm || 0) * 0.3;
            const v0 = fIdx * 2;
            const v1 = v0 + 1;
            fPos.setXYZ(v0, p.pos.x, p.pos.y, p.pos.z);
            fPos.setXYZ(v1, gPos.x, gPos.y, gPos.z);
            fCol.setXYZ(v0, 0.96 * strength, 0.62 * strength, 0.22 * strength);
            fCol.setXYZ(v1, 0.22 * strength, 0.82 * strength, 1.0 * strength);
            fIdx++;
          }
          this.wanFeederLines.geometry.setDrawRange(0, fIdx * 2);
          fPos.needsUpdate = true;
          fCol.needsUpdate = true;

          // B) Batched bidirectional laser-streak packets (outwardRays geometry is static & cached!)
          const basis = this._udrBasis || { dx: -0.82, dy: 0.34, dz: 0.46, ux: -0.49, uz: -0.87 };
          const { dx, dy, dz, ux, uz } = basis;
          const pPos = this.outwardPacketPoints.geometry.attributes.position;
          const pCol = this.outwardPacketPoints.geometry.attributes.aColor;
          const pSiz = this.outwardPacketPoints.geometry.attributes.aSize;
          const sPos = this.outwardPacketStreaks.geometry.attributes.position;
          const sCol = this.outwardPacketStreaks.geometry.attributes.color;
          let pidx = 0;

          for (const pk of this.outwardPackets) {
            if (pidx >= this.maxOutwardPackets) break;
            let hx;
            let hy;
            let hz;
            let tx;
            let ty;
            let tz;
            let fade = 1;

            if (pk.mode === 'space') {
              const rx = dx + ux * pk.fan;
              const ry = dy + pk.fanY;
              const rz = dz + uz * pk.fan;
              const rl = Math.hypot(rx, ry, rz) || 1;
              const ndx = rx / rl;
              const ndy = ry / rl;
              const ndz = rz / rl;

              pk.t = (pk.t + pk.speed * dt) % 1;
              const headFrac = pk.outbound ? pk.t : 1 - pk.t;
              const tailFrac = pk.outbound ? Math.max(0, pk.t - pk.tailLen) : Math.min(1, 1 - pk.t + pk.tailLen);
              hx = gPos.x + ndx * (headFrac * pk.reach);
              hy = gPos.y + ndy * (headFrac * pk.reach);
              hz = gPos.z + ndz * (headFrac * pk.reach);
              tx = gPos.x + ndx * (tailFrac * pk.reach);
              ty = gPos.y + ndy * (tailFrac * pk.reach);
              tz = gPos.z + ndz * (tailFrac * pk.reach);
              fade = Math.sin(pk.t * Math.PI);
            } else {
              const p = this.planets.get(pk.hostId);
              if (!p || !this._isPlanetVisible(p)) continue;
              pk.t = (pk.t + pk.speed * dt) % 1;
              const a = pk.outbound ? p.pos : gPos;
              const b = pk.outbound ? gPos : p.pos;
              const tailT = Math.max(0, pk.t - pk.tailLen);
              hx = a.x + (b.x - a.x) * pk.t;
              hy = a.y + (b.y - a.y) * pk.t;
              hz = a.z + (b.z - a.z) * pk.t;
              tx = a.x + (b.x - a.x) * tailT;
              ty = a.y + (b.y - a.y) * tailT;
              tz = a.z + (b.z - a.z) * tailT;
              fade = 0.88;
            }

            pPos.setXYZ(pidx, hx, hy, hz);
            pCol.setXYZ(pidx, pk.color.r * fade, pk.color.g * fade, pk.color.b * fade);
            pSiz.setX(pidx, pk.size * (0.45 + 0.55 * fade));

            const sv0 = pidx * 2;
            const sv1 = sv0 + 1;
            sPos.setXYZ(sv0, tx, ty, tz);
            sPos.setXYZ(sv1, hx, hy, hz);
            sCol.setXYZ(sv0, pk.color.r * 0.06, pk.color.g * 0.06, pk.color.b * 0.06);
            sCol.setXYZ(
              sv1,
              Math.min(1, (pk.color.r * 0.72 + 0.32) * fade),
              Math.min(1, (pk.color.g * 0.72 + 0.32) * fade),
              Math.min(1, (pk.color.b * 0.72 + 0.32) * fade),
            );
            pidx++;
          }
          for (let i = pidx; i < this.maxOutwardPackets; i++) pSiz.setX(i, 0);
          this.outwardPacketStreaks.geometry.setDrawRange(0, pidx * 2);
          pPos.needsUpdate = true;
          pCol.needsUpdate = true;
          pSiz.needsUpdate = true;
          sPos.needsUpdate = true;
          sCol.needsUpdate = true;
        }
      }

      // 8. Expanding 3D shockwave ripples (shared geometry: dispose material only!)
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rip = this.ripples[i];
        rip.age += dt;
        if (rip.age >= rip.maxAge) {
          this.ripplesGroup.remove(rip.mesh);
          rip.mat.dispose();
          this.ripples.splice(i, 1);
          continue;
        }
        const frac = rip.age / rip.maxAge;
        rip.mesh.scale.setScalar(rip.baseScale * (1 + frac * 3.8));
        rip.mesh.lookAt(this.camera.position);
        rip.mat.opacity = (1 - frac) * 0.72;
      }

      if (now - this._lastHudBadgeSyncMs >= 500) {
        this._lastHudBadgeSyncMs = now;
        this._syncHudBadges();
      }
    }

    /* ========================================================================
       CRISP 2D RETINA HUD OVERLAY (SYNCED TO EXACT 3D WEBGL CAMERA MATRIX)
       ======================================================================== */

    _projectToScreen(vec3) {
      this._tmpVec.copy(vec3).project(this.camera);
      if (this._tmpVec.z > 1) return null;
      return {
        sx: (this._tmpVec.x * 0.5 + 0.5) * this.w,
        sy: (-this._tmpVec.y * 0.5 + 0.5) * this.h,
        dist: vec3.distanceTo(this.camera.position),
      };
    }

    _drawHudOverlay(now) {
      const ctx = this.hudCtx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.w, this.h);

      const compact = this.w < 640;
      const topId = this.topBwNode ? this.topBwNode.id : null;
      const fovRad = (this.camera.fov * Math.PI) / 180;
      const pxPerUnitAt1 = this.h / (2 * Math.tan(fovRad / 2));

      // 1. Geodesic latency shell beacon tags (desktop)
      const hudDpr = this._hudDpr();
      const snapHudPx = (v) => Math.round(v * hudDpr) / hudDpr;
      if (this.w >= 760 && this.latencyShellDefs) {
        ctx.save();
        ctx.font = '600 9.5px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const sh of this.latencyShellDefs) {
          const pr = this._projectToScreen(sh.tagVec);
          if (!pr || pr.sx < 75 || pr.sx > this.w - 75 || pr.sy < 52 || pr.sy > this.h - 42) continue;
          ctx.fillStyle = `#${sh.color.toString(16).padStart(6, '0')}`;
          ctx.globalAlpha = 0.56;
          ctx.fillText(sh.label, snapHudPx(pr.sx), snapHudPx(pr.sy));
        }
        ctx.restore();
      }

      // 2. UniFi UDR7 Hyperspace Warp-Gate floating beacon badge (cached offscreen sprite -> 1 drawImage/frame!)
      if (this.warpGate) {
        const gpr = this._projectToScreen(this.warpGate.pos);
        if (gpr && gpr.sx > 30 && gpr.sx < this.w - 30 && gpr.sy > 46 && gpr.sy < this.h - 36) {
          const gateR = Math.max(14, (28 / Math.max(40, gpr.dist)) * pxPerUnitAt1);
          const wanTxt =
            this.unifi && this.unifi.available && window.GrafCharts
              ? `H200 ${window.GrafCharts.fmtBytesRate(this.unifi.wan.totalBps, true)} · ${this.scale8x ? 'IB' : 'VPC'} ${window.GrafCharts.fmtBytesRate(this.unifi.lan.totalBps, true)}`
              : '400G QUANTUM-2 IB';
          const isGateHover = this.hoveredId === '__unifi_gate__';
          // perf-v10: render gate badge at exact display pixel ratio and pixel-snap on blit
          const dpr = hudDpr;
          const gateKey = `${compact ? 1 : 0}|${isGateHover ? 1 : 0}|${dpr}|${wanTxt}`;
          if (!this._gateBadge || this._gateBadge.key !== gateKey) {
            const title = 'NEBIUS US-CENTRAL1';
            const titleFont = compact ? '700 9.5px JetBrains Mono, monospace' : '700 10.5px JetBrains Mono, monospace';
            const subFont = compact ? '600 8px JetBrains Mono, monospace' : '600 8.5px JetBrains Mono, monospace';
            const tw = this._measureTextCached(ctx, titleFont, title);
            const sw = this._measureTextCached(ctx, subFont, wanTxt);
            const bw = Math.ceil(Math.max(tw, sw) + 14);
            const bh = compact ? 24 : 26;
            const pad = 2;
            const c = this._gateBadge?.canvas || document.createElement('canvas');
            const pxW = Math.round((bw + pad * 2) * dpr);
            const pxH = Math.round((bh + pad * 2) * dpr);
            c.width = pxW;
            c.height = pxH;
            const gctx = c.getContext('2d');
            gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            gctx.clearRect(0, 0, pxW / dpr, pxH / dpr);
            gctx.textAlign = 'center';
            gctx.textBaseline = 'middle';
            gctx.fillStyle = 'rgba(6, 14, 26, 0.84)';
            gctx.strokeStyle = isGateHover ? '#ffffff' : 'rgba(56, 189, 248, 0.56)';
            gctx.lineWidth = 1;
            this._roundRect(gctx, pad, pad, bw, bh, 6);
            gctx.fill();
            gctx.stroke();
            gctx.font = titleFont;
            gctx.fillStyle = '#38BDF8';
            gctx.fillText(title, snapHudPx(pad + bw * 0.5), snapHudPx(pad + (compact ? 7.5 : 8.5)));
            gctx.font = subFont;
            gctx.fillStyle = '#5EF2C0';
            gctx.fillText(wanTxt, snapHudPx(pad + bw * 0.5), snapHudPx(pad + (compact ? 17.5 : 19)));
            this._gateBadge = { key: gateKey, canvas: c, bw, bh, pad, drawW: pxW / dpr, drawH: pxH / dpr };
          }
          const gb = this._gateBadge;
          const bx = snapHudPx(Math.max(8, Math.min(this.w - gb.bw - 8, gpr.sx - gb.bw * 0.5)) - gb.pad);
          const by = snapHudPx(Math.max(48, Math.min(this.h - gb.bh - 38, gpr.sy + gateR + 8)) - gb.pad);
          ctx.drawImage(gb.canvas, bx, by, gb.drawW, gb.drawH);
        }
      }

      // 3. Project all visible planets
      const projected = [];
      const hexPowerScale = 1 + Math.max(0.15, Math.min(1, this.hexPowerW / 170)) * 0.1;
      for (const p of this.planets.values()) {
        if (!this._isPlanetVisible(p)) continue;
        const pr = this._projectToScreen(p.pos);
        if (!pr) continue;
        const worldR = p.id === 'hex' ? 70 * hexPowerScale : p.size;
        const screenR = Math.max(compact ? 11 : 13, (worldR / Math.max(40, pr.dist)) * pxPerUnitAt1);
        projected.push({
          planet: p,
          sx: pr.sx,
          sy: pr.sy,
          dist: pr.dist,
          screenR,
        });
      }
      this.projectedHud = projected;

      // 4. Rotating golden targeting reticles on hovered & #1 top-bandwidth giant
      const nowHud = performance.now();
      const hasLinked = this._linkedHostIds.size > 0 && nowHud < this._linkedHostUntil;
      if (hasLinked || this.kbdFocusedId || this._alertChoreo.active) {
        ctx.save();
        const pulse = 0.5 + 0.5 * Math.sin(nowHud * 0.0085);
        for (const item of projected) {
          const id = item.planet.id;
          if (this._alertChoreo.active && id === this._alertChoreo.hostId) {
            ctx.strokeStyle = `rgba(244, 63, 94, ${0.58 + pulse * 0.4})`;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(item.sx, item.sy, item.screenR + 10 + pulse * 14, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = `rgba(255, 107, 0, ${0.35 + (1 - pulse) * 0.35})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(item.sx, item.sy, item.screenR + 18 + (1 - pulse) * 16, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (hasLinked && this._linkedHostIds.has(id)) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.5 + pulse * 0.42})`;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(item.sx, item.sy, item.screenR + 9 + pulse * 7, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (this.kbdFocusedId === id) {
            ctx.strokeStyle = '#5EF2C0';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.arc(item.sx, item.sy, item.screenR + 13, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        ctx.restore();
      }

      for (const item of projected) {
        const id = item.planet.id;
        if (id === 'hex') continue;
        const isHover = id === this.hoveredId;
        const isTop = id === topId;
        if (!isHover && !isTop) continue;

        ctx.save();
        ctx.translate(item.sx, item.sy);
        ctx.rotate(now * (isHover ? 0.0022 : 0.0012));
        ctx.strokeStyle = isHover ? '#ffffff' : '#FFB347';
        ctx.globalAlpha = isHover || this.followTopBw ? 0.92 : 0.62;
        ctx.lineWidth = isHover || this.followTopBw ? 1.8 : 1.4;
        const br = item.screenR + (isHover ? 8 : 6);
        for (let q = 0; q < 4; q++) {
          const a0 = q * (Math.PI / 2) + 0.28;
          ctx.beginPath();
          ctx.arc(0, 0, br, a0, a0 + 0.48);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Render auto-fitted Planet Names & Live Speeds RIGHT INSIDE every planet sphere (including HEX!)
      this._drawInsidePlanetLabels(ctx, projected);
    }

    _measureTextCached(ctx, font, text) {
      const key = `${font}|${text}`;
      let w = this._textWidthCache.get(key);
      if (w === undefined) {
        ctx.font = font;
        w = ctx.measureText(text).width;
        if (this._textWidthCache.size > 600) this._textWidthCache.clear();
        this._textWidthCache.set(key, w);
      }
      return w;
    }

    _buildPlanetLabelSprite(p, rBucket, isHex, isTop, isHover, isGraf, bwStr, latStr, cpuStr, dpr) {
      const r = rBucket;
      const side = Math.ceil(r * 2) + 8;
      // perf-v10: exact integer physical backing pixels so 1:1 sprite blits never resample
      const pxSide = Math.round(side * dpr);
      const exactSide = pxSide / dpr;
      const half = exactSide * 0.5;
      const c = p._labelCanvas || document.createElement('canvas');
      if (c.width !== pxSide || c.height !== pxSide) {
        c.width = pxSide;
        c.height = pxSide;
      }
      p._labelCanvas = c;
      const sctx = c.getContext('2d');
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sctx.clearRect(0, 0, exactSide, exactSide);
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';
      sctx.lineJoin = 'round';

      const chordW = (rad, dy) => {
        const innerR = rad * 0.89;
        const rem = innerR * innerR - dy * dy;
        return rem > 4 ? 2 * Math.sqrt(rem) * 0.92 : innerR * 0.55;
      };

      const fitTextFont = (text, idealPx, minPx, maxW, weight, family) => {
        const qIdeal = Math.max(minPx, Math.round(idealPx * 2) / 2);
        const idealFont = `${weight} ${qIdeal}px ${family}`;
        const w = this._measureTextCached(sctx, idealFont, text);
        if (w > maxW && w > 0) {
          // perf-v10: allow tight shrink for stroke padding so labels never clip circular edges on phones
          const floorPx = Math.min(minPx, 4.5);
          const fitted = Math.max(floorPx, Math.round(qIdeal * (maxW / w) * 0.9 * 2) / 2);
          return `${weight} ${fitted}px ${family}`;
        }
        return idealFont;
      };

      if (isHex) {
        const hexScrim = sctx.createRadialGradient(half, half, 0, half, half, r * 0.62);
        hexScrim.addColorStop(0, 'rgba(32, 8, 0, 0.34)');
        hexScrim.addColorStop(1, 'rgba(20, 4, 0, 0)');
        sctx.fillStyle = hexScrim;
        sctx.beginPath();
        sctx.arc(half, half, r * 0.62, 0, Math.PI * 2);
        sctx.fill();
      }

      const lines = [];
      if (isHex) {
        lines.push({
          text: p.node.label || 'H200 SXM',
          dy: r >= 34 ? -r * 0.34 : -r * 0.24,
          idealPx: Math.min(36, r * 0.44),
          minPx: 11,
          weight: 900,
          family: 'Kanit, sans-serif',
          color: '#fffaf0',
          stroke: 'rgba(24, 6, 0, 0.92)',
        });
        if (bwStr) {
          lines.push({
            text: bwStr,
            dy: r >= 34 ? 0 : r * 0.14,
            idealPx: Math.min(17.5, r * 0.23),
            minPx: 8,
            weight: 700,
            family: 'JetBrains Mono, monospace',
            color: '#5EF2C0',
            stroke: 'rgba(20, 5, 0, 0.94)',
          });
        }
        if (r >= 38) {
          lines.push({
            text: `${Math.round(this.hexPowerW)}W · ${cpuStr} · ${Math.round(this.hexGpuTempC)}°C`,
            dy: r * 0.34,
            idealPx: Math.min(13.5, r * 0.17),
            minPx: 7.5,
            weight: 700,
            family: 'JetBrains Mono, monospace',
            color: '#ffd999',
            stroke: 'rgba(20, 5, 0, 0.94)',
          });
        } else {
          lines.push({
            text: `${Math.round(this.hexPowerW)}W · ${cpuStr}`,
            dy: r * 0.42,
            idealPx: 8.5,
            minPx: 6.5,
            weight: 700,
            family: 'JetBrains Mono, monospace',
            color: '#ffd999',
            stroke: 'rgba(20, 5, 0, 0.94)',
          });
        }
      } else {
        let tier = p._hudTier ?? (r >= 25.5 ? 2 : r >= 15 ? 1 : 0);
        if (tier === 2 && r < 23.7) tier = 1;
        else if (tier === 1 && r > 27.3) tier = 2;
        else if (tier === 1 && r < 13.5) tier = 0;
        else if (tier === 0 && r > 16.5) tier = 1;
        p._hudTier = tier;

        const dispName = p.node.label || p.id;
        const canSplit = dispName.includes('-') && dispName.length > 10;
        if (canSplit) {
          if (p._hudSplit === null) p._hudSplit = r < 40;
          else if (p._hudSplit && r > 42.5) p._hudSplit = false;
          else if (!p._hudSplit && r < 37.5) p._hudSplit = true;
        } else {
          p._hudSplit = false;
        }
        const splitLongName = Boolean(p._hudSplit);

        const titleColor = isHover ? '#ffffff' : isTop || isGraf ? '#FFB347' : '#f1f6ff';
        const bwColor = isTop || p.bwNorm > 0.45 ? '#5EF2C0' : '#7dd3fc';
        const compactMeta = `${latStr.replace(' ms', 'ms')}·${cpuStr}`;
        const wideMeta = `${latStr} · ${cpuStr}`;

        if (tier === 2) {
          if (splitLongName) {
            const parts = dispName.split('-');
            lines.push({
              text: `${parts[0]}-`,
              dy: -r * 0.42,
              idealPx: Math.min(10.5, r * 0.34),
              minPx: 5.5,
              weight: 700,
              family: 'JetBrains Mono, monospace',
              color: titleColor,
              stroke: 'rgba(4, 7, 15, 0.96)',
            });
            lines.push({
              text: parts.slice(1).join('-'),
              dy: -r * 0.13,
              idealPx: Math.min(10.5, r * 0.34),
              minPx: 5.5,
              weight: 700,
              family: 'JetBrains Mono, monospace',
              color: titleColor,
              stroke: 'rgba(4, 7, 15, 0.96)',
            });
            if (bwStr) {
              lines.push({
                text: bwStr,
                dy: r * 0.17,
                idealPx: Math.min(9.5, r * 0.28),
                minPx: 5.5,
                weight: 700,
                family: 'JetBrains Mono, monospace',
                color: bwColor,
                stroke: 'rgba(4, 7, 15, 0.96)',
              });
            }
            lines.push({
              text: r >= 33 ? wideMeta : compactMeta,
              dy: r * 0.44,
              idealPx: Math.min(8.5, r * 0.23),
              minPx: 5.0,
              weight: 600,
              family: 'JetBrains Mono, monospace',
              color: '#cbd5e1',
              stroke: 'rgba(4, 7, 15, 0.96)',
            });
          } else {
            lines.push({
              text: dispName,
              dy: -r * 0.33,
              idealPx: Math.min(14.0, r * 0.42),
              minPx: 6.0,
              weight: 800,
              family: 'JetBrains Mono, monospace',
              color: titleColor,
              stroke: 'rgba(4, 7, 15, 0.96)',
            });
            if (bwStr) {
              lines.push({
                text: bwStr,
                dy: r * 0.03,
                idealPx: Math.min(11.0, r * 0.3),
                minPx: 5.5,
                weight: 700,
                family: 'JetBrains Mono, monospace',
                color: bwColor,
                stroke: 'rgba(4, 7, 15, 0.96)',
              });
            }
            lines.push({
              text: r >= 32 ? wideMeta : compactMeta,
              dy: r * 0.36,
              idealPx: Math.min(9.4, r * 0.25),
              minPx: 5.0,
              weight: 600,
              family: 'JetBrains Mono, monospace',
              color: '#cbd5e1',
              stroke: 'rgba(4, 7, 15, 0.96)',
            });
          }
        } else if (tier === 1) {
          lines.push({
            text: splitLongName ? dispName.split('-')[1] : dispName,
            dy: -r * 0.22,
            idealPx: Math.min(10.8, r * 0.48),
            minPx: 5.5,
            weight: 700,
            family: 'JetBrains Mono, monospace',
            color: titleColor,
            stroke: 'rgba(4, 7, 15, 0.96)',
          });
          lines.push({
            text: bwStr || compactMeta,
            dy: r * 0.24,
            idealPx: Math.min(8.8, r * 0.36),
            minPx: 5.0,
            weight: 600,
            family: 'JetBrains Mono, monospace',
            color: bwColor,
            stroke: 'rgba(4, 7, 15, 0.96)',
          });
        } else {
          lines.push({
            text: splitLongName ? dispName.split('-')[1] : dispName,
            dy: 0,
            idealPx: Math.min(9.5, r * 0.68),
            minPx: 5.5,
            weight: 700,
            family: 'JetBrains Mono, monospace',
            color: titleColor,
            stroke: 'rgba(4, 7, 15, 0.96)',
          });
        }
      }

      // Bake circle clip + crisp shadow halo ONCE into the tiny offscreen sprite (0 clips & 0 text draws per frame!)
      // perf-v10: snap glyph coordinates to exact device pixels so cached sprites render razor-sharp
      const snapPx = (v) => Math.round(v * dpr) / dpr;
      sctx.save();
      sctx.beginPath();
      sctx.arc(half, half, r * 0.96, 0, Math.PI * 2);
      sctx.clip();
      sctx.shadowColor = 'rgba(2, 5, 14, 0.96)';
      sctx.shadowBlur = 5;
      for (const ln of lines) {
        const maxW = chordW(r, ln.dy);
        sctx.font = fitTextFont(ln.text, ln.idealPx, ln.minPx, maxW, ln.weight, ln.family);
        sctx.strokeStyle = ln.stroke;
        sctx.lineWidth = r >= 26 ? 3.6 : 2.9;
        const tx = snapPx(half);
        const ty = snapPx(half + ln.dy);
        sctx.strokeText(ln.text, tx, ty);
        sctx.fillStyle = ln.color;
        sctx.fillText(ln.text, tx, ty);
      }
      sctx.shadowBlur = 0;
      sctx.restore();
      return exactSide;
    }

    _drawInsidePlanetLabels(ctx, projected) {
      const topId = this.topBwNode ? this.topBwNode.id : null;
      const dpr = this._hudDpr();
      const snapPx = (v) => Math.round(v * dpr) / dpr;

      // perf-v10: priority-ordered overlap fade (higher priority = hovered, hex, topBw, larger or closer planet)
      const byPriority = [...projected].sort((a, b) => {
        const prio = (it) => {
          const id = it.planet.id;
          if (id === this.hoveredId) return 10000;
          if (id === 'hex') return 5000;
          if (id === topId) return 2000;
          return it.screenR * 12 - it.dist * 0.25;
        };
        return prio(b) - prio(a);
      });
      const accepted = [];
      const overlapTarget = new Map();
      for (const it of byPriority) {
        const id = it.planet.id;
        let targetAlpha = 1;
        if (id !== this.hoveredId && id !== 'hex') {
          let maxOverlap = 0;
          for (const hi of accepted) {
            const dx = it.sx - hi.sx;
            const dy = it.sy - hi.sy;
            const minSep = (it.screenR + hi.screenR) * 1.12;
            const d = Math.hypot(dx, dy);
            if (d < minSep && minSep > 1) {
              const frac = 1 - d / minSep;
              if (frac > maxOverlap) maxOverlap = frac;
            }
          }
          if (maxOverlap > 0.05) {
            targetAlpha = Math.max(0.1, 1 - maxOverlap * 1.85);
          }
        }
        overlapTarget.set(id, targetAlpha);
        accepted.push(it);
      }

      // Draw back-to-front so closer planets naturally sit in front of farther planets!
      const ordered = [...projected].sort((a, b) => b.dist - a.dist);
      const fadeStep = expDamp(9.0, this._smoothDt || 0.016);

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      for (const item of ordered) {
        const r = item.screenR;
        if (item.sx < -r || item.sx > this.w + r || item.sy < -r || item.sy > this.h + r) continue;

        const p = item.planet;
        const n = p.node;
        const isHex = p.id === 'hex';
        const isTop = p.id === topId;
        const isHover = p.id === this.hoveredId;
        const isGraf = p.id === 'graf';

        const bwStr = window.GrafCharts ? window.GrafCharts.fmtBytesRate(p.bw, true) : '';
        const latStr = this._fmtLatency(p.latencyMs);
        const cpuStr = `${Math.round(n.cpuPct || 0)}%`;
        const hexMeta = isHex ? `${Math.round(this.hexPowerW)}|${Math.round(this.hexGpuTempC)}` : '';

        // Bucket sprite raster radius to clean 4px steps at exact device pixel ratio
        const rBucket = Math.max(12, Math.round(r / 4) * 4);
        const spriteKey = `${rBucket}|${dpr}|${n.label || ''}|${isTop ? 1 : 0}|${isHover ? 1 : 0}|${bwStr}|${latStr}|${cpuStr}|${hexMeta}`;
        if (p._labelKey !== spriteKey) {
          p._labelSide = this._buildPlanetLabelSprite(p, rBucket, isHex, isTop, isHover, isGraf, bwStr, latStr, cpuStr, dpr);
          p._labelKey = spriteKey;
          p._labelBucket = rBucket;
        }

        // Smoothly damp overlap fade so colliding lower-priority labels never pop abruptly (perf-v10)
        const targetOv = overlapTarget.get(p.id) ?? 1;
        p._labelOverlapAlpha = (p._labelOverlapAlpha ?? 1) + (targetOv - (p._labelOverlapAlpha ?? 1)) * fadeStep;
        const depthAlpha = isHover || isHex || isTop ? 1 : Math.max(0.76, Math.min(1, 980 / Math.max(460, item.dist)));
        ctx.globalAlpha = depthAlpha * p._labelOverlapAlpha;

        // perf-v10: pixel-snap sprite rect on device-pixel grid so labels stay crisp with zero shimmer
        const rawSide = p._labelSide * (r / p._labelBucket);
        const drawSide = Math.abs(rawSide - p._labelSide) <= 1.2 / dpr ? p._labelSide : snapPx(rawSide);
        const drawX = snapPx(item.sx - drawSide * 0.5);
        const drawY = snapPx(item.sy - drawSide * 0.5);
        ctx.drawImage(p._labelCanvas, drawX, drawY, drawSide, drawSide);
      }
      ctx.restore();
    }

    _roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
  }

  window.TopologyConstellation = TopologyConstellation;
})();
