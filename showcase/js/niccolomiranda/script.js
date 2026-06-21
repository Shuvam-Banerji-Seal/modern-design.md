/* ==========================================================================
   Miranda — Paper Portfolio · sample recreation
   Vanilla JS + GSAP + Three.js (both loaded via CDN and feature-guarded).
   Implements: --vh fix · WebGL paper-curtain transition · menu overlay ·
   hide-on-scroll nav · drag carousel · scroll reveals · stat count-up.
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasTHREE = typeof window.THREE !== 'undefined';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'power3.inOut';

  /* ------------------------------------------------------------------ */
  /* --vh custom property fix (iOS address-bar height bug)            */
  /* ------------------------------------------------------------------ */
  function setVh() {
    document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01).toFixed(4) + 'px');
  }
  setVh();
  window.addEventListener('resize', setVh);
  window.addEventListener('orientationchange', setVh);

  /* ==================================================================== */
  /* PaperCurtain — full-screen ripped-paper shader overlay               */
  /* Mirrors the original OGL effect using Three.js primitives.           */
  /* ==================================================================== */
  function makeGrainTexture() {
    var size = 256;
    var cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    var cx = cv.getContext('2d');
    var img = cx.createImageData(size, size);
    for (var i = 0; i < img.data.length; i += 4) {
      var v = 200 + Math.random() * 55;
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
    var tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  var VERT = [
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = uv;',
    '  gl_Position = vec4(position.xy, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'varying vec2 vUv;',
    'uniform float uProgress;',
    'uniform float uTime;',
    'uniform vec3 uColor;',
    'uniform sampler2D uGrain;',
    '',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }',
    'float noise(vec2 p){',
    '  vec2 i = floor(p); vec2 f = fract(p);',
    '  f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),',
    '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);',
    '}',
    'float fbm(vec2 p){',
    '  float v = 0.0; float a = 0.5;',
    '  for (int k = 0; k < 5; k++) { v += a * noise(p); p *= 2.02; a *= 0.5; }',
    '  return v;',
    '}',
    '',
    'void main() {',
    '  float alive = step(0.0015, uProgress);',
    '  if (alive < 0.5) discard;',
    '  float curve = sin(uProgress * 3.14159265);',
    '  float n = fbm(vUv * vec2(5.0, 3.0) + uTime * 0.05);',
    '  float ripped = (fbm(vec2(vUv.x * 16.0, vUv.y * 4.0)) - 0.5) * 0.24;',
    '  float limit = 1.0 - clamp(uProgress + curve * 0.06 - ripped - n * 0.08, 0.0, 1.4);',
    '  float torn = smoothstep(limit, limit + 0.004, vUv.y);',
    '  if (torn < 0.002) discard;',
    '  vec3 grain = texture2D(uGrain, vUv * 3.0).rgb;',
    '  vec3 col = uColor * (0.88 + 0.22 * grain.r);',
    '  gl_FragColor = vec4(col, torn);',
    '}'
  ].join('\n');

  function PaperCurtain(canvas) {
    this.canvas = canvas;
    this.busy = false;
    if (!hasTHREE) return;

    /* graceful degradation: no WebGL → page simply runs without the curtain */
    var probe = document.createElement('canvas');
    var gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return;

    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });
    } catch (err) {
      this.renderer = null;
      return;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    var color = new THREE.Color('#1D1D1B');
    this.uniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uColor: { value: new THREE.Vector3(color.r, color.g, color.b) },
      uGrain: { value: makeGrainTexture() }
    };

    var material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: this.uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false
    });

    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    this.scene.add(mesh);

    this.resize();
    window.addEventListener('resize', this.resize.bind(this));

    var self = this;
    var tick = function (t) {
      self.uniforms.uTime.value = t * 0.001;
      if (self.uniforms.uProgress.value > 0.0001) self.renderer.render(self.scene, self.camera);
    };
    if (hasGSAP) { gsap.ticker.add(tick); }
    else {
      var loop = function (t) { tick(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  }

  PaperCurtain.prototype.resize = function () {
    if (!this.renderer) return;
    var w = window.innerWidth, h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h, false);
  };

  PaperCurtain.prototype.to = function (value, duration, onComplete) {
    if (!this.uniforms) { if (onComplete) onComplete(); return; }
    if (!hasGSAP || reducedMotion) {
      this.uniforms.uProgress.value = value;
      this.renderer.render(this.scene, this.camera);
      if (onComplete) onComplete();
      return;
    }
    gsap.to(this.uniforms.uProgress, { value: value, duration: duration, ease: EASE, onComplete: onComplete });
  };

  /* ==================================================================== */
  /* Boot                                                                 */
  /* ==================================================================== */
  var curtainCanvas = $('#below-canvas');
  var curtain = new PaperCurtain(curtainCanvas);

  /* ---------- app entrance ---------- */
  var app = $('#app');
  function appear() {
    app.style.animation = 'fade-app 1s ease-out both';
  }
  window.setTimeout(appear, hasGSAP && !reducedMotion ? 150 : 0);

  /* ==================================================================== */
  /* Menu overlay                                                         */
  /* ==================================================================== */
  var menu = $('#menu');
  var toggle = $('#menu-toggle');
  var nav = $('.nav');
  var menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    if (open) {
      menu.classList.add('is-open');
      document.body.classList.add('no-scroll');
      curtain.to(1, 1.1);
      window.setTimeout(function () { curtain.to(0, 1.2); }, 1150);
    } else {
      curtain.to(1, 0.7, function () {
        menu.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
        window.setTimeout(function () { curtain.to(0, 1.0); }, 60);
      });
    }
  }

  toggle.addEventListener('click', function () { setMenu(!menuOpen); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
  });

  /* ==================================================================== */
  /* Hide nav on scroll down                                              */
  /* ==================================================================== */
  var lastY = window.pageYOffset;
  window.addEventListener('scroll', function () {
    var y = window.pageYOffset;
    if (y > lastY && y > 160 && !menuOpen) { nav.classList.add('hide'); }
    else { nav.classList.remove('hide'); }
    lastY = y;
  }, { passive: true });

  /* ==================================================================== */
  /* Butter-style drag carousel                                           */
  /* ==================================================================== */
  function initSlider() {
    var container = $('[data-butter-container]');
    var slidable = $('[data-butter-slidable]');
    if (!container || !slidable) return;

    var x = 0, targetX = 0, maxX = 0;
    var dragging = false, startX = 0, startTargetX = 0, velocity = 0, lastMoveX = 0;

    function bounds() {
      var over = slidable.scrollWidth - window.innerWidth;
      maxX = Math.max(0, over + window.innerWidth * 0.02);
      targetX = Math.min(targetX, 0); targetX = Math.max(targetX, -maxX);
    }

    bounds();
    /* initial offset ≈ viewport * 0.62 / dragSpeed, like the original boot */
    targetX = x = -Math.min(maxX, window.innerWidth * (0.62 / 2.5));

    container.addEventListener('pointerdown', function (e) {
      dragging = true;
      startX = e.clientX;
      startTargetX = targetX;
      velocity = 0;
      lastMoveX = e.clientX;
      container.classList.add('is-dragging');
      if (container.setPointerCapture) { try { container.setPointerCapture(e.pointerId); } catch (err) {} }
    });

    container.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      velocity = e.clientX - lastMoveX;
      lastMoveX = e.clientX;
      targetX = Math.max(-maxX - 40, Math.min(40, startTargetX + dx));
    });

    function release(e) {
      if (!dragging) return;
      dragging = false;
      container.classList.remove('is-dragging');
      targetX += velocity * 14;                       /* inertia flick */
      targetX = Math.max(-maxX, Math.min(0, targetX)); /* clamp back in-bounds */
      if (container.releasePointerCapture && e.pointerId !== undefined) {
        try { container.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    }
    container.addEventListener('pointerup', release);
    container.addEventListener('pointercancel', release);
    container.addEventListener('pointerleave', release);

    container.addEventListener('click', function (e) {
      if (Math.abs(x - targetX) > 4 || Math.abs(velocity) > 6) e.preventDefault();
    }, true);

    window.addEventListener('resize', bounds);

    (function raf() {
      if (!dragging) targetX = Math.max(-maxX, Math.min(0, targetX + (0 - 0)));
      x += (targetX - x) * 0.15; /* smoothAmount 0.15 */
      slidable.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0px, 0px)';
      requestAnimationFrame(raf);
    })();
  }
  initSlider();

  /* ==================================================================== */
  /* Scroll reveals                                                       */
  /* ==================================================================== */
  var revealables = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion) {
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        window.setTimeout(function () { el.classList.add('is-revealed'); }, i * 90);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ==================================================================== */
  /* Stat count-up                                                        */
  /* ==================================================================== */
  var counters = $$('[data-count]');
  function runCount(el) {
    var end = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reducedMotion || !hasGSAP) { el.textContent = String(end); return; }
    var obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 1.6,
      ease: 'power3.out',
      onUpdate: function () { el.textContent = String(Math.round(obj.v)); }
    });
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        cio.unobserve(entry.target);
        runCount(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(runCount);
  }

  /* ==================================================================== */
  /* Internal "page" transitions — paper curtain sweep                    */
  /* ==================================================================== */
  var transitioning = false;
  $$('a[data-transition]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;                 /* let real links pass */
      e.preventDefault();
      if (transitioning) return;
      transitioning = true;

      var go = function () {
        var dest = document.querySelector(href);
        if (dest) dest.scrollIntoView({ behavior: 'auto' });
        window.history.replaceState(null, '', href);
        window.setTimeout(function () {
          curtain.to(0, 1.1, function () { transitioning = false; });
        }, 120);
      };

      if (menuOpen) {
        menu.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
        menu.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.classList.remove('open');
        menuOpen = false;
      }

      if (hasGSAP && !reducedMotion) {
        gsap.to('.nav-word, .n-text, .paper-background', { opacity: 0.35, duration: 0.6, ease: 'expo.out' });
        window.setTimeout(function () {
          gsap.to('.nav-word, .n-text, .paper-background', { opacity: 1, duration: 0.6, ease: 'expo.out' });
        }, 900);
      }
      curtain.to(1, 1.0, go);
    });
  });

  /* fake social links — swallow navigation so the demo stays self-contained */
  $$('a[data-fake]').forEach(function (link) {
    link.addEventListener('click', function (e) { e.preventDefault(); });
  });

})();
