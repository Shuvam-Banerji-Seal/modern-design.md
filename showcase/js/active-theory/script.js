/* ==========================================================================
   Active Theory — showcase script.js
   Recreates the runtime behaviour described in
   websites/active-theory/design.md: capability gate, cyan-dot loader,
   Three.js #Stage scene, in-house-style TweenManager (easeOutCubic family),
   inertial scroll with keyboard deltas, custom cursor, ticker loop and the
   frosted contact overlay.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     0. Config — values mirror design.md tokens
  ------------------------------------------------------------------ */
  var CONFIG = {
    accent: 0x1a6dea,
    accentLight: 0x3787ff,
    accentPale: 0x79aeff,
    cyan: 0x00ffff,
    particleCount: 1500,
    cameraZ: 8,
    keyboardDelta: 150,          // ArrowUp/Down step, per the Scroll class
    pageDelta: 600,
    spaceDelta: 450,
    keyTweenMs: 400,             // scrollTo tween duration
    anchorTweenMs: 600,          // default cross-fade / navigate duration
    inertiaDecay: 0.9            // _scrollInertia[axis] *= .9 per frame
  };

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var body = document.body;
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };

  /* ------------------------------------------------------------------
     1. Capability gate — mirrors the optional-chaining eval check
  ------------------------------------------------------------------ */
  try {
    eval('let obj = {}; obj?.prop');
  } catch (err) {
    var fallback = document.createElement('div');
    fallback.className = 'unsupported';
    fallback.innerHTML = '<h1>Your browser is not supported</h1>';
    document.documentElement.replaceChildren(fallback);
    return;
  }

  /* ------------------------------------------------------------------
     2. Easing library — subset of TweenManager._getEase identifiers
  ------------------------------------------------------------------ */
  var Easing = {
    linear: function (t) { return t; },
    easeInQuad: function (t) { return t * t; },
    easeOutQuad: function (t) { return 1 - (1 - t) * (1 - t); },
    easeInSine: function (t) { return 1 - Math.cos((t * Math.PI) / 2); },
    easeOutSine: function (t) { return Math.sin((t * Math.PI) / 2); },
    easeInOutSine: function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; },
    easeOutCubic: function (t) { return 1 - Math.pow(1 - t, 3); },
    easeInOutCubic: function (t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    },
    easeOutQuart: function (t) { return 1 - Math.pow(1 - t, 4); },
    easeOutQuint: function (t) { return 1 - Math.pow(1 - t, 5); },
    easeOutExpo: function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    easeOutCirc: function (t) { return Math.sqrt(1 - Math.pow(t - 1, 2)); }
  };

  /* Frame-rate normalized lerp alpha so a 0.1 lerp at 60 Hz feels identical
     on any refresh rate (mirrors Math.framerateNormalizeLerpAlpha). */
  var framerateNormalizeLerpAlpha = function (alpha, dt) {
    return 1 - Math.pow(1 - alpha, dt * 60);
  };

  /* ------------------------------------------------------------------
     3. TweenManager — minimal Hydra-style tween engine
  ------------------------------------------------------------------ */
  function TweenManager() {
    this.tweens = [];
  }

  TweenManager.prototype.tween = function (target, to, duration, ease, onUpdate, onComplete) {
    if (prefersReducedMotion) duration = 1;
    var from = {};
    for (var key in to) from[key] = target[key];
    var tw = {
      target: target,
      to: to,
      from: from,
      duration: Math.max(duration || 600, 1),
      ease: Easing[ease] || Easing.easeOutCubic,
      start: performance.now(),
      onUpdate: onUpdate,
      onComplete: onComplete
    };
    this.tweens.push(tw);
    return tw;
  };

  TweenManager.prototype.update = function (now) {
    for (var i = this.tweens.length - 1; i >= 0; i--) {
      var tw = this.tweens[i];
      var p = clamp((now - tw.start) / tw.duration, 0, 1);
      var e = tw.ease(p);
      for (var key in tw.to) {
        tw.target[key] = tw.from[key] + (tw.to[key] - tw.from[key]) * e;
      }
      if (tw.onUpdate) tw.onUpdate();
      if (p === 1) {
        this.tweens.splice(i, 1);
        if (tw.onComplete) tw.onComplete();
      }
    }
  };

  var tweener = new TweenManager();

  /* ------------------------------------------------------------------
     4. Loader — three cyan dots + caret + percent readout
  ------------------------------------------------------------------ */
  var loaderEl = document.getElementById('loader');
  var loaderText = document.getElementById('loader-text');

  function setLoaderPercent(value) {
    if (!loaderText) return;
    loaderText.textContent = 'Loading\u00A0\u00A0' +
      String(Math.round(clamp(value, 0, 100))).padStart(3, '0') + '%';
  }

  function finishLoading() {
    setLoaderPercent(100);
    loaderEl.classList.add('is-done');
    body.classList.remove('is-loading');
    body.classList.add('is-ready');           // triggers fadeInOpacity hero
    setTimeout(function () {
      if (loaderEl.parentNode) loaderEl.parentNode.removeChild(loaderEl);
    }, 900);
  }

  var loaderSettled = false;

  function runLoader() {
    var state = { p: 0 };
    var minMs = prefersReducedMotion ? 50 : 1500;
    var started = performance.now();

    function settle() {
      if (loaderSettled) return;
      loaderSettled = true;
      var wait = Math.max(0, minMs - (performance.now() - started));
      setTimeout(finishLoading, wait);
    }

    tweener.tween(state, { p: 96 }, minMs, 'easeOutQuart', function () {
      setLoaderPercent(state.p);
    });

    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(settle).catch(settle);
    } else {
      window.addEventListener('load', settle, { once: true });
    }
    setTimeout(settle, 2500); // hard cap — never hang on stalled resources
  }

  /* ------------------------------------------------------------------
     5. World — the full-bleed Three.js stage
  ------------------------------------------------------------------ */
  var World = null;
  var azureField;
  var cyanField;
  var wireMat;
  var core;
  var inner;
  var ring;

  /* Capability gate for the stage itself — mirrors the site's own
     feature-detect pass. We probe for a GL context before handing the
     canvas to Three.js so GL-less browsers fall back silently. */
  function webglSupported() {
    try {
      var probe = document.createElement('canvas');
      return !!(probe.getContext('webgl2') || probe.getContext('webgl'));
    } catch (err) {
      return false;
    }
  }

  function initWorld() {
    var canvas = document.getElementById('stage-canvas');
    if (!canvas || typeof THREE === 'undefined' || !webglSupported()) {
      body.classList.add('no-webgl');
      return null;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      // Probe can pass while real context creation fails (headless/no-GPU).
      body.classList.add('no-webgl');
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.055);

    var camera = new THREE.PerspectiveCamera(
      50, window.innerWidth / window.innerHeight, 0.1, 100
    );
    camera.position.set(0, 0, CONFIG.cameraZ);

    var group = new THREE.Group();
    scene.add(group);

    /* --- Azure particle halo ------------------------------------- */
    function buildPoints(count, radiusMin, radiusMax, color, size, opacity) {
      var positions = new Float32Array(count * 3);
      for (var i = 0; i < count; i++) {
        var r = radiusMin + Math.random() * (radiusMax - radiusMin);
        var theta = Math.random() * Math.PI * 2;
        var phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      var mat = new THREE.PointsMaterial({
        color: color,
        size: size,
        sizeAttenuation: true,
        transparent: true,
        opacity: opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      return new THREE.Points(geo, mat);
    }

    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var count = mobile ? Math.floor(CONFIG.particleCount / 2) : CONFIG.particleCount;

    var azureField = buildPoints(count, 3.2, 7.4, CONFIG.accent, 0.055, 0.85);
    var cyanField = buildPoints(Math.floor(count * 0.12), 2.6, 6.4, CONFIG.cyan, 0.09, 0.9);
    group.add(azureField, cyanField);

    /* --- Core wireframe geometry ---------------------------------- */
    var wireMat = new THREE.MeshBasicMaterial({
      color: CONFIG.accentLight,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    var core = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 1), wireMat);
    group.add(core);

    var innerMat = new THREE.MeshBasicMaterial({
      color: CONFIG.accentPale,
      transparent: true,
      opacity: 0.07
    });
    var inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), innerMat);
    group.add(inner);

    var ringMat = new THREE.MeshBasicMaterial({
      color: CONFIG.accent,
      transparent: true,
      opacity: 0.35
    });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(3, 0.015, 8, 140), ringMat);
    ring.rotation.x = Math.PI / 2.4;
    ring.rotation.y = 0.4;
    group.add(ring);

    /* --- Raycast target for hover glow ---------------------------- */
    raycasterTarget = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 16, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    group.add(raycasterTarget);

    /* --- State ----------------------------------------------------- */
    var world = {
      renderer: renderer,
      scene: scene,
      camera: camera,
      group: group,
      mouse: { x: 0, y: 0 },
      glow: { v: 0.28 },
      scrollProgress: 0,
      resize: function () {
        var w = window.innerWidth || document.body.clientWidth;
        var h = window.innerHeight || document.body.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };

    window.addEventListener('resize', world.resize);
    window.addEventListener('orientationchange', world.resize);

    canvas.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      if (loaderText) loaderText.textContent = 'Restoring';
      if (loaderEl) loaderEl.style.visibility = 'visible';
    });
    canvas.addEventListener('webglcontextrestored', function () {
      world.resize();
      if (loaderEl) loaderEl.style.visibility = 'hidden';
    });

    return world;
  }

  var raycaster = null;
  var raycasterTarget = null;

  function updateWorld(world, now, dt, scrollProgress) {
    var g = world.group;

    g.rotation.y += 0.0016 * (dt * 60);
    core.rotation.x += 0.0021 * (dt * 60);
    inner.rotation.y -= 0.004 * (dt * 60);
    ring.rotation.z += 0.0012 * (dt * 60);

    /* Pointer parallax, frame-rate normalized */
    var a = framerateNormalizeLerpAlpha(0.06, dt);
    world.camera.position.x += (world.mouse.x * 0.9 - world.camera.position.x) * a;
    world.camera.position.y += (-world.mouse.y * 0.6 - world.camera.position.y) * a;

    /* Scroll pushes the camera through the field (Work/scrollProgress) */
    world.scrollProgress += (scrollProgress - world.scrollProgress) *
      framerateNormalizeLerpAlpha(0.08, dt);
    world.camera.position.z =
      CONFIG.cameraZ - world.scrollProgress * 2.2 + Math.sin(now * 0.0004) * 0.25;
    g.rotation.x = world.scrollProgress * 0.6;

    world.camera.lookAt(0, 0, 0);

    /* Hover glow eased toward target */
    var targetOpacity = raycasterHovered ? 0.55 : 0.28;
    world.glow.v += (targetOpacity - world.glow.v) * a;
    wireMat.opacity = world.glow.v;
    cyanField.material.opacity = 0.6 + world.glow.v;

    world.renderer.render(world.scene, world.camera);
  }

  /* ------------------------------------------------------------------
     6. Pointer + raycast hover
  ------------------------------------------------------------------ */
  var raycasterHovered = false;

  function bindPointer(world) {
    var ndc = new THREE.Vector2();
    window.addEventListener('pointermove', function (e) {
      var x = e.clientX / window.innerWidth;
      var y = e.clientY / window.innerHeight;
      if (!world) return;
      world.mouse.x = x * 2 - 1;
      world.mouse.y = y * 2 - 1;
      ndc.set(world.mouse.x, world.mouse.y);
      world.camera.updateMatrixWorld();
      raycaster.setFromCamera(ndc, world.camera);
      raycasterHovered = raycaster.intersectObject(raycasterTarget).length > 0;
      body.classList.toggle('cursor-hover', raycasterHovered);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     7. Custom cursor
  ------------------------------------------------------------------ */
  function initCursor() {
    var dot = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    var pos = { dx: -100, dy: -100, rx: -100, ry: -100 };
    var last = performance.now();

    window.addEventListener('pointermove', function (e) {
      pos.dx = e.clientX;
      pos.dy = e.clientY;
      body.classList.add('cursor-active');
    }, { passive: true });

    window.addEventListener('pointerdown', function () { body.classList.add('cursor-down'); });
    window.addEventListener('pointerup', function () { body.classList.remove('cursor-down'); });
    document.documentElement.addEventListener('mouseleave', function () {
      body.classList.remove('cursor-active');
    });

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('pointerenter', function () { body.classList.add('cursor-hover'); });
      el.addEventListener('pointerleave', function () {
        if (!raycasterHovered) body.classList.remove('cursor-hover');
      });
    });

    (function follow(now) {
      var dt = clamp((now - last) / 1000, 0.001, 0.1);
      last = now;
      var fast = framerateNormalizeLerpAlpha(0.4, dt);
      var slow = framerateNormalizeLerpAlpha(0.16, dt);
      pos.rx += (pos.dx - pos.rx) * slow;
      pos.ry += (pos.dy - pos.ry) * slow;
      dot.style.transform = 'translate3d(' + pos.dx + 'px,' + pos.dy + 'px,0)';
      ring.style.transform = 'translate3d(' + pos.rx + 'px,' + pos.ry + 'px,0)';
      requestAnimationFrame(follow);
    })(last);
  }

  /* ------------------------------------------------------------------
     8. Inertial scroll + keyboard deltas (Scroll class vocabulary)
  ------------------------------------------------------------------ */
  var smoothScroll = { y: 0 };
  var scrollProxy = { y: 0 };

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function scrollToY(targetY) {
    scrollProxy.y = window.pageYOffset;
    tweener.tween(scrollProxy, { y: clamp(targetY, 0, maxScroll()) },
      CONFIG.keyTweenMs, 'easeOutCubic', function () {
        window.scrollTo(0, scrollProxy.y);
      });
  }

  function initKeyboardScroll() {
    var KEY_DELTAS = {
      ArrowDown: CONFIG.keyboardDelta,
      ArrowUp: -CONFIG.keyboardDelta,
      PageDown: CONFIG.pageDelta,
      PageUp: -CONFIG.pageDelta,
      ' ': CONFIG.spaceDelta
    };
    window.addEventListener('keydown', function (e) {
      if (overlayOpen) return;
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Home') { e.preventDefault(); scrollToY(0); return; }
      if (e.key === 'End') { e.preventDefault(); scrollToY(maxScroll()); return; }
      var delta = KEY_DELTAS[e.key];
      if (delta === undefined) return;
      e.preventDefault();
      scrollToY(window.pageYOffset + delta);
    });
  }

  function initAnchorNav(navEl) {
    navEl.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href');
        if (id.length < 2) return;
        var el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        scrollToY(el.getBoundingClientRect().top + window.pageYOffset);
      });
    });
  }

  /* ------------------------------------------------------------------
     9. Reveal-on-view + award counters
  ------------------------------------------------------------------ */
  function initReveals() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-inview'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');

        var counter = entry.target.querySelector('[data-count]');
        if (counter && !counter.dataset.done) {
          counter.dataset.done = '1';
          var state = { v: 0 };
          var end = parseInt(counter.getAttribute('data-count'), 10) || 0;
          var pad = counter.textContent.length;
          tweener.tween(state, { v: end }, 1200, 'easeOutExpo', function () {
            counter.textContent = String(Math.round(state.v)).padStart(pad, '0');
          });
        }
        io.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     10. Nav condensation
  ------------------------------------------------------------------ */
  function initNavState() {
    var nav = document.getElementById('site-nav');
    if (!nav) return;
    var condensed = false;
    (function check() {
      var should = window.pageYOffset > 40;
      if (should !== condensed) {
        condensed = should;
        nav.classList.toggle('is-condensed', condensed);
      }
      requestAnimationFrame(check);
    })();
  }

  /* ------------------------------------------------------------------
     11. Ticker — duplicate sequences for a seamless -100% loop
  ------------------------------------------------------------------ */
  function initTickers() {
    document.querySelectorAll('.ticker').forEach(function (ticker) {
      var seq = ticker.querySelector('.ticker-seq');
      if (!seq) return;
      var needed = Math.max(2, Math.ceil((window.innerWidth * 2) /
        Math.max(seq.offsetWidth, 320)));
      while (ticker.children.length < needed) {
        var clone = seq.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        ticker.appendChild(clone);
      }
    });
  }

  /* ------------------------------------------------------------------
     12. Contact overlay
  ------------------------------------------------------------------ */
  var overlayOpen = false;
  var lastFocused = null;

  function setOverlay(open) {
    var overlay = document.getElementById('contact-overlay');
    if (!overlay) return;
    overlayOpen = open;
    if (open) {
      lastFocused = document.activeElement;
      overlay.hidden = false;
      requestAnimationFrame(function () { overlay.classList.add('is-open'); });
      var first = overlay.querySelector('input, textarea');
      if (first) first.focus();
      document.getElementById('nav-contact').setAttribute('aria-expanded', 'true');
    } else {
      overlay.classList.remove('is-open');
      setTimeout(function () { overlay.hidden = true; }, 320);
      if (lastFocused) lastFocused.focus();
    }
  }

  function initOverlay() {
    var overlay = document.getElementById('contact-overlay');
    if (!overlay) return;
    var closeBtn = document.getElementById('contact-close');
    var backdrop = document.getElementById('contact-backdrop');
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');

    document.querySelectorAll('.js-open-contact, #nav-contact').forEach(function (btn) {
      btn.addEventListener('click', function () { setOverlay(true); });
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOverlay(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setOverlay(false); });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlayOpen) setOverlay(false);
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invalid = form.querySelector(':invalid');
        if (invalid) {
          status.textContent = 'All fields are required.';
          status.classList.add('is-error');
          invalid.focus();
          return;
        }
        status.classList.remove('is-error');
        status.textContent = 'Transmission received. We will respond within two business days.';
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------
     13. Boot sequence
  ------------------------------------------------------------------ */
  function boot() {
    World = initWorld();
    if (World) {
      raycaster = new THREE.Raycaster();
      bindPointer(World);
    }

    var nav = document.getElementById('site-nav');
    if (nav) initAnchorNav(nav);
    initCursor();
    initKeyboardScroll();
    initReveals();
    initNavState();
    initTickers();
    initOverlay();
    runLoader();

    var last = performance.now();
    (function frame(now) {
      var dt = clamp((now - last) / 1000, 0.001, 0.1);
      last = now;
      tweener.update(now);
      smoothScroll.y += (window.pageYOffset - smoothScroll.y) *
        framerateNormalizeLerpAlpha(prefersReducedMotion ? 1 : 0.14, dt);
      var progress = clamp(smoothScroll.y / Math.max(maxScroll(), 1), 0, 1);
      if (World) updateWorld(World, now, dt, progress);
      requestAnimationFrame(frame);
    })(last);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
