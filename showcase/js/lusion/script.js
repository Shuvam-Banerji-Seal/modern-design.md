/* ==========================================================================
   Lusion — showcase script.js
   Recreation of the runtime behavior described in websites/lusion/design.md
   --------------------------------------------------------------------------
   Implements:
     • A custom Tween class (the design.md "Custom TWEEN" engine) used for
       the preloader odometer, char/word reveals, and the 3D camera dolly.
     • A real Three.js r158 WebGL scene behind the DOM (astronaut structure,
       instanced tunnel wall, broken-glass particles, custom ShaderMaterial
       grid floor, ACESFilmicToneMapping) — exactly the engine advertised.
     • IntersectionObserver-driven letter/word reveal (145 .char / 108 .word
       spans described in design.md).
     • Header menu panel, sound toggle with WebAudio analyser bars, video
       overlay controls with custom cursor, newsletter validation, smooth
       scroll, scroll-up button, is-white-bg surface flipping on scroll.
   ========================================================================== */

(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     0. Small helpers
     ---------------------------------------------------------------------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp  = (a, b, t) => a + (b - a) * t;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     1. Custom Tween engine — matches the design.md "Custom TWEEN" pattern:
            new Tween(obj).to({...}).start()
        with .ease / .onStart / .onUpdate / .onComplete chaining.
     ---------------------------------------------------------------------- */
  const _activeTweens = [];

  function Tween(target) {
    this.target = target;
    this._props = {};
    this._duration = 1000;
    this._ease = (t) => t;
    this._onStart = null;
    this._onUpdate = null;
    this._onComplete = null;
    this._from = null;
    this._startTime = 0;
    this._started = false;
  }
  Tween.prototype.to = function (props) {
    for (const k in props) this._props[k] = props[k];
    return this;
  };
  Tween.prototype.dur = function (ms) { this._duration = ms; return this; };
  Tween.prototype.ease = function (fn) { this._ease = fn; return this; };
  Tween.prototype.onStart = function (fn) { this._onStart = fn; return this; };
  Tween.prototype.onUpdate = function (fn) { this._onUpdate = fn; return this; };
  Tween.prototype.onComplete = function (fn) { this._onComplete = fn; return this; };
  Tween.prototype.start = function () {
    this._from = {};
    for (const k in this._props) {
      this._from[k] = typeof this.target[k] === "number" ? this.target[k] : 0;
    }
    this._startTime = performance.now();
    _activeTweens.push(this);
    return this;
  };

  const EASE = {
    material: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, // cubic-bezier(.4,0,.1,1) approx
    expoOut:  (t) => 1 - Math.pow(2, -10 * t),
    powerIn:  (t) => t * t,
  };

  function tickTweens(now) {
    for (let i = _activeTweens.length - 1; i >= 0; i--) {
      const tw = _activeTweens[i];
      const p = clamp((now - tw._startTime) / tw._duration, 0, 1);
      const e = tw._ease(p);
      for (const k in tw._props) {
        const from = tw._from[k] || 0;
        tw.target[k] = from + (tw._props[k] - from) * e;
      }
      if (!tw._started) { tw._started = true; if (tw._onStart) tw._onStart(); }
      if (tw._onUpdate) tw._onUpdate(tw.target, p);
      if (p >= 1) {
        if (tw._onComplete) tw._onComplete();
        _activeTweens.splice(i, 1);
      }
    }
    requestAnimationFrame(tickTweens);
  }
  requestAnimationFrame(tickTweens);

  /* ----------------------------------------------------------------------
     2. Split text — chars (hero title) and words (every display heading)
        Mirrors the 145 .char / 108 .word spans described in design.md.
     ---------------------------------------------------------------------- */
  function splitChars(el) {
    const words = String(el.textContent || "").split(/\s+/).filter(Boolean);
    el.innerHTML = "";
    el.classList.add("is-split-chars");
    let charIndex = 0;
    words.forEach((word, wi) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "word";
      word.split("").forEach((ch) => {
        const charSpan = document.createElement("span");
        charSpan.className = "char";
        charSpan.textContent = ch;
        charSpan.style.transitionDelay = (charIndex * 18) + "ms";
        wordSpan.appendChild(charSpan);
        charIndex++;
      });
      el.appendChild(wordSpan);
      if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return el;
  }
  function splitWords(el) {
    const words = String(el.textContent || "").split(/\s+/).filter(Boolean);
    el.innerHTML = "";
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = w;
      span.style.transitionDelay = (i * 70) + "ms";
      el.appendChild(span);
      el.appendChild(document.createTextNode(" "));
    });
    return el;
  }
  function splitAll() {
    $$('[data-split="chars"]').forEach(splitChars);
    $$('[data-split="words"]').forEach(splitWords);
  }

  /* ----------------------------------------------------------------------
     3. Reveal on scroll — IntersectionObserver adds .is-revealed
     ---------------------------------------------------------------------- */
  function setupReveal() {
    const targets = $$('.hero-title, [data-split="words"]');
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });
    targets.forEach((el) => io.observe(el));

    // Hero title reveals immediately after preloader is done.
    const heroTitle = $(".hero-title");
    if (heroTitle) {
      setTimeout(() => heroTitle.classList.add("is-revealed"), 1200);
    }
  }

  /* ----------------------------------------------------------------------
     4. Preloader odometer — counts 0 → 100, then fades out
     ---------------------------------------------------------------------- */
  function runPreloader(done) {
    const preloader = $("#preloader");
    const digit = $("#preloader-digit");
    if (!preloader || !digit) { if (done) done(); return; }

    const counter = { value: 0 };
    new Tween(counter)
      .to({ value: 100 })
      .dur(2000)
      .ease(EASE.expoOut)
      .onUpdate((c) => {
        digit.textContent = String(Math.round(c.value)).padStart(2, "0");
      })
      .onComplete(() => {
        digit.textContent = "100";
        setTimeout(() => {
          preloader.classList.add("is-hidden");
          document.documentElement.classList.remove("is-loading");
          document.documentElement.classList.add("is-ready");
          if (done) done();
        }, 350);
      })
      .start();
  }

  /* ----------------------------------------------------------------------
     5. Three.js r158 scene — the WebGL canvas behind the DOM
        Faithful elements from design.md:
          • WebGLRenderer with ACESFilmicToneMapping
          • PerspectiveCamera, Scene
          • MeshStandardMaterial + MeshPhysicalMaterial (astronaut)
          • InstancedMesh (tunnel wall — 363 KB .buf equivalent)
          • BufferGeometry (broken glass particles)
          • Custom ShaderMaterial (holographic grid)
          • PointLight + AmbientLight + DirectionalLight
          • Camera dolly bound to scroll progress
     ---------------------------------------------------------------------- */
  let scene, camera, renderer, clock;
  let astronaut, tunnelRing, glassPoints, gridFloor;
  let scrollProgress = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  function initThree() {
    const canvas = $("#webgl-canvas");
    if (!canvas || typeof THREE === "undefined") return false;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    } catch (err) {
      console.warn("WebGL unavailable, falling back to CSS-only mode.");
      return false;
    }

    scene = new THREE.Scene();
    scene.background = null; // transparent — DOM surface shows through
    scene.fog = new THREE.FogExp2(0x000000, 0.012);

    camera = new THREE.PerspectiveCamera(
      55, window.innerWidth / window.innerHeight, 0.1, 200
    );
    camera.position.set(0, 0, 18);

    clock = new THREE.Clock();

    // --- Lighting ---
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(6, 8, 10);
    scene.add(key);
    const bluePoint = new THREE.PointLight(0x1a2ffb, 2.2, 60);
    bluePoint.position.set(-10, 4, 6);
    scene.add(bluePoint);
    const greenPoint = new THREE.PointLight(0xc1ff00, 1.4, 50);
    greenPoint.position.set(10, -6, 4);
    scene.add(greenPoint);

    // --- Astronaut structure: helmet + torus-knot structure + greeble ---
    astronaut = new THREE.Group();

    const helmetMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.4,
      roughness: 0.15,
      transmission: 0.4,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(2.4, 64, 64), helmetMat);
    astronaut.add(helmet);

    const structureMat = new THREE.MeshStandardMaterial({
      color: 0x2b2e3a,
      metalness: 0.8,
      roughness: 0.25,
    });
    const structure = new THREE.Mesh(
      new THREE.TorusKnotGeometry(3.4, 0.18, 220, 24, 2, 5),
      structureMat
    );
    astronaut.add(structure);

    // greeble — small floating icosahedrons around the figure
    const greebleMat = new THREE.MeshStandardMaterial({
      color: 0x8832f7, metalness: 0.6, roughness: 0.3,
      emissive: 0x1a2ffb, emissiveIntensity: 0.2,
    });
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.18 + Math.random() * 0.2, 0),
        greebleMat
      );
      const r = 4.2 + Math.random() * 0.8;
      const a = (i / 8) * Math.PI * 2;
      g.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 4, Math.sin(a) * r);
      g.userData.spin = Math.random() * 0.02 + 0.005;
      g.userData.axis = new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize();
      astronaut.add(g);
    }
    scene.add(astronaut);

    // --- InstancedMesh: the "tunnel wall" of repeated block tiles ---
    const tileGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6);
    const tileMat = new THREE.MeshStandardMaterial({
      color: 0x121416, metalness: 0.7, roughness: 0.4,
      emissive: 0x0016ec, emissiveIntensity: 0.08,
    });
    const TILES = 180;
    tunnelRing = new THREE.InstancedMesh(tileGeo, tileMat, TILES);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < TILES; i++) {
      const ring = Math.floor(i / 30);
      const seg = i % 30;
      const angle = (seg / 30) * Math.PI * 2;
      const radius = 8 + ring * 1.2;
      dummy.position.set(
        Math.cos(angle) * radius,
        (ring - 3) * 2.4 + (Math.random() - 0.5) * 0.6,
        Math.sin(angle) * radius - ring * 2.0
      );
      dummy.rotation.set(Math.random() * 0.4, angle, Math.random() * 0.4);
      const s = 0.8 + Math.random() * 1.2;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      tunnelRing.setMatrixAt(i, dummy.matrix);
    }
    tunnelRing.instanceMatrix.needsUpdate = true;
    scene.add(tunnelRing);

    // --- Broken-glass particles (BufferGeometry + Points) ---
    const GLASS = 800;
    const positions = new Float32Array(GLASS * 3);
    const colors = new Float32Array(GLASS * 3);
    const palette = [
      [1.0, 1.0, 1.0],
      [0.76, 0.19, 0.97], // purple
      [0.10, 0.18, 0.98], // blue
      [0.76, 1.0, 0.0],   // green
    ];
    for (let i = 0; i < GLASS; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 10;
      const c = palette[i % palette.length];
      colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2];
    }
    const glassGeo = new THREE.BufferGeometry();
    glassGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    glassGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const glassMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    glassPoints = new THREE.Points(glassGeo, glassMat);
    scene.add(glassPoints);

    // --- Custom ShaderMaterial: holographic grid floor ---
    const gridUniforms = { uTime: { value: 0 }, uColor: { value: new THREE.Color(0x1a2ffb) } };
    const gridMat = new THREE.ShaderMaterial({
      uniforms: gridUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: [
        "varying vec2 vUv;",
        "varying vec3 vPos;",
        "void main() {",
        "  vUv = uv;",
        "  vPos = position;",
        "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
        "}",
      ].join("\n"),
      fragmentShader: [
        "varying vec2 vUv;",
        "varying vec3 vPos;",
        "uniform float uTime;",
        "uniform vec3 uColor;",
        "void main() {",
        "  float lineX = abs(sin(vPos.x * 1.5 + uTime));",
        "  float lineZ = abs(sin(vPos.z * 1.5 + uTime * 0.6));",
        "  float grid = step(0.96, lineX) + step(0.96, lineZ);",
        "  vec3 col = uColor * grid * 0.6;",
        "  float dist = length(vPos.xz) / 40.0;",
        "  float fade = 1.0 - smoothstep(0.0, 1.0, dist);",
        "  gl_FragColor = vec4(col, fade * 0.55);",
        "}",
      ].join("\n"),
    });
    gridFloor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, 1, 1), gridMat);
    gridFloor.rotation.x = -Math.PI / 2;
    gridFloor.position.y = -6;
    gridFloor.userData.uniforms = gridUniforms;
    scene.add(gridFloor);

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove);
    animate();
    return true;
  }

  function onResize() {
    if (!renderer || !camera) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onPointerMove(e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!scene || !camera || !renderer) return;
    const t = clock.getElapsedTime();

    // Smooth mouse for parallax
    mouse.x = lerp(mouse.x, mouse.tx, 0.05);
    mouse.y = lerp(mouse.y, mouse.ty, 0.05);

    if (astronaut) {
      astronaut.rotation.y = t * 0.15 + mouse.x * 0.3;
      astronaut.rotation.x = Math.sin(t * 0.4) * 0.1 + mouse.y * 0.2;
      astronaut.children.forEach((child) => {
        if (child.userData.spin && child.userData.axis) {
          child.rotateOnAxis(child.userData.axis, child.userData.spin);
        }
      });
    }
    if (tunnelRing) {
      tunnelRing.rotation.y = t * 0.05;
      tunnelRing.rotation.z = scrollProgress * 0.4;
    }
    if (glassPoints) {
      glassPoints.rotation.y = t * 0.02;
      const pos = glassPoints.geometry.attributes.position.array;
      for (let i = 1; i < pos.length; i += 3) {
        pos[i] += Math.sin(t + i) * 0.003;
      }
      glassPoints.geometry.attributes.position.needsUpdate = true;
    }
    if (gridFloor && gridFloor.userData.uniforms) {
      gridFloor.userData.uniforms.uTime.value = t;
    }

    // Camera dolly — scrollProgress 0..1 maps to camera moving through the
    // tunnel (design.md: "vh * 4200 of scroll height consumed by goal section").
    const targetZ = 18 - scrollProgress * 30;
    const targetY = scrollProgress * 4 + mouse.y * -1.5;
    camera.position.z = lerp(camera.position.z, targetZ, 0.06);
    camera.position.y = lerp(camera.position.y, targetY, 0.06);
    camera.position.x = lerp(camera.position.x, mouse.x * 2, 0.06);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  /* ----------------------------------------------------------------------
     6. Scroll handling — surface flip, header state, scroll-nav, camera dolly
     ---------------------------------------------------------------------- */
  function setupScroll() {
    const header = $("#site-header");
    const scrollNav = $("#scroll-nav-section");
    const sections = $$("main .section, .footer-section");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = clamp(y / max, 0, 1);

      // Header background appears once scrolled
      if (header) header.classList.toggle("is-scrolled", y > 40);

      // Scroll-nav visibility
      if (scrollNav) scrollNav.classList.toggle("is-visible", y > window.innerHeight * 0.5);

      // Surface flip — when the end section or footer is in view, go dark.
      const endEl = $("#end-section");
      const footerEl = $("#footer-section");
      if (endEl) {
        const r = endEl.getBoundingClientRect();
        const dark = r.top < window.innerHeight * 0.5 || footerEl.getBoundingClientRect().top < window.innerHeight;
        document.documentElement.classList.toggle("is-white-bg", !dark);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------------------
     7. Header menu panel
     ---------------------------------------------------------------------- */
  function setupMenu() {
    const btn = $("#header-menu-btn");
    const panel = $("#menu-panel");
    const closeBtn = $("#menu-close");
    if (!btn || !panel) return;
    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
    }
    btn.addEventListener("click", () => {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    $$(".menu-link", panel).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ----------------------------------------------------------------------
     8. Sound toggle with WebAudio analyser bars (Howler-style stub)
     ---------------------------------------------------------------------- */
  function setupSound() {
    const btn = $("#header-right-sound-btn");
    const canvas = $("#sound-bars-canvas");
    if (!btn || !canvas) return;
    const ctx2d = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    let audioCtx = null;
    let analyser = null;
    let dataArray = null;
    let enabled = false;
    let oscillators = [];

    function drawBars() {
      requestAnimationFrame(drawBars);
      ctx2d.clearRect(0, 0, W, H);
      const bars = 5;
      const bw = W / (bars * 2 - 1);
      for (let i = 0; i < bars; i++) {
        let h;
        if (enabled && dataArray) {
          analyser.getByteFrequencyData(dataArray);
          h = (dataArray[i * 4] / 255) * H * 0.9 + 2;
        } else {
          h = 2 + Math.abs(Math.sin(performance.now() / 400 + i)) * 4;
        }
        ctx2d.fillStyle = enabled ? "#C1FF00" : "currentColor";
        ctx2d.fillRect(i * bw * 2, H - h, bw, h);
      }
    }
    drawBars();

    function startAudio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        dataArray = new Uint8Array(analyser.frequencyBinCount);
        const gain = audioCtx.createGain();
        gain.gain.value = 0.04;
        gain.connect(analyser);
        analyser.connect(audioCtx.destination);
        // Two detuned oscillators acting as an ambient drone
        [110, 110.5, 220].forEach((freq) => {
          const osc = audioCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = freq;
          osc.connect(gain);
          osc.start();
          oscillators.push(osc);
        });
      } catch (err) {
        console.warn("Audio unavailable:", err.message);
      }
    }
    function stopAudio() {
      oscillators.forEach((o) => { try { o.stop(); } catch (e) {} });
      oscillators = [];
      if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; analyser = null; }
    }

    btn.addEventListener("click", () => {
      enabled = !enabled;
      btn.setAttribute("aria-pressed", String(enabled));
      btn.setAttribute("aria-label", enabled ? "Mute ambient sound" : "Toggle ambient sound");
      if (enabled) { if (!audioCtx) startAudio(); else if (audioCtx.state === "suspended") audioCtx.resume(); }
      else stopAudio();
    });
  }

  /* ----------------------------------------------------------------------
     9. Video overlay — canvas-drawn reel, play/mute, progress, custom cursor
     ---------------------------------------------------------------------- */
  function setupVideoOverlay() {
    const overlay = $("#video-overlay");
    const canvas = $("#video-overlay-canvas");
    const playBtn = $("#video-overlay__play-btn");
    const muteBtn = $("#video-overlay__mute-btn");
    const progressBar = $("#video-overlay__progress-bar");
    const cursor = $("#video-overlay-cursor-svg");
    if (!overlay || !canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    let playing = false;
    let progress = 0;
    let t = 0;

    function drawFrame() {
      requestAnimationFrame(drawFrame);
      t += playing ? 0.016 : 0;
      if (playing) progress = (progress + 0.0016) % 1;
      if (progressBar) progressBar.style.width = (progress * 100) + "%";

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#0016EC");
      grad.addColorStop(0.5, "#8832F7");
      grad.addColorStop(1, "#000000");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const bars = 24;
      const bw = W / bars;
      ctx.fillStyle = "rgba(193,255,0,0.6)";
      for (let i = 0; i < bars; i++) {
        const h = (Math.sin(t * 2 + i * 0.4) * 0.5 + 0.5) * H * 0.4 * (playing ? 1 : 0.3);
        ctx.fillRect(i * bw + 2, H - h - 30, bw - 4, h);
      }
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "500 16px 'IBM Plex Mono', monospace";
      ctx.fillText(playing ? "REEL · PLAYING" : "REEL · PAUSED", 20, 36);
    }
    drawFrame();

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        playing = !playing;
        playBtn.setAttribute("aria-label", playing ? "Pause reel" : "Play reel");
        const label = playBtn.querySelector(".video-play-btn__label");
        if (label) label.textContent = playing ? "Pause" : "Play";
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        const muted = muteBtn.getAttribute("aria-pressed") === "true";
        muteBtn.setAttribute("aria-pressed", String(!muted));
        const label = muteBtn.querySelector(".video-mute-btn__label");
        if (label) label.textContent = !muted ? "Unmute" : "Mute";
      });
    }
    overlay.addEventListener("pointermove", (e) => {
      const rect = overlay.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (cursor) {
        cursor.style.left = x + "px";
        cursor.style.top  = y + "px";
      }
    });
  }

  /* ----------------------------------------------------------------------
     10. Newsletter validation
     ---------------------------------------------------------------------- */
  function setupNewsletter() {
    const form = $("#newsletter-form");
    const input = $("#newsletter-input");
    const errEl = $("#newsletter-error");
    if (!form || !input || !errEl) return;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = input.value.trim();
      errEl.classList.remove("is-success");
      if (!value) {
        errEl.textContent = "Please enter your email.";
        input.focus();
        return;
      }
      if (!emailRe.test(value)) {
        errEl.textContent = "That email looks invalid — try again.";
        input.focus();
        return;
      }
      errEl.textContent = "Thanks — you are on the list.";
      errEl.classList.add("is-success");
      form.reset();
    });
  }

  /* ----------------------------------------------------------------------
     11. Scroll-up button + smooth scroll for in-page anchors
     ---------------------------------------------------------------------- */
  function setupScrollUp() {
    const btn = $("#scroll-up-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
  function setupSmoothScroll() {
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      });
    });
  }

  /* ----------------------------------------------------------------------
     12. Footer year
     ---------------------------------------------------------------------- */
  function setFooterYear() {
    const el = $("#footer-year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------------------
     13. Project item hover micro-interaction (parallax tilt)
     ---------------------------------------------------------------------- */
  function setupProjectHover() {
    $$(".project-item").forEach((card) => {
      const img = card.querySelector(".project-item-image");
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        if (img) img.style.transform = `scale(1.06) translate(${x * 8}px, ${y * 8}px)`;
      });
      card.addEventListener("pointerleave", () => {
        if (img) img.style.transform = "";
      });
    });
  }

  /* ----------------------------------------------------------------------
     14. Boot — runs after DOM is ready, defers Three.js until window load
     ---------------------------------------------------------------------- */
  function bootDOM() {
    splitAll();
    setupReveal();
    setupMenu();
    setupSound();
    setupVideoOverlay();
    setupNewsletter();
    setupScrollUp();
    setupSmoothScroll();
    setFooterYear();
    setupProjectHover();
    setupScroll();
  }

  function bootThree() {
    // Three.js loads with `defer`, so it should be defined by window.load.
    if (typeof THREE === "undefined") {
      console.warn("Three.js not loaded — WebGL scene disabled.");
      return;
    }
    initThree();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootDOM);
  } else {
    bootDOM();
  }
  window.addEventListener("load", function () {
    runPreloader(bootThree);
  });
})();
