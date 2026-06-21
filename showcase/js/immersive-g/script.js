/* ==========================================================================
   Immersive Garden — showcase recreation
   Three.js background field · GSAP intro timeline · Lenis smooth scroll ·
   custom trailing cursor · velocity dot-field · ambient sound toggle.
   Every third-party hook is guarded so a blocked CDN degrades gracefully.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     0. Helpers & environment flags
     ------------------------------------------------------------------ */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var root = document.documentElement;
  var body = document.body;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isFinePointer = window.matchMedia('(pointer: fine)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  var hasThree = typeof window.THREE !== 'undefined';

  if (!isFinePointer) root.classList.add('is-touch');
  if (hasST && !prefersReducedMotion) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ------------------------------------------------------------------
     1. Smooth scroll (Lenis) — desktop only, skipped for reduced motion
     ------------------------------------------------------------------ */
  var lenis = null;
  var lenisDrivenByGsap = false;

  if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion && isFinePointer) {
    try {
      lenis = new window.Lenis({ lerp: 0.05, wheelMultiplier: 1 });
      if (hasGsap) {
        lenisDrivenByGsap = true;
        lenis.on('scroll', function () { if (hasST) window.ScrollTrigger.update(); });
        window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
        window.gsap.ticker.lagSmoothing(0);
      }
    } catch (err) {
      lenis = null;
    }
  }

  function scrollToTarget(el) {
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var id = link.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(target);
  });

  /* ------------------------------------------------------------------
     2. Split helpers — hero letters & loader words
     ------------------------------------------------------------------ */
  function splitChars(el) {
    var lines = $$('.hero__line', el);
    var chars = [];
    lines.forEach(function (line) {
      var text = line.textContent;
      line.textContent = '';
      Array.prototype.forEach.call(text, function (ch) {
        if (ch === ' ') {
          line.appendChild(document.createTextNode(' '));
          return;
        }
        var span = document.createElement('span');
        span.className = 'char';
        span.textContent = ch;
        line.appendChild(span);
        chars.push(span);
      });
    });
    return chars;
  }

  function splitWords(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (word, i) {
      var span = document.createElement('span');
      span.className = 'bw';
      span.textContent = word;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return $$('.bw', el);
  }

  /* ------------------------------------------------------------------
     3. Intro loader timeline
     ------------------------------------------------------------------ */
  var heroTitle = $('#hero-title');
  var heroChars = heroTitle ? splitChars(heroTitle) : [];
  var loaderEl = $('#intro-loader');
  var loaderDone = false;

  function revealAfterLoader() {
    if (loaderDone) return;
    loaderDone = true;
    body.classList.remove('lock-scroll');
    if (loaderEl) loaderEl.classList.add('hidden');
    var header = $('#header');
    if (header) header.classList.add('is-ready');
    var bttn = $('#projects-bttn');
    if (bttn) bttn.classList.add('is-ready');

    if (hasGsap && !prefersReducedMotion) {
      window.gsap.fromTo(heroChars,
        { yPercent: 110, y: 0 },
        {
          yPercent: 0,
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.02,
          ease: 'power4.out',
          delay: 0.1
        });
    } else if (heroTitle) {
      heroTitle.closest('.hero').classList.add('is-in');
    }
    if (hasST) window.ScrollTrigger.refresh();
  }

  function runLoader() {
    var baseline = $('#loader-baseline');
    var words = baseline ? splitWords(baseline) : [];
    var counter = { v: 0 };
    var progressLabel = $('#loader-progress');

    if (!hasGsap || prefersReducedMotion) {
      if (progressLabel) progressLabel.textContent = '100';
      if (baseline) $$('.bw', baseline).forEach(function (w) { w.style.opacity = 1; });
      var sd = $('#loader-scrolldown');
      if (sd) sd.style.opacity = 1;
      revealAfterLoader();
      return;
    }

    words.forEach(function (w) { window.gsap.set(w, { opacity: 0, y: 14 }); });

    window.gsap.timeline()
      .to(counter, {
        v: 100,
        duration: 1.9,
        ease: 'power2.inOut',
        onUpdate: function () {
          if (progressLabel) progressLabel.textContent = String(Math.round(counter.v)).padStart(2, '0');
        }
      })
      .to('#loader-bar', { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
      .to(words, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.25)
      .to('#loader-scrolldown', { opacity: 1, duration: 0.5, ease: 'power1.out' }, '-=0.4')
      .to('.introLoader__wrapper', {
        opacity: 0,
        y: -18,
        duration: 0.7,
        ease: 'sine.inOut',
        delay: 0.35,
        onComplete: revealAfterLoader
      });
  }

  /* ------------------------------------------------------------------
     4. Scroll reveals — IntersectionObserver (mirrors the live site)
     ------------------------------------------------------------------ */
  function initReveals() {
    var targets = $$('[data-reveal]');
    var lines = $$('.textBlock__text--2');

    if (!('IntersectionObserver' in window)) {
      targets.concat(lines).forEach(function (el) { el.classList.add('is-visible', 'is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible', 'is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) { io.observe(el); });
    lines.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     5. ScrollTrigger parallax — media frames drift while scrolling
     ------------------------------------------------------------------ */
  function initParallax() {
    if (!hasST || prefersReducedMotion) return;
    $$('.projectBlock').forEach(function (block) {
      $$('.mediaBlock__frame', block).forEach(function (frame, i) {
        window.gsap.fromTo(frame,
          { yPercent: i % 2 === 0 ? -5 : 5 },
          {
            yPercent: i % 2 === 0 ? 5 : -5,
            ease: 'none',
            scrollTrigger: {
              trigger: block,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          });
      });
    });
  }

  /* ------------------------------------------------------------------
     6. Custom cursor — snap follower + eased ring + context label
     ------------------------------------------------------------------ */
  var cursorEl = $('#cursor') || $('.cursor');
  var cursorFollow = $('#cursor-follow');
  var cursorEase = $('#cursor-ease');
  var cursorText = $('#cursor-text');
  var mouse = { x: -100, y: -100 };
  var easePos = { x: mouse.x, y: mouse.y };
  var followPos = { x: mouse.x, y: mouse.y };

  function initCursor() {
    if (!cursorFollow || !isFinePointer) return;
    if (cursorEl) cursorEl.style.opacity = '0';

    window.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (cursorEl) cursorEl.style.opacity = '';
    }, { passive: true });

    $$('[data-cursor]').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        if (!cursorEl) return;
        cursorEl.classList.add('is-hover');
        if (cursorText) {
          cursorText.textContent = el.getAttribute('data-cursor') || '';
          cursorEl.classList.toggle('has-label', !!el.getAttribute('data-cursor'));
        }
      });
      el.addEventListener('mouseleave', function () {
        if (!cursorEl) return;
        cursorEl.classList.remove('is-hover', 'has-label');
      });
    });
  }

  function updateCursor() {
    if (!cursorFollow || !isFinePointer) return;
    followPos.x = mouse.x;
    followPos.y = mouse.y;
    easePos.x = lerp(easePos.x, mouse.x, 0.16);
    easePos.y = lerp(easePos.y, mouse.y, 0.16);
    cursorFollow.style.transform = 'translate3d(' + followPos.x + 'px,' + followPos.y + 'px,0)';
    cursorEase.style.transform = 'translate3d(' + easePos.x + 'px,' + easePos.y + 'px,0)';
    if (cursorText) {
      cursorText.style.transform = 'translate3d(' + (easePos.x + 35) + 'px,' + (easePos.y + 15) + 'px,0)';
    }
  }

  /* ------------------------------------------------------------------
     7. Scroll cursor — 120-dot velocity field on the right edge
     ------------------------------------------------------------------ */
  var scrollCursorEl = $('.scrollCursor');
  var dotsDefaultWrap = $('#dots-default');
  var dotsFastWrap = $('#dots-fast');
  var fastDots = [];
  var FAST_COUNT = 120;
  var scrollVelSmoothed = 0;
  var lastScrollY = window.scrollY || 0;
  var fastActive = false;

  function buildDotField() {
    if (!dotsDefaultWrap || !dotsFastWrap) return;
    for (var d = 0; d < 3; d++) {
      var dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.top = 'calc(50% + ' + ((d - 1) * 16) + 'px)';
      dotsDefaultWrap.appendChild(dot);
    }
    for (var f = 0; f < FAST_COUNT; f++) {
      var fd = document.createElement('span');
      fd.className = 'dot';
      fd.dataset.base = String((f / FAST_COUNT) * 100);
      dotsFastWrap.appendChild(fd);
      fastDots.push(fd);
    }
  }

  function updateScrollCursor(winH, scrollPct) {
    if (!scrollCursorEl || !dotsDefaultWrap) return;

    var defaultGroup = dotsDefaultWrap.firstElementChild ? dotsDefaultWrap : null;
    if (defaultGroup) {
      defaultGroup.style.transform = 'translate3d(0,' + (scrollPct * (winH - 40) - winH / 2 + 20) + 'px,0)';
    }

    for (var i = 0; i < fastDots.length; i++) {
      var base = parseFloat(fastDots[i].dataset.base) / 100 * winH;
      var y = (((base - scrollPct * 1400) % winH) + winH) % winH;
      fastDots[i].style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    }
  }

  function updateFastMode(deltaY) {
    if (!scrollCursorEl) return;
    scrollVelSmoothed = scrollVelSmoothed * 0.9 + Math.abs(deltaY) * 0.1;
    if (!fastActive && scrollVelSmoothed > 30) fastActive = true;
    if (fastActive && scrollVelSmoothed < 8) fastActive = false;
    scrollCursorEl.classList.toggle('is-fast', fastActive);
  }

  /* ------------------------------------------------------------------
     8. Ambient sound toggle — animated circles on a 2D canvas
     ------------------------------------------------------------------ */
  var soundBtn = $('#sound-toggle');
  var soundCanvas = $('#sound-canvas');
  var soundCtx = soundCanvas ? soundCanvas.getContext('2d') : null;
  var soundMuted = true;

  function initSoundToggle() {
    if (!soundBtn) return;
    soundBtn.classList.add('sound--muted');
    soundBtn.addEventListener('click', function () {
      soundMuted = !soundMuted;
      soundBtn.classList.toggle('sound--muted', soundMuted);
      soundBtn.setAttribute('aria-pressed', String(!soundMuted));
      var labels = $$('.sound__label', soundBtn);
      labels.forEach(function (label) {
        var isOn = label.classList.contains('sound__label--on');
        label.classList.toggle('is-active', isOn === !soundMuted);
      });
    });
  }

  function drawSoundCircles(now) {
    if (!soundCtx) return;
    var w = soundCanvas.width;
    var h = soundCanvas.height;
    soundCtx.clearRect(0, 0, w, h);
    if (soundMuted) return;

    var dark = body.classList.contains('dark-zone');
    var rgb = dark ? '232,232,232' : '3,3,3';
    var cx = w / 2;
    var cy = h / 2;

    for (var i = 0; i < 3; i++) {
      var phase = ((now * 0.00045) + i / 3) % 1;
      var radius = 10 + phase * (w / 2 - 8);
      soundCtx.beginPath();
      soundCtx.arc(cx, cy, radius, 0, Math.PI * 2);
      soundCtx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - phase) * 0.55).toFixed(3) + ')';
      soundCtx.lineWidth = 1.2;
      soundCtx.stroke();
    }
  }

  /* ------------------------------------------------------------------
     9. Three.js background — monochrome particle field + ink wireframe
     ------------------------------------------------------------------ */
  var webgl = null;

  function initWebgl() {
    if (!hasThree) return null;
    var canvas = $('#webgl');
    if (!canvas) return null;

    var probe = null;
    try {
      probe = canvas.getContext('webgl2') || canvas.getContext('webgl');
    } catch (err) {
      probe = null;
    }
    if (!probe) return null;

    var renderer;
    try {
      renderer = new window.THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (err) {
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var scene = new window.THREE.Scene();
    var camera = new window.THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    var COUNT = 900;
    var positions = new Float32Array(COUNT * 3);
    for (var i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 17;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }
    var pGeo = new window.THREE.BufferGeometry();
    pGeo.setAttribute('position', new window.THREE.BufferAttribute(positions, 3));
    var pMat = new window.THREE.PointsMaterial({
      color: 0x030303,
      size: 0.055,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    var points = new window.THREE.Points(pGeo, pMat);
    scene.add(points);

    var knotMat = new window.THREE.MeshBasicMaterial({
      color: 0x030303,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
      depthWrite: false
    });
    var knot = new window.THREE.Mesh(new window.THREE.TorusKnotGeometry(2.7, 0.78, 170, 22), knotMat);
    knot.position.set(2.1, 0.2, -1);
    scene.add(knot);

    var pointerNorm = { x: 0, y: 0 };
    window.addEventListener('mousemove', function (e) {
      pointerNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNorm.y = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    function setSize() {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    }
    setSize();

    return {
      resize: setSize,
      update: function (now, scrollPct, dark) {
        var drift = prefersReducedMotion ? 0 : scrollPct * 6.5;
        camera.position.y = lerp(camera.position.y, -drift - pointerNorm.y * 0.5, 0.05);
        camera.position.x = lerp(camera.position.x, pointerNorm.x * 0.8, 0.05);
        camera.lookAt(0, -drift, 0);

        points.rotation.y = now * 0.00002;
        points.material.opacity = dark ? 0.1 : 0.38;

        knot.rotation.x = now * 0.00012;
        knot.rotation.y = now * 0.00009;
        knot.position.y = 0.2 - drift * 0.85;
        knot.material.opacity = dark ? 0.03 : 0.06;

        renderer.render(scene, camera);
      }
    };
  }

  /* ------------------------------------------------------------------
     10. Header menu (burger) & newsletter form
     ------------------------------------------------------------------ */
  function closeMenu() {
    if (!body.classList.contains('menu-open')) return;
    body.classList.remove('menu-open', 'lock-scroll');
    var toggle = $('#menu-toggle');
    var overlay = $('#menu-overlay');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start();
  }

  function initMenu() {
    var toggle = $('#menu-toggle');
    var overlay = $('#menu-overlay');
    if (!toggle || !overlay) return;
    toggle.addEventListener('click', function () {
      var opening = !body.classList.contains('menu-open');
      if (opening) {
        body.classList.add('menu-open', 'lock-scroll');
        toggle.setAttribute('aria-expanded', 'true');
        overlay.setAttribute('aria-hidden', 'false');
        if (lenis) lenis.stop();
      } else {
        closeMenu();
      }
    });
  }

  function initNewsletter() {
    var openBtn = $('#newsletter-open');
    var form = $('#newsletter-form');
    var input = $('#newsletter-email');
    var done = $('#newsletter-done');
    if (!openBtn || !form) return;

    openBtn.addEventListener('click', function () {
      var willOpen = form.hidden;
      form.hidden = !willOpen;
      openBtn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && input) input.focus();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input && !input.checkValidity()) {
        input.reportValidity();
        return;
      }
      form.hidden = true;
      openBtn.hidden = true;
      if (done) done.hidden = false;
    });
  }

  /* ------------------------------------------------------------------
     11. Dark-zone & footer observers
     ------------------------------------------------------------------ */
  function initObservers() {
    var footer = $('#footer');
    if (footer && 'IntersectionObserver' in window) {
      var darkIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          body.classList.toggle('dark-zone', entry.isIntersecting);
        });
      }, { rootMargin: '-12% 0px -12% 0px' });
      darkIo.observe(footer);

      var bttn = $('#projects-bttn');
      var ctaIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (bttn) bttn.classList.toggle('is-hidden', entry.isIntersecting);
        });
      }, { threshold: 0.05 });
      ctaIo.observe(footer);
    }
  }

  /* ------------------------------------------------------------------
     12. Main loop & resize
     ------------------------------------------------------------------ */
  var docHeight = 1;

  function measure() {
    docHeight = Math.max(1, (root.scrollHeight || body.scrollHeight) - window.innerHeight);
  }

  function mainLoop(now) {
    var winH = window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;
    var deltaY = y - lastScrollY;
    lastScrollY = y;
    var scrollPct = clamp(y / Math.max(1, docHeight), 0, 1);
    var dark = body.classList.contains('dark-zone');

    updateCursor();
    updateFastMode(deltaY);
    updateScrollCursor(winH, scrollPct);
    drawSoundCircles(now);

    if (webgl) webgl.update(now, scrollPct, dark);
    if (lenis && !lenisDrivenByGsap) lenis.raf(now);

    requestAnimationFrame(mainLoop);
  }

  function init() {
    buildDotField();
    initCursor();
    initReveals();
    initMenu();
    initNewsletter();
    initObservers();
    initSoundToggle();
    webgl = initWebgl();
    initParallax();
    measure();
    runLoader();

    window.addEventListener('resize', function () {
      measure();
      if (webgl) webgl.resize();
    }, { passive: true });

    window.addEventListener('load', function () {
      measure();
      if (hasST) window.ScrollTrigger.refresh();
    });

    requestAnimationFrame(mainLoop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
