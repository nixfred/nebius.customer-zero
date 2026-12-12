(function () {
  'use strict';

  /**
   * 3D NixNet Telemetry Double-Helix DNA Strand (WebGL2 via Three.js)
   *
   * Alternate live graphic view driven by the exact same real-time Prometheus + UniFi
   * telemetry stream as the 3D Celestial Sphere:
   * - Two twisting 3D bioluminescent backbone ribbons (Strand A = Mint/Cyan RX/Mesh,
   *   Strand B = Flame/Amber TX/Alloy) spiraling in real time.
   * - All 16 live fleet hosts (including hex at the core anchor) mapped as glowing 3D
   *   base-pair rungs ordered by live ICMP RTT latency:
   *     * Nucleotide Orb Size = Live Bandwidth (Mbps)
   *     * Rung Position along Helix = Live ICMP Latency from hex (ms)
   *     * Base-Pair Pulse & Nucleotide Exchange Speed = Live CPU Load (%)
   * - Live UniFi UDR7 WAN tendrils firing outward from the outer Cloud Edge tip of the strand.
   * - Hover any base pair for live telemetry; click to open single-host deep dive.
   * - IntersectionObserver pauses WebGL rendering automatically when scrolled off-screen.
   */

  const DNA_BAKE_QUAD_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
    }
  `;

  // Bioluminescent Cellular Nucleus & Microscopic Fluorescence-Microscopy Genome Dome (distinct from space nebula)
  const DNA_NEBULA_BAKE_FRAG = `
    precision highp float;
    varying vec2 vUv;

    vec3 hash33(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1030, 0.0973));
      p += dot(p, p.yxz + 33.33);
      return fract((p.xxy + p.yxx) * p.zyx);
    }

    float n3(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      float n000 = hash33(i + vec3(0,0,0)).x;
      float n100 = hash33(i + vec3(1,0,0)).x;
      float n010 = hash33(i + vec3(0,1,0)).x;
      float n110 = hash33(i + vec3(1,1,0)).x;
      float n001 = hash33(i + vec3(0,0,1)).x;
      float n101 = hash33(i + vec3(1,0,1)).x;
      float n011 = hash33(i + vec3(0,1,1)).x;
      float n111 = hash33(i + vec3(1,1,1)).x;
      return mix(
        mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
        mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
        f.z
      );
    }

    float fbm4(vec3 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * n3(p);
        p = p * 2.04 + vec3(1.4, -1.7, 2.1);
        a *= 0.5;
      }
      return v;
    }

    // Organic 3D Voronoi cellular membrane distance (returns vec2(nearest, edgeDist))
    vec2 voronoi3(vec3 x) {
      vec3 n = floor(x);
      vec3 f = fract(x);
      float d1 = 8.0;
      float d2 = 8.0;
      for (int k = -1; k <= 1; k++) {
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec3 g = vec3(float(i), float(j), float(k));
            vec3 o = hash33(n + g);
            vec3 r = g + o - f;
            float d = dot(r, r);
            if (d < d1) {
              d2 = d1;
              d1 = d;
            } else if (d < d2) {
              d2 = d;
            }
          }
        }
      }
      return vec2(sqrt(d1), sqrt(d2) - sqrt(d1));
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));

      // Deep submerged intracellular fluid gradient (abyssal jade-teal base, warm illuminated upper canopy)
      float canopy = smoothstep(-0.65, 0.92, d.y);
      vec3 col = mix(vec3(0.006, 0.022, 0.030), vec3(0.014, 0.072, 0.088), canopy);

      // Subtle fluid flow warp + double-scale cellular membrane Voronoi walls
      vec3 warp = vec3(fbm4(d * 2.5), fbm4(d * 2.5 + 4.1), fbm4(d * 2.5 - 3.2)) - 0.5;
      vec2 cellMacro = voronoi3(d * 4.2 + warp * 0.95);
      vec2 cellMicro = voronoi3(d * 9.5 - warp * 0.75 + vec3(2.4, -1.7, 3.1));

      float membraneMacro = exp(-cellMacro.y * 12.5);
      float membraneMicro = exp(-cellMicro.y * 16.0);
      float nucleusGlow = exp(-cellMacro.x * 4.2);

      // Microscopic fluorescence caustic light shafts streaming diagonally through the nucleus
      float shaftCoord = dot(d, normalize(vec3(0.55, 0.75, -0.36)));
      float causticWave = fbm4(d * 6.2 + vec3(0.0, shaftCoord * 3.0, 0.0));
      float caustics = pow(clamp(1.0 - abs(causticWave * 2.0 - 1.0), 0.0, 1.0), 3.4) * (0.32 + canopy * 0.85);

      // Compose cellular emerald, seafoam-mint, aqua, and subtle warm-gold enzyme accents
      col += vec3(0.04, 0.42, 0.36) * membraneMacro * 0.54;
      col += vec3(0.14, 0.78, 0.64) * membraneMicro * 0.24;
      col += vec3(0.06, 0.30, 0.38) * nucleusGlow * 0.32;
      col += vec3(0.22, 0.88, 0.74) * caustics * 0.48;
      col += vec3(0.95, 0.52, 0.18) * pow(nucleusGlow, 2.4) * smoothstep(0.45, 0.85, causticWave) * 0.26;

      // Soft circular microscope vignette darkening near nadir
      float depthTint = 0.76 + 0.24 * smoothstep(-0.9, 0.5, d.y);
      col *= depthTint;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  const DNA_NEBULA_RUNTIME_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const DNA_NEBULA_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb;
      float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
      gl_FragColor = vec4(max(col + dither, 0.0), 1.0);
    }
  `;

  const DNA_CLOUD_VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  // Translucent Microscopic Cellular Lipid-Vesicle Bokeh & Bioluminescent Membrane Veil
  const DNA_CLOUD_BAKE_FRAG = `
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

    vec2 h22(vec2 p) {
      return vec2(h21(p), h21(p + vec2(17.1, 31.7)));
    }

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
      }
      float radial = pow(smoothstep(1.0, 0.05, r), 1.55);
      // Organic translucent lipid-bilayer bokeh rings & intracellular organelles
      float accum = 0.0;
      float rimAccum = 0.0;
      for (int i = 0; i < 11; i++) {
        float fi = float(i) + uSeed * 3.1;
        vec2 rnd = h22(vec2(fi, fi * 1.37));
        vec2 center = (rnd - 0.5) * 1.25;
        float rad = 0.14 + h21(vec2(fi * 2.3, uSeed)) * 0.28;
        float d = length(p - center);
        float fill = smoothstep(rad, rad * 0.15, d) * 0.24;
        float membrane = exp(-abs(d - rad * 0.88) * 34.0) * 0.72;
        accum += fill;
        rimAccum += membrane;
      }
      vec3 col = mix(uColorB, uColorA, clamp(rimAccum * 0.85 + 0.25, 0.0, 1.0));
      col += vec3(0.85, 1.0, 0.96) * rimAccum * 0.28;
      float alpha = clamp(radial * (accum * 0.55 + rimAccum * 0.52) * uOpacity, 0.0, 0.52);
      gl_FragColor = vec4(col * alpha, 1.0);
    }
  `;

  const DNA_CLOUD_RUNTIME_FRAG = `
    precision highp float;
    uniform sampler2D uMap;
    uniform float uBreath;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(uMap, vUv).rgb * uBreath;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // perf-v10: lighter cellular genome dome bake for small screens / phones
  const DNA_NEBULA_BAKE_LITE_FRAG = `
    precision highp float;
    varying vec2 vUv;

    vec3 hash33(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1030, 0.0973));
      p += dot(p, p.yxz + 33.33);
      return fract((p.xxy + p.yxx) * p.zyx);
    }

    vec2 voronoi3(vec3 x) {
      vec3 n = floor(x);
      vec3 f = fract(x);
      float d1 = 8.0;
      float d2 = 8.0;
      for (int k = -1; k <= 1; k++) {
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec3 g = vec3(float(i), float(j), float(k));
            vec3 o = hash33(n + g);
            vec3 r = g + o - f;
            float d = dot(r, r);
            if (d < d1) { d2 = d1; d1 = d; }
            else if (d < d2) { d2 = d; }
          }
        }
      }
      return vec2(sqrt(d1), sqrt(d2) - sqrt(d1));
    }

    void main() {
      float phi = vUv.x * 6.28318530718;
      float theta = (1.0 - vUv.y) * 3.14159265359;
      float sinT = sin(theta);
      vec3 d = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));
      float canopy = smoothstep(-0.65, 0.92, d.y);
      vec3 col = mix(vec3(0.006, 0.022, 0.030), vec3(0.014, 0.072, 0.088), canopy);
      vec2 cell = voronoi3(d * 4.4);
      float membrane = exp(-cell.y * 12.0);
      float nucleus = exp(-cell.x * 4.2);
      col += vec3(0.05, 0.46, 0.38) * membrane * 0.56;
      col += vec3(0.07, 0.34, 0.42) * nucleus * 0.34;
      col += vec3(0.92, 0.50, 0.18) * pow(nucleus, 2.5) * 0.22;
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `;

  // perf-v10: lighter vesicle bokeh bake for small screens
  const DNA_CLOUD_BAKE_LITE_FRAG = `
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

    void main() {
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if (r >= 1.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
      float radial = pow(smoothstep(1.0, 0.06, r), 1.55);
      float accum = 0.0;
      float rim = 0.0;
      for (int i = 0; i < 6; i++) {
        float fi = float(i) + uSeed * 3.1;
        vec2 c = (vec2(h21(vec2(fi, 1.7)), h21(vec2(3.1, fi))) - 0.5) * 1.2;
        float rad = 0.18 + h21(vec2(fi, uSeed)) * 0.24;
        float d = length(p - c);
        accum += smoothstep(rad, rad * 0.2, d) * 0.26;
        rim += exp(-abs(d - rad * 0.88) * 30.0) * 0.68;
      }
      vec3 col = mix(uColorB, uColorA, clamp(rim * 0.85 + 0.25, 0.0, 1.0));
      float alpha = clamp(radial * (accum * 0.55 + rim * 0.5) * uOpacity, 0.0, 0.50);
      gl_FragColor = vec4(col * alpha, 1.0);
    }
  `;

  const GL_DYNAMIC_DRAW = 35048;
  const WRAP_REPEAT = 1000;
  const WRAP_CLAMP = 1001;
  const expDamp = (rate, dt) => 1 - Math.exp(-rate * dt);

  const DNA_ATMOS_VERT = `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const DNA_ATMOS_FRAG = `
    precision highp float;
    uniform vec3 uColor;
    uniform float uIntensity;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
      float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), 2.1);
      gl_FragColor = vec4(uColor, rim * uIntensity);
    }
  `;

  const DNA_PKT_VERT = `
    attribute float aSize;
    attribute vec3 aColor;
    varying vec3 vColor;
    void main() {
      vColor = aColor;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize <= 0.01 ? 0.0 : clamp(aSize * (360.0 / max(60.0, -mvPos.z)), 2.5, 14.5);
      gl_Position = projectionMatrix * mvPos;
    }
  `;

  const DNA_PKT_FRAG = `
    precision highp float;
    varying vec3 vColor;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float core = exp(-d * 8.5);
      float halo = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 1.5);
      vec3 col = mix(vColor, vec3(1.0, 1.0, 1.0), core * 0.85);
      gl_FragColor = vec4(col, clamp(halo * 0.8 + core * 0.95, 0.0, 1.0));
    }
  `;

  class TelemetryDnaHelix {
    constructor(canvas, hudCanvas, tooltipEl, onSelectHost) {
      this.canvas = canvas;
      this.hudCanvas = hudCanvas;
      this.hudCtx = hudCanvas ? hudCanvas.getContext('2d') : null;
      this.tooltip = tooltipEl;
      this.onSelectHost = onSelectHost;

      this.nodes = [];
      this.rungs = [];
      this.rungById = new Map();
      this.hexPowerW = 120;
      this.hexGpuTempC = 65;
      this.unifi = null;

      this.reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this.hoveredId = null;
      this.kbdFocusedId = null;
      this._linkedHostIds = new Set();
      this._linkedHostUntil = 0;
      this._alertChoreo = { active: false, simulated: false, hostId: 'graf', ruleName: '', until: 0 };
      this._alertColor = window.THREE ? new window.THREE.Color('#F43F5E') : null;
      this.spinPaused = this.reducedMotion;
      this.orientation = 'horizontal'; // 'horizontal' | 'vertical'
      this.preset = 'fly'; // 'fly' | 'wave' | 'tunnel' | 'top'
      this.inViewport = false;
      this.raf = 0;
      this.projected = [];

      this.w = 900;
      this.h = 560;
      this._startTime = performance.now();
      this.lastTime = this._startTime;
      this._smoothDt = 1 / 60;
      this._smoothMaxBw = 250000;
      // perf-v10: adaptive quality guard state (0=full, 1=1 curtain, 2=0 curtains, 3=dpr 0.80, 4=dpr 0.65)
      this._qualityStep = 0;
      this._dprScale = 1.0;
      this._avgFrameMs = 16.6;
      this._perfSampleCount = 0;
      this._lastQualityAdjustMs = 0;
      this._textWidthCache = new Map();
      this.phase = 0;

      this.cam = {
        yaw: 0.25,
        pitch: 0.16,
        dist: 430,
        targetYaw: 0.25,
        targetPitch: 0.16,
        targetDist: 430,
        focus: null,
        targetFocus: null,
      };

      this.THREE = window.THREE;
      this.webglReady = false;
      if (this.THREE && this.canvas) {
        try {
          this._initThree();
          this.webglReady = true;
        } catch (err) {
          console.error('[dna-helix] WebGL init failed:', err);
        }
      }

      this._initControls();
      this._bindEvents();
      this._resize();
      if (this.reducedMotion) {
        const pauseBtn = document.getElementById('dna-pause-btn');
        if (pauseBtn) {
          pauseBtn.classList.add('active');
          pauseBtn.setAttribute('aria-pressed', 'true');
          pauseBtn.textContent = 'Resume Twist';
        }
        this._syncHudMeta();
      }

      // perf-v10: pause rAF immediately when canvas leaves viewport or tab hides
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
      this.raycaster = new THREE.Raycaster();
      this.pointerNdc = new THREE.Vector2();
      this._tmpVec = new THREE.Vector3();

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
      this.renderer.toneMappingExposure = 1.3;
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

      // Shared immutable geometries & zero-GC scratch vectors (perf-v10: lighter sphere segments on small screens)
      const lite = Boolean(this._gpuProfile?.isSmallScreen);
      this._sharedOrbSphere = new THREE.SphereGeometry(1, lite ? 20 : 36, lite ? 20 : 36);
      this._sharedHaloSphere = new THREE.SphereGeometry(1.38, lite ? 16 : 28, lite ? 16 : 28);
      this._sharedMidBeadSphere = new THREE.SphereGeometry(2.5, lite ? 12 : 16, lite ? 12 : 16);
      this._tmpA = new THREE.Vector3();
      this._tmpB = new THREE.Vector3();
      this._upVec = new THREE.Vector3(0, 1, 0);
      this._diffVec = new THREE.Vector3();
      this._rayOriginA = new THREE.Vector3();
      this._rayOriginB = new THREE.Vector3();
      this._rayEnds = Array.from({ length: 8 }, () => new THREE.Vector3());
      this._hPt = new THREE.Vector3();
      this._tPt = new THREE.Vector3();
      this._worldPt = new THREE.Vector3();

      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x040712, 0.00038);
      this.camera = new THREE.PerspectiveCamera(44, 16 / 9, 2, 3600);

      // Rich bioluminescent 3D studio lighting
      this.scene.add(new THREE.AmbientLight(0x182644, 0.35));
      this.scene.add(new THREE.HemisphereLight(0x8be9ff, 0x160a24, 0.45));
      const key = new THREE.DirectionalLight(0xfff1dd, 1.85);
      key.position.set(-180, 260, 320);
      this.scene.add(key);
      const mintRim = new THREE.PointLight(0x5ef2c0, 5.2, 950, 0.3);
      mintRim.position.set(-220, 90, 140);
      this.scene.add(mintRim);
      const flameRim = new THREE.PointLight(0xff7a1c, 5.0, 950, 0.3);
      flameRim.position.set(220, -90, 140);
      this.scene.add(flameRim);

      this.rootGroup = new THREE.Group();
      this.scene.add(this.rootGroup);
      this.helixGroup = new THREE.Group();
      this.rootGroup.add(this.helixGroup);
      this.rungsGroup = new THREE.Group();
      this.helixGroup.add(this.rungsGroup);
      this.fxGroup = new THREE.Group();
      this.helixGroup.add(this.fxGroup);

      this._buildNebulaBackdrop();
      this._buildBioDust();
      this._buildBackboneStrands();
      this._buildPackets();
      this._buildWanTendrils();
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

    // perf-v10: cap WebGL DPR at 1.5 on mobile / small screens, 2.0 on desktop
    _nativeDpr() {
      const raw = window.devicePixelRatio || 1;
      const cap = this._gpuProfile?.isSmallScreen || window.innerWidth <= 680 ? 1.5 : 2;
      return Math.min(raw, cap);
    }

    // perf-v10: keep 2D base-pair HUD labels at true display DPR (up to 3x) independent of WebGL cap
    _hudDpr() {
      return Math.min(window.devicePixelRatio || 1, 3);
    }

    // perf-v10: allow adaptive quality guard to step down to 0.60x on slow GPUs (>40ms frames)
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
        vertexShader: DNA_BAKE_QUAD_VERT,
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

    _buildNebulaBackdrop() {
      const THREE = this.THREE;
      const gp = this._gpuProfile || { maxTex: 2048, isSoftware: false, isMobile: false, isSmallScreen: false };
      // perf-v10: lighter sky bake, lower sky target, and 1 curtain on small screens (desktop unchanged)
      const lite = Boolean(gp.isSmallScreen);
      const skyW = lite ? (gp.isSoftware ? 512 : 1024) : gp.isSoftware ? 1024 : gp.maxTex < 4096 ? 2048 : 4096;
      const skyH = skyW / 2;
      const cloudSz = lite ? 384 : gp.isSoftware ? 512 : 1024;
      const skyFrag = lite ? DNA_NEBULA_BAKE_LITE_FRAG : DNA_NEBULA_BAKE_FRAG;
      const cloudFrag = lite ? DNA_CLOUD_BAKE_LITE_FRAG : DNA_CLOUD_BAKE_FRAG;

      const skyTex = this._bakeShaderToTexture(skyW, skyH, skyFrag, {}, WRAP_REPEAT, WRAP_CLAMP);
      this.dnaSkyDome = new THREE.Mesh(
        new THREE.SphereGeometry(1800, lite ? 28 : 48, lite ? 20 : 36),
        new THREE.ShaderMaterial({
          uniforms: { uMap: { value: skyTex } },
          vertexShader: DNA_NEBULA_RUNTIME_VERT,
          fragmentShader: DNA_NEBULA_RUNTIME_FRAG,
          side: THREE.BackSide,
          depthWrite: false,
          fog: false,
        }),
      );
      this.scene.add(this.dnaSkyDome);

      this.dnaClouds = [];
      const planeGeo = new THREE.PlaneGeometry(1, 1);
      const allCloudDefs = [
        { pos: [-440, 170, -540], scale: 760, seed: 2.1, cA: '#5EF2C0', cB: '#064e3b', op: 0.38, spin: 0.011 },
        { pos: [470, -140, -500], scale: 780, seed: 5.4, cA: '#2dd4bf', cB: '#0f766e', op: 0.34, spin: -0.01 },
        { pos: [40, 250, 540], scale: 720, seed: 8.3, cA: '#fbbf24', cB: '#115e59', op: 0.28, spin: 0.012 },
        { pos: [-380, -210, 480], scale: 700, seed: 11.9, cA: '#34d399', cB: '#083344', op: 0.30, spin: -0.009 },
      ];
      const cloudDefs = lite ? allCloudDefs.slice(0, 1) : allCloudDefs;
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
        const mesh = new THREE.Mesh(
          planeGeo,
          new THREE.ShaderMaterial({
            uniforms: u,
            vertexShader: DNA_CLOUD_VERT,
            fragmentShader: DNA_CLOUD_RUNTIME_FRAG,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            fog: false,
          }),
        );
        mesh.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
        mesh.scale.set(cl.scale, cl.scale, 1);
        this.scene.add(mesh);
        this.dnaClouds.push({ mesh, uniforms: u, spin: ci * 1.1, spinSpeed: cl.spin, breathPhase: ci * 1.7 });
      }
    }

    _buildBioDust() {
      const THREE = this.THREE;
      // perf-v10: 260 bio-dust particles on small screens, full 650 on desktop
      const count = this._gpuProfile?.isSmallScreen ? 260 : 650;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const siz = new Float32Array(count);
      const pal = [new THREE.Color('#5EF2C0'), new THREE.Color('#38BDF8'), new THREE.Color('#FF8A2B'), new THREE.Color('#A78BFA')];
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 840;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 440;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 480;
        const c = pal[i % pal.length];
        col[i * 3] = c.r * 0.65;
        col[i * 3 + 1] = c.g * 0.65;
        col[i * 3 + 2] = c.b * 0.65;
        siz[i] = 1.6 + Math.random() * 3.0;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 3));
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(siz, 1));
      this.bioDust = new THREE.Points(
        geo,
        new THREE.ShaderMaterial({
          vertexShader: DNA_PKT_VERT,
          fragmentShader: DNA_PKT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.scene.add(this.bioDust);
    }

    _buildBackboneStrands() {
      const THREE = this.THREE;
      // perf-v10: lighter strand sample & phosphate bead budgets on small screens (desktop unchanged)
      const lite = Boolean(this._gpuProfile?.isSmallScreen);
      this.strandSamples = lite ? 64 : 96;
      const makeStrandLine = (colorHex, opacity) => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(this.strandSamples * 3), 3).setUsage(GL_DYNAMIC_DRAW));
        const line = new THREE.Line(
          geo,
          new THREE.LineBasicMaterial({
            color: new THREE.Color(colorHex),
            transparent: true,
            opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        line.frustumCulled = false;
        this.helixGroup.add(line);
        return line;
      };

      // Dual parallel bioluminescent filament ribbons per strand + solid 3D backbone bead chain!
      this.strandA = makeStrandLine('#5EF2C0', 0.92);
      this.strandAGlow = makeStrandLine('#38BDF8', 0.45);
      this.strandB = makeStrandLine('#FF8A2B', 0.92);
      this.strandBGlow = makeStrandLine('#FFB347', 0.45);

      // 3D sculpted phosphate backbone beads nestled along both strands for rich volumetric thickness!
      this.backboneBeadsA = [];
      this.backboneBeadsB = [];
      const beadGeo = new THREE.SphereGeometry(2.8, lite ? 14 : 24, lite ? 14 : 24);
      const matA = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x164e63,
        emissiveIntensity: 0.65,
        roughness: 0.25,
        metalness: 0.28,
      });
      const matB = new THREE.MeshStandardMaterial({
        color: 0xff8a2b,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.65,
        roughness: 0.25,
        metalness: 0.28,
      });
      const beadCount = lite ? 32 : 48;
      for (let i = 0; i < beadCount; i++) {
        const ma = new THREE.Mesh(beadGeo, matA);
        const mb = new THREE.Mesh(beadGeo, matB);
        this.helixGroup.add(ma);
        this.helixGroup.add(mb);
        this.backboneBeadsA.push(ma);
        this.backboneBeadsB.push(mb);
      }
    }

    _buildPackets() {
      const THREE = this.THREE;
      this.maxPackets = 180;
      const pos = new Float32Array(this.maxPackets * 3);
      const col = new Float32Array(this.maxPackets * 3);
      const siz = new Float32Array(this.maxPackets);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('aColor', new THREE.Float32BufferAttribute(col, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('aSize', new THREE.Float32BufferAttribute(siz, 1).setUsage(GL_DYNAMIC_DRAW));
      this.packetPoints = new THREE.Points(
        geo,
        new THREE.ShaderMaterial({
          vertexShader: DNA_PKT_VERT,
          fragmentShader: DNA_PKT_FRAG,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      this.packetPoints.frustumCulled = false;
      this.fxGroup.add(this.packetPoints);

      const sPos = new Float32Array(this.maxPackets * 2 * 3);
      const sCol = new Float32Array(this.maxPackets * 2 * 3);
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sPos, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setAttribute('color', new THREE.Float32BufferAttribute(sCol, 3).setUsage(GL_DYNAMIC_DRAW));
      sGeo.setDrawRange(0, 0);
      this.packetStreaks = new THREE.LineSegments(
        sGeo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.packetStreaks.frustumCulled = false;
      this.fxGroup.add(this.packetStreaks);

      // Spine packets racing down Strand A and Strand B
      this.spinePackets = [];
      for (let i = 0; i < 42; i++) {
        const onA = i % 2 === 0;
        this.spinePackets.push({
          strand: onA ? 'A' : 'B',
          t: (i / 42 + Math.random() * 0.05) % 1,
          speed: 0.14 + (i % 5) * 0.04,
          color: new THREE.Color(onA ? '#5EF2C0' : '#FFB347'),
          size: 7.5 + (i % 3) * 1.6,
        });
      }
      this.rungPackets = [];
    }

    _buildWanTendrils() {
      const THREE = this.THREE;
      // Outward WAN streams bursting from the far outer end of the DNA strand into deep space!
      const rayCount = 8;
      const rPos = new Float32Array(rayCount * 2 * 3);
      const rCol = new Float32Array(rayCount * 2 * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3).setUsage(GL_DYNAMIC_DRAW));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(rCol, 3).setUsage(GL_DYNAMIC_DRAW));
      this.wanRays = new THREE.LineSegments(
        geo,
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      this.wanRays.frustumCulled = false;
      this.fxGroup.add(this.wanRays);

      this.wanPackets = [];
      for (let i = 0; i < 24; i++) {
        const outbound = i % 2 === 0;
        this.wanPackets.push({
          ray: i % rayCount,
          outbound,
          t: (i / 24) % 1,
          speed: 0.34 + (i % 4) * 0.08,
          color: new THREE.Color(outbound ? '#FFB347' : '#38BDF8'),
          size: 7.8,
        });
      }
    }

    _nodeBw(n) {
      return (n.meshRxBps || 0) + (n.meshTxBps || 0) + (n.physRxBps || 0) + (n.physTxBps || 0);
    }

    _fmtLatency(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '0 ms';
      if (ms < 1) return `${ms.toFixed(2)} ms`;
      if (ms < 10) return `${ms.toFixed(1)} ms`;
      return `${Math.round(ms)} ms`;
    }

    _createRungRig(node) {
      const THREE = this.THREE;
      const accent = new THREE.Color(node.id === 'hex' ? '#FF8A2B' : node.accent || '#5EF2C0');
      const colA = node.id === 'hex' ? new THREE.Color('#FFB347') : accent.clone().lerp(new THREE.Color('#5EF2C0'), 0.28);
      const colB = node.id === 'hex' ? new THREE.Color('#FF6B00') : accent.clone().lerp(new THREE.Color('#FFB347'), 0.32);

      const sphereGeo = this._sharedOrbSphere;
      const orbA = new THREE.Mesh(
        sphereGeo,
        new THREE.MeshStandardMaterial({
          color: colA,
          emissive: colA,
          emissiveIntensity: 0.28,
          roughness: 0.24,
          metalness: 0.2,
        }),
      );
      orbA.userData.hostId = node.id;
      this.rungsGroup.add(orbA);

      const orbB = new THREE.Mesh(
        sphereGeo,
        new THREE.MeshStandardMaterial({
          color: colB,
          emissive: colB,
          emissiveIntensity: 0.28,
          roughness: 0.24,
          metalness: 0.2,
        }),
      );
      orbB.userData.hostId = node.id;
      this.rungsGroup.add(orbB);

      // Fresnel bioluminescent halo around both nucleotides
      const makeHalo = (c) => {
        const m = new THREE.Mesh(
          this._sharedHaloSphere,
          new THREE.ShaderMaterial({
            uniforms: { uColor: { value: c }, uIntensity: { value: 0.9 } },
            vertexShader: DNA_ATMOS_VERT,
            fragmentShader: DNA_ATMOS_FRAG,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.BackSide,
          }),
        );
        return m;
      };
      const haloA = makeHalo(colA);
      const haloB = makeHalo(colB);
      orbA.add(haloA);
      orbB.add(haloB);

      // Glowing 3D hydrogen-bond tube rod bridging Strand A <-> Strand B (built from bundled TubeGeometry!)
      const rodMat = new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.82,
        roughness: 0.3,
        metalness: 0.25,
      });
      if (!this._unitRodGeo) {
        const rodCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, -0.5, 0),
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0.5, 0),
        ]);
        const rodSegs = this._gpuProfile?.isSmallScreen ? 6 : 10;
        this._unitRodGeo = new THREE.TubeGeometry(rodCurve, 4, 1.15, rodSegs, false);
      }
      const rod = new THREE.Mesh(this._unitRodGeo, rodMat);
      rod.userData.hostId = node.id;
      this.rungsGroup.add(rod);

      // Luminous core node bead right in the middle of the base pair
      const midBead = new THREE.Mesh(
        this._sharedMidBeadSphere,
        new THREE.MeshBasicMaterial({ color: node.id === 'hex' ? 0xfff0c2 : accent }),
      );
      midBead.userData.hostId = node.id;
      this.rungsGroup.add(midBead);

      return { orbA, orbB, haloA, haloB, rod, rodMat, midBead, accent };
    }

    updateData(fleet, hexPowerW, hexGpuTempC, unifi) {
      this.nodes = fleet || [];
      if (Number.isFinite(hexPowerW)) this.hexPowerW = hexPowerW;
      if (Number.isFinite(hexGpuTempC)) this.hexGpuTempC = hexGpuTempC;
      if (unifi) this.unifi = unifi;
      if (!this.webglReady) return;

      let rawMaxBw = 250000;
      for (const n of this.nodes) {
        const bw = this._nodeBw(n);
        if (bw > rawMaxBw) rawMaxBw = bw;
      }
      this._smoothMaxBw = this.rungById.size > 0 ? this._smoothMaxBw * 0.8 + rawMaxBw * 0.2 : rawMaxBw;
      const maxBw = Math.max(250000, this._smoothMaxBw);

      // Order all 16 hosts cleanly along the helix by bucketed ICMP latency so 0.02ms ping noise never swaps base pairs
      const sortBucket = (n) => {
        const prev = this.rungById.get(n.id);
        const raw = Number.isFinite(n.latencyMs) && n.latencyMs > 0 ? n.latencyMs : 0.4;
        const sm = prev ? prev.smoothLatencyMs * 0.78 + raw * 0.22 : raw;
        if (sm < 2) return Math.round(sm * 4) / 4;
        if (sm < 15) return Math.round(sm);
        return Math.round(sm / 3) * 3;
      };
      const ordered = [...this.nodes].sort((a, b) => {
        if (a.id === 'hex') return -1;
        if (b.id === 'hex') return 1;
        const ka = sortBucket(a);
        const kb = sortBucket(b);
        return ka !== kb ? ka - kb : a.id.localeCompare(b.id);
      });

      const nextRungs = [];
      const nTotal = Math.max(1, ordered.length);
      ordered.forEach((n, idx) => {
        const bw = this._nodeBw(n);
        const rawLat = Number.isFinite(n.latencyMs) && n.latencyMs > 0 ? n.latencyMs : 0.4;
        const logScore = Math.min(1, Math.log10(Math.max(1500, bw) / 1500) / 4.5);
        const relScore = maxBw > 0 ? Math.pow(bw / maxBw, 0.5) : 0;
        const bwNorm = Math.min(1, logScore * 0.42 + relScore * 0.58);
        const cpuNorm = Math.pow(Math.max(0, Math.min(100, n.cpuPct || 0)) / 100, 0.72);
        const targetSize = n.id === 'hex' ? 17.5 : 4.8 + bwNorm * 7.8;
        const u = nTotal > 1 ? idx / (nTotal - 1) : 0.5;

        let rung = this.rungById.get(n.id);
        if (!rung) {
          const rig = this._createRungRig(n);
          rung = {
            id: n.id,
            node: n,
            idx,
            u,
            targetU: u,
            smoothLatencyMs: rawLat,
            bw,
            bwNorm,
            targetBwNorm: bwNorm,
            cpuNorm,
            targetCpuNorm: cpuNorm,
            pulsePhase: idx * 0.9,
            hoverMix: 0,
            size: targetSize,
            targetSize,
            posA: new this.THREE.Vector3(),
            posB: new this.THREE.Vector3(),
            midPos: new this.THREE.Vector3(),
            ...rig,
          };
          this.rungById.set(n.id, rung);
        } else {
          rung.node = n;
          rung.idx = idx;
          rung.targetU = u;
          rung.smoothLatencyMs = rung.smoothLatencyMs * 0.78 + rawLat * 0.22;
          rung.bw = bw;
          rung.targetBwNorm = bwNorm;
          rung.targetCpuNorm = cpuNorm;
          rung.targetSize = targetSize;
        }
        nextRungs.push(rung);
      });
      this.rungs = nextRungs;

      // Sync cross-rung nucleotide exchange packets (speed = live CPU load!)
      const prevT = new Map();
      for (const old of this.rungPackets) {
        if (old.key) prevT.set(old.key, old.t);
      }
      const nextPkts = [];
      for (const r of this.rungs) {
        const count = r.cpuNorm > 0.35 || r.bwNorm > 0.45 ? 3 : 2;
        for (let c = 0; c < count; c++) {
          const key = `dna:${r.id}#${c}`;
          nextPkts.push({
            key,
            rungId: r.id,
            dir: c % 2 === 0 ? 1 : -1,
            t: prevT.has(key) ? prevT.get(key) : (c / count + Math.random() * 0.2) % 1,
            speed: 0.32 + r.cpuNorm * 1.35 + r.bwNorm * 0.3,
            color: r.accent.clone(),
            size: 5.5 + r.bwNorm * 4.5,
          });
        }
      }
      this.rungPackets = nextPkts;
      this._syncHudMeta();
      if (this.webglReady && !this.inViewport) {
        this._renderSingleFrame();
      } else {
        this._ensureLoop();
      }
    }

    _syncHudMeta() {
      const statusEl = document.getElementById('dna-hud-status');
      const statsEl = document.getElementById('dna-hud-stats');
      if (statusEl) {
        const map = { fly: 'HELIX FLY', wave: 'DOUBLE-HELIX WAVE', tunnel: 'GENOME TUNNEL', top: 'OVERHEAD SPIRAL' };
        if (this._alertChoreo.active) {
          statusEl.textContent = `${this._alertChoreo.simulated ? 'ALERT DRILL' : 'LIVE ALERT'} · CRITICAL HELIX WAVE`;
        } else {
          statusEl.textContent = `3D DNA GENOME · ${this.spinPaused ? 'PAUSED' : map[this.preset] || 'LIVE'}`;
        }
      }
      if (statsEl && this.rungs.length) {
        const avgCpu = this.rungs.reduce((s, r) => s + (r.node.cpuPct || 0), 0) / this.rungs.length;
        const totBw = this.rungs.reduce((s, r) => s + r.bw, 0);
        const bwTxt = window.GrafCharts ? window.GrafCharts.fmtBytesRate(totBw, true) : '';
        statsEl.textContent = `16 BASE PAIRS · ${bwTxt} · AVG CPU ${avgCpu.toFixed(1)}%`;
      }
    }

    _initControls() {
      const presets = document.getElementById('dna-cam-presets');
      if (presets) {
        presets.addEventListener('click', (ev) => {
          const btn = ev.target.closest('button[data-dna-preset]');
          if (!btn) return;
          this.setPreset(btn.dataset.dnaPreset);
        });
      }
      const pauseBtn = document.getElementById('dna-pause-btn');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          this.spinPaused = !this.spinPaused;
          pauseBtn.classList.toggle('active', this.spinPaused);
          pauseBtn.setAttribute('aria-pressed', String(this.spinPaused));
          pauseBtn.textContent = this.spinPaused ? 'Resume Twist' : 'Pause Twist';
          this._syncHudMeta();
          this._ensureLoop();
        });
      }
      const orientBtn = document.getElementById('dna-orient-btn');
      if (orientBtn) {
        orientBtn.addEventListener('click', () => {
          this.orientation = this.orientation === 'horizontal' ? 'vertical' : 'horizontal';
          orientBtn.classList.toggle('active', this.orientation === 'vertical');
          orientBtn.setAttribute('aria-pressed', String(this.orientation === 'vertical'));
          orientBtn.textContent = this.orientation === 'horizontal' ? 'Horizontal' : 'Vertical';
          this._ensureLoop();
        });
      }
    }

    setPreset(preset) {
      this.preset = preset;
      document.querySelectorAll('#dna-cam-presets button[data-dna-preset]').forEach((b) => {
        const active = b.dataset.dnaPreset === preset;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      this._syncHudMeta();
      this._ensureLoop();
    }

    _hitTest(clientX, clientY) {
      if (!this.webglReady) return null;
      const rect = this.canvas.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      this.pointerNdc.x = (mx / rect.width) * 2 - 1;
      this.pointerNdc.y = -(my / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);

      const targets = [];
      for (const r of this.rungs) targets.push(r.orbA, r.orbB, r.midBead, r.rod);
      const hits = this.raycaster.intersectObjects(targets, false);
      if (hits.length > 0 && hits[0].object?.userData?.hostId) {
        const rung = this.rungById.get(hits[0].object.userData.hostId);
        return rung ? rung.node : null;
      }

      for (const it of this.projected) {
        const dx = mx - it.sx;
        const dy = my - it.sy;
        if (dx * dx + dy * dy <= 22 * 22) return it.rung.node;
      }
      return null;
    }

    _bindEvents() {
      window.addEventListener('resize', () => this._resize());
      if (!this.canvas) return;

      this.canvas.addEventListener('mousemove', (ev) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = ev.clientX - rect.left;
        const my = ev.clientY - rect.top;
        const hit = this._hitTest(ev.clientX, ev.clientY);
        this.hoveredId = hit ? hit.id : null;
        this.canvas.style.cursor = hit ? 'pointer' : 'default';
        this._renderTooltip(hit, mx, my);
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.hoveredId = null;
        this.canvas.style.cursor = 'default';
        if (this.tooltip) this.tooltip.classList.add('hidden');
      });

      this.canvas.addEventListener('click', (ev) => {
        const hit = this._hitTest(ev.clientX, ev.clientY);
        if (!hit) return;
        window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'dna', hostId: hit.id } }));
        if (this.onSelectHost) this.onSelectHost(hit.id);
      });

      // Keyboard World Navigator: arrows cycle base pairs, Enter opens deep-dive, 1-4 switch DNA views
      this.canvas.addEventListener('keydown', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
        const presetKeys = { '1': 'fly', '2': 'wave', '3': 'tunnel', '4': 'top' };
        if (presetKeys[ev.key]) {
          ev.preventDefault();
          this.setPreset(presetKeys[ev.key]);
          return;
        }
        if (ev.key === 'Escape') {
          this.kbdFocusedId = null;
          if (this.tooltip) this.tooltip.classList.add('hidden');
          return;
        }
        if (!this.rungs.length) return;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          const dir = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1;
          const curIdx = this.kbdFocusedId ? this.rungs.findIndex((r) => r.id === this.kbdFocusedId) : -1;
          const nextRung = this.rungs[(curIdx + dir + this.rungs.length) % this.rungs.length];
          if (!nextRung) return;
          this.kbdFocusedId = nextRung.id;
          const proj = this.projected.find((p) => p.rung.id === nextRung.id);
          if (proj) this._renderTooltip(nextRung.node, proj.sx, proj.sy);
          window.dispatchEvent(new CustomEvent('graf:world-select', { detail: { source: 'dna', hostId: nextRung.id } }));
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
        if (this.tooltip) this.tooltip.classList.add('hidden');
      });
    }

    highlightHosts(hostIds) {
      this._linkedHostIds.clear();
      for (const id of hostIds || []) {
        if (this.rungById.has(id)) this._linkedHostIds.add(id);
      }
      if (!this._linkedHostIds.size) return;
      this._linkedHostUntil = performance.now() + 4500;
      this._ensureLoop();
    }

    setAlertChoreography(opts) {
      if (!opts || !opts.active) {
        this._alertChoreo.active = false;
        this._syncHudMeta();
        return;
      }
      const target = opts.hostId && this.rungById.has(opts.hostId) ? opts.hostId : 'graf';
      this._alertChoreo = {
        active: true,
        simulated: Boolean(opts.simulated),
        hostId: target,
        ruleName: opts.ruleName || 'SLO Alert',
        until: performance.now() + Math.max(4000, Number(opts.durationMs) || 9500),
      };
      this._syncHudMeta();
      this._ensureLoop();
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
      sp.textContent = `${node.id} · Base Pair`;
      const badge = document.createElement('span');
      badge.className = `tier-tag ${node.tier}`;
      badge.textContent = node.badge;
      h4.appendChild(sp);
      h4.appendChild(badge);
      this.tooltip.appendChild(h4);

      const role = document.createElement('div');
      role.className = 'tt-role';
      role.textContent = `${node.role} · ${node.os} ${node.arch}`;
      this.tooltip.appendChild(role);

      const bw = window.GrafCharts ? window.GrafCharts.fmtBytesRate(this._nodeBw(node), true) : '';
      const grid = document.createElement('div');
      grid.className = 'tt-grid';
      for (const [k, v] of [
        ['ORB · BW', bw],
        ['POS · RTT', node.id === 'hex' ? '0 ms (Origin)' : this._fmtLatency(node.latencyMs)],
        ['PULSE · CPU', `${(node.cpuPct || 0).toFixed(1)}%`],
        ['RAM', `${(node.ramPct || 0).toFixed(1)}% (${node.ramTotalGb}G)`],
      ]) {
        const cell = document.createElement('div');
        cell.textContent = `${k}: ${v}`;
        grid.appendChild(cell);
      }
      this.tooltip.appendChild(grid);

      const cta = document.createElement('div');
      cta.className = 'tt-cta';
      cta.textContent = 'Click base pair for live single-host deep dive →';
      this.tooltip.appendChild(cta);

      const tx = mx + 290 > this.w ? Math.max(12, mx - 270) : mx + 18;
      const ty = my + 160 > this.h ? Math.max(12, my - 145) : my + 12;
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
      this.h = Math.max(380, rect.height);
      if (this.webglReady) {
        this.renderer.setPixelRatio(dpr);
        this.renderer.setSize(this.w, this.h, false);
        this.camera.aspect = this.w / this.h;
        this.camera.updateProjectionMatrix();
      }
      if (this.hudCanvas && this.hudCtx) {
        // perf-v10: exact rounded physical backing pixels for crisp pixel-snapped base-pair labels
        this.hudCanvas.width = Math.round(this.w * hudDpr);
        this.hudCanvas.height = Math.round(this.h * hudDpr);
        this.hudCtx.setTransform(hudDpr, 0, 0, hudDpr, 0, 0);
      }
      if (this.webglReady && !this.inViewport) {
        this._renderSingleFrame();
      }
    }

    // perf-v10: responsive framing profile so tablet (700..1120px) and phone (<700px) keep entire DNA strand inside HUD margins
    _framingProfile() {
      const vw = window.innerWidth || this.w;
      const aspect = Math.max(0.55, this.w / Math.max(1, this.h));
      const fovRad = ((this.camera?.fov || 44) * Math.PI) / 180;
      const tanHalfV = Math.tan(fovRad / 2);
      const tanHalfH = tanHalfV * aspect;

      if (vw > 1120) {
        return { dist: 455, offsetY: 0, tunnelDist: 345 };
      }
      if (vw < 700) {
        const fitH = Math.round(275 / Math.max(0.24, tanHalfH));
        return { dist: Math.min(920, Math.max(660, fitH)), offsetY: 12, tunnelDist: 420 };
      }
      // Tablet portrait & landscape (700..1120px)
      const fitH = Math.round(285 / Math.max(0.32, tanHalfH));
      const fitV = Math.round(185 / Math.max(0.32, tanHalfV));
      const dist = Math.min(820, Math.max(485, fitH, fitV));
      return { dist, offsetY: aspect < 1.3 ? 4 : 6, tunnelDist: 380 };
    }

    // perf-v10: adaptive quality guard (drops curtains first, then lowers WebGL DPR when frame time stays >40ms; recovers <24ms)
    _applyQualityStep(step) {
      this._qualityStep = step;
      if (this.dnaClouds && this.dnaClouds.length) {
        const keepCount = step === 0 ? this.dnaClouds.length : step === 1 ? (this.dnaClouds.length > 1 ? 1 : 0) : 0;
        for (let i = 0; i < this.dnaClouds.length; i++) {
          this.dnaClouds[i].mesh.visible = i < keepCount;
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

    _helixPoint(u, strandSign, phase, out) {
      // Helix spans x in [-235..235], twists 2.35 full turns across the 16 hosts, radius 58!
      const x = (u - 0.5) * 470;
      const twist = u * Math.PI * 4.7 + phase;
      const waveY = Math.sin(u * Math.PI * 2 + phase * 0.35) * 14;
      const rad = 58 + Math.sin(u * Math.PI * 3 - phase * 0.5) * 5;
      const ang = twist + (strandSign < 0 ? Math.PI : 0);
      out.set(x, Math.cos(ang) * rad + waveY, Math.sin(ang) * rad);
      return out;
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

      if (document.hidden || !this.webglReady || !this.inViewport) {
        return;
      }
      const rawDt = Math.min(0.033, Math.max(0.001, rawMs / 1000));
      if (rawMs > 150) {
        this._smoothDt = rawDt;
      } else {
        this._smoothDt += (rawDt - this._smoothDt) * 0.28;
      }
      this._updateDprGovernor(rawMs, now);

      this._step(this._smoothDt, now);
      this.renderer.render(this.scene, this.camera);
      this._drawHudOverlay();
      this.raf = requestAnimationFrame((t) => this._loop(t));
    }

    _step(dt, now) {
      const sec = Math.max(0, (now - this._startTime) * 0.001);
      const avgCpu = this.rungs.length
        ? this.rungs.reduce((s, r) => s + (r.node.cpuPct || 0), 0) / (this.rungs.length * 100)
        : 0.2;
      if (!this.spinPaused) {
        this.phase += dt * (0.48 + avgCpu * 1.1);
      }

      // Smoothly orient Horizontal vs Vertical DNA strand
      const targetRotZ = this.orientation === 'vertical' ? Math.PI / 2 : 0;
      this.rootGroup.rotation.z += (targetRotZ - this.rootGroup.rotation.z) * expDamp(4.0, dt);

      if (this.dnaSkyDome) this.dnaSkyDome.rotation.y += dt * 0.004;
      if (this.bioDust) this.bioDust.rotation.y += dt * 0.018;

      // 1. Update both twisting 3D sugar-phosphate backbones & glossy phosphate beads (zero per-frame GC!)
      const pA = this.strandA.geometry.attributes.position;
      const pAG = this.strandAGlow.geometry.attributes.position;
      const pB = this.strandB.geometry.attributes.position;
      const pBG = this.strandBGlow.geometry.attributes.position;
      const tmpA = this._tmpA;
      const tmpB = this._tmpB;

      for (let i = 0; i < this.strandSamples; i++) {
        const u = i / (this.strandSamples - 1);
        this._helixPoint(u, 1, this.phase, tmpA);
        this._helixPoint(u, -1, this.phase, tmpB);
        pA.setXYZ(i, tmpA.x, tmpA.y, tmpA.z);
        pAG.setXYZ(i, tmpA.x, tmpA.y + 2.4, tmpA.z + 2.4);
        pB.setXYZ(i, tmpB.x, tmpB.y, tmpB.z);
        pBG.setXYZ(i, tmpB.x, tmpB.y - 2.4, tmpB.z - 2.4);
      }
      pA.needsUpdate = true;
      pAG.needsUpdate = true;
      pB.needsUpdate = true;
      pBG.needsUpdate = true;

      for (let i = 0; i < this.backboneBeadsA.length; i++) {
        const u = i / (this.backboneBeadsA.length - 1);
        this._helixPoint(u, 1, this.phase, this.backboneBeadsA[i].position);
        this._helixPoint(u, -1, this.phase, this.backboneBeadsB[i].position);
      }

      // 2. Position & smoothly pulse all 16 live host base-pair rungs with monotonic phase integration!
      const upVec = this._upVec;
      const diffVec = this._diffVec;
      const dU = expDamp(3.0, dt);
      const dSz = expDamp(3.5, dt);
      const dMetric = expDamp(2.4, dt);
      const dHover = expDamp(10.0, dt);
      for (const r of this.rungs) {
        r.u += (r.targetU - r.u) * dU;
        r.size += (r.targetSize - r.size) * dSz;
        r.bwNorm += ((r.targetBwNorm ?? r.bwNorm) - r.bwNorm) * dMetric;
        r.cpuNorm += ((r.targetCpuNorm ?? r.cpuNorm) - r.cpuNorm) * dMetric;
        this._helixPoint(r.u, 1, this.phase, r.posA);
        this._helixPoint(r.u, -1, this.phase, r.posB);
        r.midPos.addVectors(r.posA, r.posB).multiplyScalar(0.5);

        const hovered = this.hoveredId === r.id;
        r.hoverMix += ((hovered ? 1 : 0) - r.hoverMix) * dHover;
        r.pulsePhase = (r.pulsePhase + dt * (2.2 + r.cpuNorm * 4.8)) % (Math.PI * 2);
        const pulse = 1 + Math.sin(r.pulsePhase) * (0.05 + r.bwNorm * 0.1);
        const sc = r.size * pulse * (1 + r.hoverMix * 0.24);

        r.orbA.position.copy(r.posA);
        r.orbA.scale.setScalar(sc);
        r.orbB.position.copy(r.posB);
        r.orbB.scale.setScalar(sc);
        r.midBead.position.copy(r.midPos);
        r.midBead.scale.setScalar(0.85 + r.cpuNorm * 0.8 + r.hoverMix * 0.4);

        diffVec.subVectors(r.posB, r.posA);
        const dist = diffVec.length() || 1;
        r.rod.position.copy(r.midPos);
        const rodW = 0.85 + r.bwNorm * 0.75 + r.hoverMix * 0.4;
        r.rod.scale.set(rodW, dist, rodW);
        r.rod.quaternion.setFromUnitVectors(upVec, diffVec.normalize());
        r.rodMat.opacity = 0.42 + r.bwNorm * 0.44 + r.hoverMix * 0.35;
      }

      // 3. Outward WAN interstellar tendrils off the right Cloud Edge end of the helix (zero GC!)
      const wanMbps = this.unifi && this.unifi.available ? this.unifi.wan.totalBps / 1e6 : 12;
      const wanNorm = Math.min(1, Math.log10(Math.max(1, wanMbps)) / 2.4);
      const rPosAttr = this.wanRays.geometry.attributes.position;
      const rColAttr = this.wanRays.geometry.attributes.color;
      const rayOriginA = this._helixPoint(1, 1, this.phase, this._rayOriginA);
      const rayOriginB = this._helixPoint(1, -1, this.phase, this._rayOriginB);
      for (let i = 0; i < 8; i++) {
        const orig = i % 2 === 0 ? rayOriginA : rayOriginB;
        const ang = (i / 8) * Math.PI * 2 + this.phase * 0.4;
        const end = this._rayEnds[i];
        end.set(orig.x + 165, orig.y + Math.cos(ang) * 76, orig.z + Math.sin(ang) * 76);
        const v0 = i * 2;
        rPosAttr.setXYZ(v0, orig.x, orig.y, orig.z);
        rPosAttr.setXYZ(v0 + 1, end.x, end.y, end.z);
        const c = i % 2 === 0 ? [0.22, 0.82, 1.0] : [1.0, 0.65, 0.22];
        const s = 0.45 + wanNorm * 0.45;
        rColAttr.setXYZ(v0, c[0] * s, c[1] * s, c[2] * s);
        rColAttr.setXYZ(v0 + 1, 0, 0, 0);
      }
      rPosAttr.needsUpdate = true;
      rColAttr.needsUpdate = true;

      // 4. Batched GPU packet orbs + tracer streaks (spine waves + base-pair exchange + outward WAN)
      const pPos = this.packetPoints.geometry.attributes.position;
      const pCol = this.packetPoints.geometry.attributes.aColor;
      const pSiz = this.packetPoints.geometry.attributes.aSize;
      const sPos = this.packetStreaks.geometry.attributes.position;
      const sCol = this.packetStreaks.geometry.attributes.color;
      let idx = 0;
      const hPt = this._hPt;
      const tPt = this._tPt;

      const emit = (head, tail, color, size, alpha = 1) => {
        if (idx >= this.maxPackets) return;
        pPos.setXYZ(idx, head.x, head.y, head.z);
        pCol.setXYZ(idx, color.r * alpha, color.g * alpha, color.b * alpha);
        pSiz.setX(idx, size);
        const sv0 = idx * 2;
        sPos.setXYZ(sv0, tail.x, tail.y, tail.z);
        sPos.setXYZ(sv0 + 1, head.x, head.y, head.z);
        sCol.setXYZ(sv0, color.r * 0.08, color.g * 0.08, color.b * 0.08);
        sCol.setXYZ(
          sv0 + 1,
          Math.min(1, (color.r * 0.72 + 0.32) * alpha),
          Math.min(1, (color.g * 0.72 + 0.32) * alpha),
          Math.min(1, (color.b * 0.72 + 0.32) * alpha),
        );
        idx++;
      };

      const alertActive = this._alertChoreo.active && now < this._alertChoreo.until;
      if (this._alertChoreo.active && !alertActive) {
        this.setAlertChoreography({ active: false });
      }
      for (const sp of this.spinePackets) {
        sp.t = (sp.t + sp.speed * (0.85 + avgCpu * 1.1 + (alertActive ? 0.55 : 0)) * dt) % 1;
        const sign = sp.strand === 'A' ? 1 : -1;
        const tailT = Math.max(0, sp.t - 0.045);
        this._helixPoint(sp.t, sign, this.phase, hPt);
        this._helixPoint(tailT, sign, this.phase, tPt);
        const col = alertActive && this._alertColor ? this._alertColor : sp.color;
        emit(hPt, tPt, col, alertActive ? sp.size * 1.28 : sp.size, 1);
      }

      for (const rp of this.rungPackets) {
        const r = this.rungById.get(rp.rungId);
        if (!r) continue;
        rp.t = (rp.t + rp.speed * dt) % 1;
        const a = rp.dir > 0 ? r.posA : r.posB;
        const b = rp.dir > 0 ? r.posB : r.posA;
        const tailT = Math.max(0, rp.t - 0.16);
        hPt.lerpVectors(a, b, rp.t);
        tPt.lerpVectors(a, b, tailT);
        emit(hPt, tPt, rp.color, rp.size, 1);
      }

      for (const wp of this.wanPackets) {
        const end = this._rayEnds[wp.ray];
        if (!end) continue;
        const orig = wp.ray % 2 === 0 ? rayOriginA : rayOriginB;
        wp.t = (wp.t + wp.speed * (0.8 + wanNorm * 0.9) * dt) % 1;
        const hf = wp.outbound ? wp.t : 1 - wp.t;
        const tf = wp.outbound ? Math.max(0, wp.t - 0.12) : Math.min(1, 1 - wp.t + 0.12);
        hPt.lerpVectors(orig, end, hf);
        tPt.lerpVectors(orig, end, tf);
        const fade = Math.sin(wp.t * Math.PI);
        emit(hPt, tPt, wp.color, wp.size * (0.5 + 0.5 * fade), fade);
      }

      for (let i = idx; i < this.maxPackets; i++) pSiz.setX(i, 0);
      this.packetStreaks.geometry.setDrawRange(0, idx * 2);
      pPos.needsUpdate = true;
      pCol.needsUpdate = true;
      pSiz.needsUpdate = true;
      sPos.needsUpdate = true;
      sCol.needsUpdate = true;

      // 5. Camera choreography presets (updated before baked cloud lookAt for zero 1-frame parallax lag)
      // perf-v10: responsive tablet/phone framing distance + vertical offset
      const fp = this._framingProfile();
      const baseD = fp.dist;
      const offY = fp.offsetY;
      if (this.preset === 'fly') {
        this.cam.targetYaw = Math.sin(sec * 0.22) * 0.58;
        this.cam.targetPitch = 0.14 + Math.cos(sec * 0.28) * 0.22;
        this.cam.targetDist = baseD * (0.94 + Math.sin(sec * 0.18) * 0.08);
        this.cam.targetFocus.set(Math.sin(sec * 0.15) * (this.w < 700 ? 16 : 32), offY, 0);
      } else if (this.preset === 'wave') {
        this.cam.targetYaw = 0.04;
        this.cam.targetPitch = 0.06;
        this.cam.targetDist = baseD * 1.06;
        this.cam.targetFocus.set(0, offY, 0);
      } else if (this.preset === 'tunnel') {
        this.cam.targetYaw = Math.PI * 0.48 + Math.sin(sec * 0.35) * 0.08;
        this.cam.targetPitch = Math.sin(sec * 0.25) * 0.08;
        this.cam.targetDist = fp.tunnelDist;
        this.cam.targetFocus.set(0, offY, 0);
      } else {
        this.cam.targetYaw = 0.22 + Math.sin(sec * 0.2) * 0.35;
        this.cam.targetPitch = 0.92;
        this.cam.targetDist = baseD * 1.04;
        this.cam.targetFocus.set(0, offY, 0);
      }

      const lerp = expDamp(3.0, dt);
      this.cam.yaw += (this.cam.targetYaw - this.cam.yaw) * lerp;
      this.cam.pitch += (this.cam.targetPitch - this.cam.pitch) * lerp;
      this.cam.dist += (this.cam.targetDist - this.cam.dist) * lerp;
      this.cam.focus.lerp(this.cam.targetFocus, lerp);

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
      this.rootGroup.updateMatrixWorld(true);

      if (this.dnaClouds) {
        for (const cl of this.dnaClouds) {
          if (!cl.mesh.visible) continue; // perf-v10: skip hidden curtains when quality guard steps down
          cl.spin += dt * cl.spinSpeed;
          cl.breathPhase = (cl.breathPhase + dt * 0.35) % (Math.PI * 2);
          cl.uniforms.uBreath.value = 0.92 + 0.08 * Math.sin(cl.breathPhase);
          cl.mesh.lookAt(this.camera.position);
          cl.mesh.rotateZ(cl.spin);
        }
      }
    }

    _measureTextCached(ctx, font, text) {
      const key = `${font}|${text}`;
      let w = this._textWidthCache.get(key);
      if (w === undefined) {
        ctx.font = font;
        w = ctx.measureText(text).width;
        if (this._textWidthCache.size > 400) this._textWidthCache.clear();
        this._textWidthCache.set(key, w);
      }
      return w;
    }

    _drawHudOverlay() {
      const ctx = this.hudCtx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.w, this.h);

      const compact = this.w < 640;
      const hudDpr = this._hudDpr();
      const snapPx = (v) => Math.round(v * hudDpr) / hudDpr;
      const worldPt = this._worldPt;
      const projected = [];

      for (const r of this.rungs) {
        // Project mid-rung center in world space (respecting Horizontal/Vertical orientation)
        worldPt.copy(r.midPos).applyMatrix4(this.rootGroup.matrixWorld);
        const dist = worldPt.distanceTo(this.camera.position);
        this._tmpVec.copy(worldPt).project(this.camera);
        if (this._tmpVec.z > 1) continue;
        projected.push({
          rung: r,
          sx: (this._tmpVec.x * 0.5 + 0.5) * this.w,
          sy: (-this._tmpVec.y * 0.5 + 0.5) * this.h,
          dist,
        });
      }
      this.projected = projected;

      // Cross-world highlight rings, keyboard focus reticle, and critical alert halo
      const nowHud = performance.now();
      const hasLinked = this._linkedHostIds.size > 0 && nowHud < this._linkedHostUntil;
      if (hasLinked || this.kbdFocusedId || this._alertChoreo.active) {
        ctx.save();
        const pulse = 0.5 + 0.5 * Math.sin(nowHud * 0.0085);
        for (const it of projected) {
          const id = it.rung.id;
          if (this._alertChoreo.active && id === this._alertChoreo.hostId) {
            ctx.strokeStyle = `rgba(244, 63, 94, ${0.58 + pulse * 0.4})`;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, 16 + pulse * 12, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (hasLinked && this._linkedHostIds.has(id)) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.5 + pulse * 0.4})`;
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, 14 + pulse * 8, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (this.kbdFocusedId === id) {
            ctx.strokeStyle = '#5EF2C0';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.arc(it.sx, it.sy, 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
        ctx.restore();
      }

      // De-collided crisp genetic sequence labels floating cleanly beside each base pair
      const ordered = [...projected].sort((a, b) => {
        if (a.rung.id === this.hoveredId) return -1;
        if (b.rung.id === this.hoveredId) return 1;
        if (a.rung.id === 'hex') return -1;
        if (b.rung.id === 'hex') return 1;
        return a.dist - b.dist;
      });

      const placed = [];
      const overlaps = (rc) =>
        placed.some((p) => rc.x < p.x + p.w + 5 && rc.x + rc.w + 5 > p.x && rc.y < p.y + p.h + 3 && rc.y + rc.h + 3 > p.y);

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';

      for (const it of ordered) {
        if (it.sx < 24 || it.sx > this.w - 24 || it.sy < 46 || it.sy > this.h - 26) continue;
        const r = it.rung;
        const n = r.node;
        const isHex = r.id === 'hex';
        const isHover = r.id === this.hoveredId;

        const title = isHex ? `HEX · ${Math.round(this.hexPowerW)}W` : r.id;
        const bwStr = window.GrafCharts ? window.GrafCharts.fmtBytesRate(r.bw, true) : '';
        const sub = compact
          ? bwStr
          : `${bwStr} · ${isHex ? '0 ms' : this._fmtLatency(n.latencyMs)} · ${Math.round(n.cpuPct || 0)}%`;

        const tFont = isHover || isHex ? '700 10.5px JetBrains Mono, monospace' : '700 9.5px JetBrains Mono, monospace';
        const sFont = '600 8.5px JetBrains Mono, monospace';
        const tw = this._measureTextCached(ctx, tFont, title);
        const sw = sub ? this._measureTextCached(ctx, sFont, sub) : 0;

        const bw = Math.max(tw, sw) + 10;
        const bh = sub ? 24 : 15;

        // Alternate above / below the DNA helix wave so all 16 base pairs stay spread and crystal-clear!
        const dirY = r.idx % 2 === 0 ? -1 : 1;
        const cands = [
          { cx: it.sx, cy: it.sy + dirY * (compact ? 28 : 42) },
          { cx: it.sx, cy: it.sy - dirY * (compact ? 28 : 42) },
          { cx: it.sx, cy: it.sy + dirY * (compact ? 50 : 68) },
          { cx: it.sx, cy: it.sy },
        ];
        let chosen = null;
        for (const c of cands) {
          const x = Math.max(8, Math.min(this.w - bw - 8, c.cx - bw * 0.5));
          const y = Math.max(46, Math.min(this.h - bh - 12, c.cy - bh * 0.5));
          const rect = { x, y, w: bw, h: bh, cx: x + bw * 0.5, cy: y + bh * 0.5 };
          if (!overlaps(rect)) {
            chosen = rect;
            break;
          }
        }
        if (!chosen) continue;
        placed.push(chosen);

        // Delicate genomic leader tick linking the base-pair core to its tag (perf-v10: pixel-snapped at true DPR)
        const sxSnap = snapPx(it.sx);
        const sySnap = snapPx(it.sy);
        const rx = snapPx(chosen.x);
        const ry = snapPx(chosen.y);
        const rcx = snapPx(chosen.cx);
        const rcy = snapPx(chosen.cy);
        ctx.strokeStyle = isHover ? 'rgba(255,255,255,0.6)' : 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(sxSnap, sySnap);
        ctx.lineTo(rcx, rcy);
        ctx.stroke();

        if (isHover || isHex) {
          ctx.fillStyle = 'rgba(6, 12, 24, 0.86)';
          ctx.strokeStyle = isHex ? 'rgba(255, 138, 43, 0.55)' : 'rgba(255, 255, 255, 0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(rx, ry, chosen.w, chosen.h, 5) : ctx.rect(rx, ry, chosen.w, chosen.h);
          ctx.fill();
          ctx.stroke();
        }

        ctx.font = tFont;
        ctx.strokeStyle = 'rgba(4, 7, 15, 0.95)';
        ctx.lineWidth = 3;
        const ty = snapPx(sub ? chosen.y + 7.5 : chosen.cy);
        ctx.strokeText(title, rcx, ty);
        ctx.fillStyle = isHover ? '#ffffff' : isHex ? '#FFB347' : '#e6f1ff';
        ctx.fillText(title, rcx, ty);

        if (sub) {
          ctx.font = sFont;
          const sySub = snapPx(chosen.y + 18);
          ctx.strokeText(sub, rcx, sySub);
          ctx.fillStyle = r.bwNorm > 0.45 ? '#5EF2C0' : '#94a3b8';
          ctx.fillText(sub, rcx, sySub);
        }
      }
      ctx.restore();
    }
  }

  window.TelemetryDnaHelix = TelemetryDnaHelix;
})();
