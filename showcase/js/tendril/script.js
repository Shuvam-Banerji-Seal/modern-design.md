/* ==========================================================================
   Studio Reel — sample recreation of tendril.studio behaviour.
   Mirrors the custom controller architecture described in design.md:
   a SmoothScroll-style eased engine drives splash parallax, footer reveal,
   and reveal-on-scroll triggers; plus clocks, hello rotator, menu, forms,
   and a generative canvas stand-in for the splash reel video.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var html = doc.documentElement;

  /* --------------------------------------------------------------------
     Environment flags (lighthouse bot / touch / reduced motion)
     -------------------------------------------------------------------- */
  var UA = navigator.userAgent.toLowerCase();
  var IS_LIGHTHOUSE = UA.indexOf('lighthouse') > 0;
  var IS_TOUCH = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  var REDUCED = false;
  if (window.matchMedia) {
    REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  var SMOOTH_ALLOWED = !IS_TOUCH && !IS_LIGHTHOUSE && !REDUCED;

  if (IS_LIGHTHOUSE && body.classList) {
    body.classList.add('lh');
  }

  function setViewportVar() {
    html.style.setProperty('--vh100', window.innerHeight + 'px');
    html.style.setProperty('--vw100', window.innerWidth + 'px');
  }

  /* --------------------------------------------------------------------
     Shared math helpers (progress mirrors Website._functions.progress)
     -------------------------------------------------------------------- */
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function lerp(from, to, amount) {
    return from + (to - from) * amount;
  }

  function progress(options) {
    var position = options.position;
    var top = options.top;
    var bottom = options.bottom;
    var scale = typeof options.scale === 'number' ? options.scale : 100;
    var value = ((position - top) * scale) / (bottom - top);
    if (options.max !== undefined && options.max !== null) {
      value = Math.max(value, options.max);
    }
    if (options.min !== undefined && options.min !== null) {
      value = Math.min(value, options.min);
    }
    return value;
  }

  function getTop(element) {
    var total = 0;
    var node = element;
    while (node) {
      total += node.offsetTop;
      node = node.offsetParent;
    }
    return total;
  }

  /* --------------------------------------------------------------------
     SmoothScroll — eased read of native scroll feeding per-frame renders.
     The real site hijacks scrolling entirely; here we keep native input
     (robust everywhere) but apply the same easing curve to every visual.
     -------------------------------------------------------------------- */
  function SmoothScroll(options) {
    this.container = options.container || null;
    this.target = window.pageYOffset || html.scrollTop || 0;
    this.position = this.target;
    this.baseline = this.target;
    this.direction = 'down';
    this.smoothScroll = SMOOTH_ALLOWED ? 0.09 : 1;
    this.renders = [];
    this.layouts = [];
    this.running = false;
    this._ticking = false;
  }

  SmoothScroll.prototype.register_handlers = function () {
    var self = this;
    window.addEventListener('scroll', function () {
      self.target = window.pageYOffset || html.scrollTop || 0;
      self.direction = self.target >= self.position ? 'down' : 'up';
      self.start();
    }, { passive: true });

    window.addEventListener('resize', function () {
      setViewportVar();
      self.layout_all();
      self.start();
    }, { passive: true });
  };

  SmoothScroll.prototype.register_render = function (fn) {
    if (typeof fn === 'function') {
      this.renders.push(fn);
    }
  };

  SmoothScroll.prototype.register_layout = function (fn) {
    if (typeof fn === 'function') {
      this.layouts.push(fn);
    }
  };

  SmoothScroll.prototype.layout_all = function () {
    for (var i = 0; i < this.layouts.length; i++) {
      this.layouts[i]();
    }
  };

  SmoothScroll.prototype.start = function () {
    if (!this.running) {
      this.running = true;
      window.requestAnimationFrame(this.tick.bind(this));
    } else {
      this._ticking = true;
    }
  };

  SmoothScroll.prototype.tick = function () {
    this.position = lerp(this.position, this.target, this.smoothScroll);
    if (Math.abs(this.target - this.position) < 0.05) {
      this.position = this.target;
    }
    this.baseline = this.position;
    for (var i = 0; i < this.renders.length; i++) {
      this.renders[i](this.baseline, this.target, window.innerHeight);
    }
    if (this.position !== this.target || this._ticking) {
      this._ticking = false;
      window.requestAnimationFrame(this.tick.bind(this));
    } else {
      this.running = false;
    }
  };

  /* --------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------- */
  var smoothscroll = doc.getElementById('smoothscroll');
  var scroller = new SmoothScroll({ container: smoothscroll });
  var headerEl = doc.getElementById('site-header');
  var heroEl = doc.getElementById('homepage-hero');
  var footerEl = doc.querySelector('footer');
  var splashEl = doc.getElementById('homepage-splash');
  var menuOpen = false;
  var headerLockedUntil = 0;

  function lockHeader(durationMs) {
    headerLockedUntil = Date.now() + (durationMs || 2000);
  }

  /* ---------------- Header controller ---------------- */
  var lastScrollY = 0;
  var hideThreshold = 320;

  function measureHero() {
    if (heroEl) {
      hideThreshold = Math.max(240, getTop(heroEl) * 0.6);
    }
  }

  function renderHeader(y) {
    if (!headerEl) {
      return;
    }
    if (y > 40) {
      body.classList.add('scrolled');
    } else {
      body.classList.remove('scrolled');
    }
    var now = Date.now();
    if (menuOpen || y <= 10 || now < headerLockedUntil) {
      headerEl.classList.remove('hidden');
      lastScrollY = y;
      return;
    }
    if (window.innerWidth >= 1023) {
      if (y > lastScrollY + 4 && y > hideThreshold) {
        headerEl.classList.add('hidden');
      } else if (y < lastScrollY - 4 || y <= hideThreshold) {
        headerEl.classList.remove('hidden');
      }
    } else {
      headerEl.classList.remove('hidden');
    }
    lastScrollY = y;
  }
  scroller.register_render(renderHeader);

  /* ---------------- Splash controller (parallax backdrop) ------------- */
  var splashFaded = false;

  function layoutSplash() {
    splashFaded = false;
    if (splashEl) {
      splashEl.style.visibility = 'visible';
    }
  }

  function renderSplash(baseline, target, vh) {
    if (!splashEl) {
      return;
    }
    if (!SMOOTH_ALLOWED) {
      return;
    }
    var travel = clamp(baseline / vh, 0, 1.4);
    var ty = -(baseline * 0.35);
    var scale = 1 + travel * 0.08;
    var opacity = progress({
      position: baseline,
      top: vh * 0.55,
      bottom: vh * 1.45,
      max: 0,
      min: 1
    });
    opacity = 1 - opacity;
    if (opacity <= 0.01) {
      opacity = 0;
      splashFaded = true;
      splashEl.style.visibility = 'hidden';
    } else {
      splashFaded = false;
      splashEl.style.visibility = 'visible';
    }
    splashEl.style.transform = 'translate3d(0,' + ty.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
    splashEl.style.opacity = opacity.toFixed(3);
  }
  scroller.register_layout(layoutSplash);
  scroller.register_render(renderSplash);

  /* ---------------- Footer controller (slide up + fade in) ------------ */
  var footerMetrics = { top: 0 };
  var footerInner = null;

  function layoutFooter() {
    if (footerEl) {
      footerInner = footerEl.querySelector('.footer-inner') || footerEl;
      footerMetrics.top = getTop(footerEl);
    }
  }

  function renderFooter(baseline, target, vh) {
    if (!footerEl || !footerMetrics.top || !footerInner) {
      return;
    }
    if (!SMOOTH_ALLOWED) {
      footerInner.style.transform = '';
      footerInner.style.opacity = '';
      return;
    }
    var start = footerMetrics.top - vh * 0.92;
    var end = start + vh * 0.55;
    var p = clamp((baseline - start) / (end - start), 0, 1);
    if (p >= 1) {
      footerInner.style.transform = '';
      footerInner.style.opacity = '';
      return;
    }
    var offset = (1 - p) * 90;
    footerInner.style.transform = 'translate3d(0,' + offset.toFixed(2) + 'px,0)';
    footerInner.style.opacity = p.toFixed(3);
  }
  scroller.register_layout(layoutFooter);
  scroller.register_render(renderFooter);

  /* ---------------- Reveal controller ---------------------------------
     Mirrors the original: [scroll=reveal] elements get .reveal when the
     eased baseline crosses their cached top minus a 70px margin.
     (IntersectionObserver cannot be used here because the resting
     clip-path inset(0 0 100% 0) leaves zero visible area, so ratios
     never clear a threshold.) */
  var revealQueue = [];

  function collectReveals() {
    revealQueue = [];
    [].slice.call(doc.querySelectorAll('[data-reveal], .fade-in:not(.reveal)')).forEach(function (el) {
      if (el.classList.contains('reveal')) {
        return;
      }
      revealQueue.push({ el: el, top: getTop(el) });
    });
  }

  function revealElement(el) {
    el.classList.add('reveal');
    if (el.getAttribute('data-reveal') === 'fade') {
      el.classList.add('rise');
      window.setTimeout(function () {
        el.classList.remove('rise');
      }, 1400);
    }
  }

  function layoutReveals() {
    revealQueue.forEach(function (item) {
      item.top = getTop(item.el);
    });
  }

  function renderReveals(baseline, target, vh) {
    if (!revealQueue.length) {
      return;
    }
    var line = baseline + vh - 70;
    revealQueue = revealQueue.filter(function (item) {
      if (line >= item.top || baseline + vh >= doc.body.scrollHeight - 4) {
        revealElement(item.el);
        return false;
      }
      return true;
    });
  }

  function initReveals() {
    if (IS_LIGHTHOUSE || REDUCED || !window.requestAnimationFrame) {
      [].slice.call(doc.querySelectorAll('[data-reveal], .fade-in')).forEach(revealElement);
      return;
    }
    collectReveals();
    scroller.register_layout(layoutReveals);
    scroller.register_render(renderReveals);
  }

  /* ---------------- Marquee controller --------------------------------- */
  function initMarquee() {
    var section = doc.getElementById('studio-team');
    if (!section || !('IntersectionObserver' in window)) {
      [].slice.call(doc.querySelectorAll('.marquee-row')).forEach(function (row) {
        row.classList.add('prepared');
      });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          [].slice.call(section.querySelectorAll('.marquee-row')).forEach(function (row) {
            row.classList.add('prepared');
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });
    observer.observe(section);
  }

  /* ---------------- Hello rotator -------------------------------------- */
  function initHelloRotator() {
    var hello = doc.getElementById('footer-hello');
    if (!hello) {
      return;
    }
    var spans = [].slice.call(hello.querySelectorAll('span'));
    if (spans.length < 2 || REDUCED) {
      return;
    }
    var index = 0;
    window.setInterval(function () {
      if (doc.hidden) {
        return;
      }
      var previous = spans[index];
      index = (index + 1) % spans.length;
      var current = spans[index];
      previous.classList.remove('active');
      previous.classList.add('was-active');
      current.classList.remove('was-active', 'next');
      current.classList.add('next');
      window.setTimeout(function () {
        current.classList.remove('next');
        current.classList.add('active');
      }, 30);
      window.setTimeout(function () {
        previous.classList.remove('was-active');
      }, 900);
    }, 3000);
  }

  /* ---------------- Live timezone clocks -------------------------------- */
  function initClocks() {
    var items = doc.querySelectorAll('#footer-locations li');
    if (!items || !items.length) {
      return;
    }
    function update() {
      [].slice.call(items).forEach(function (li) {
        var clockFace = li.querySelector('.clock');
        var textEl = li.querySelector('.time-text');
        if (!textEl) {
          return;
        }
        var tz = textEl.getAttribute('data-tz');
        var now = new Date();
        var hours24 = now.getHours();
        var minutes = now.getMinutes();
        var seconds = now.getSeconds();
        if (tz) {
          try {
            var fmt = new Intl.DateTimeFormat('en-GB', {
              timeZone: tz,
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            });
            var parts = fmt.formatToParts(now);
            var hh = '00';
            var mm = '00';
            var ss = '00';
            parts.forEach(function (part) {
              if (part.type === 'hour') {
                hh = part.value;
              } else if (part.type === 'minute') {
                mm = part.value;
              } else if (part.type === 'second') {
                ss = part.value;
              }
            });
            hours24 = parseInt(hh, 10) % 24;
            minutes = parseInt(mm, 10);
            seconds = parseInt(ss, 10);
            textEl.textContent = hh + ':' + mm;
          } catch (err) {
            textEl.textContent =
              ('0' + hours24).slice(-2) + ':' + ('0' + minutes).slice(-2);
          }
        } else {
          textEl.textContent =
            ('0' + hours24).slice(-2) + ':' + ('0' + minutes).slice(-2);
        }
        if (clockFace) {
          var hourValue = (hours24 % 12) + minutes / 60;
          var minuteValue = minutes + seconds / 60;
          clockFace.style.setProperty('--hours', hourValue.toFixed(2));
          clockFace.style.setProperty('--minutes', minuteValue.toFixed(2));
        }
      });
    }
    update();
    window.setInterval(update, 1000);
  }

  /* ---------------- Newsletter form ------------------------------------- */
  function initNewsletterForm() {
    var form = doc.getElementById('newsletter-form');
    if (!form) {
      return;
    }
    var fieldset = form.querySelector('fieldset');
    var errorSlot = form.querySelector('.error');
    var input = form.querySelector('.form-input');

    function showError(message) {
      if (!fieldset || !errorSlot) {
        return;
      }
      fieldset.classList.remove('error');
      void fieldset.offsetWidth;
      fieldset.classList.add('error');
      errorSlot.textContent = message;
    }

    function clearError() {
      if (fieldset) {
        fieldset.classList.remove('error');
      }
      if (errorSlot) {
        errorSlot.textContent = '';
      }
    }

    if (input) {
      input.addEventListener('input', clearError);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = input ? input.value.trim() : '';
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      if (!valid) {
        showError(value ? 'That address does not look right.' :
          'Please enter an email address.');
        if (input) {
          input.focus();
        }
        return;
      }
      clearError();
      form.classList.add('complete');
      [].slice.call(form.querySelectorAll('input, button')).forEach(function (field) {
        field.setAttribute('disabled', 'disabled');
      });
    });
  }

  /* ---------------- Mobile menu ------------------------------------------ */
  function initMenu() {
    var button = doc.querySelector('#site-header button[action="menu"]');
    var container = doc.getElementById('nav-container');
    if (!button || !container) {
      return;
    }
    function setState(open) {
      menuOpen = open;
      body.classList.toggle('menu-open', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && headerEl) {
        headerEl.classList.remove('hidden');
      }
    }
    button.addEventListener('click', function () {
      setState(!menuOpen);
    });
    [].slice.call(container.querySelectorAll('a')).forEach(function (link) {
      link.addEventListener('click', function () {
        setState(false);
        lockHeader(2000);
      });
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuOpen) {
        setState(false);
      }
    });
  }

  /* ---------------- Anchor navigation ------------------------------------ */
  function initAnchors() {
    [].slice.call(doc.querySelectorAll('a[href^="#"]')).forEach(function (link) {
      link.addEventListener('click', function (event) {
        var id = link.getAttribute('href');
        if (!id || id === '#') {
          event.preventDefault();
          return;
        }
        var target = id === '#top' ? body : doc.querySelector(id);
        if (!target) {
          return;
        }
        lockHeader(2000);
        if (headerEl) {
          headerEl.classList.remove('hidden');
        }
        event.preventDefault();
        var top = id === '#top' ? 0 : getTop(target) - 40;
        window.scrollTo({ top: Math.max(0, top), behavior: SMOOTH_ALLOWED ? 'smooth' : 'auto' });
      });
    });
  }

  /* ---------------- Logo hover (replays the "video" bumper) -------------- */
  function initLogo() {
    var logo = doc.getElementById('logo');
    if (!logo) {
      return;
    }
    var timer = null;
    function play() {
      logo.classList.add('is-playing');
      if (timer) {
        window.clearTimeout(timer);
      }
      timer = window.setTimeout(function () {
        logo.classList.remove('is-playing');
      }, 900);
    }
    logo.addEventListener('mouseenter', play);
    logo.addEventListener('focus', play);
  }

  /* ---------------- Generative splash (canvas showreel stand-in) --------- */
  function initSplashCanvas() {
    var canvas = doc.getElementById('splash-canvas');
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    var width = 0;
    var height = 0;
    var dpr = 1;
    var particles = [];
    var running = false;
    var rafId = null;
    var time = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      paintBackground(1);
      if (IS_LIGHTHOUSE || REDUCED) {
        drawStatic();
      }
    }

    function paintBackground(alpha) {
      var wash = ctx.createLinearGradient(0, 0, width * 0.4, height);
      wash.addColorStop(0, '#ECECEC');
      wash.addColorStop(1, '#E2E2E2');
      ctx.globalAlpha = alpha;
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    }

    function makeParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        angle: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.4,
        tone: 120 + Math.floor(Math.random() * 100),
        alpha: 0.10 + Math.random() * 0.22,
        width: 0.6 + Math.random() * 1.5,
        life: 240 + Math.random() * 480
      };
    }

    function seed() {
      particles = [];
      var count = Math.round(clamp((width * height) / 14000, 60, 150));
      for (var i = 0; i < count; i++) {
        particles.push(makeParticle());
      }
    }

    function stepParticle(p) {
      var flow = Math.sin(p.x * 0.0018 + time * 0.0006) +
                 Math.cos(p.y * 0.0022 - time * 0.0004);
      p.angle += flow * 0.16;
      var nx = p.x + Math.cos(p.angle) * p.speed;
      var ny = p.y + Math.sin(p.angle) * p.speed - 0.22;
      ctx.strokeStyle = 'rgba(' + p.tone + ',' + p.tone + ',' + p.tone + ',' + p.alpha + ')';
      ctx.lineWidth = p.width;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      p.x = nx;
      p.y = ny;
      p.life -= 1;
      if (p.life <= 0 || p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
        var fresh = makeParticle();
        fresh.x = Math.random() * width;
        fresh.y = height + 10;
        p.x = fresh.x;
        p.y = fresh.y;
        p.angle = fresh.angle;
        p.speed = fresh.speed;
        p.tone = fresh.tone;
        p.alpha = fresh.alpha;
        p.width = fresh.width;
        p.life = fresh.life;
      }
    }

    function drawStatic() {
      for (var pass = 0; pass < 260; pass++) {
        time += 16;
        for (var j = 0; j < particles.length; j++) {
          stepParticle(particles[j]);
        }
      }
    }

    function frame() {
      if (!running) {
        return;
      }
      time += 16;
      paintBackground(0.035);
      for (var i = 0; i < particles.length; i++) {
        stepParticle(particles[i]);
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function play() {
      if (running || IS_LIGHTHOUSE || REDUCED || splashFaded) {
        return;
      }
      running = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function pause() {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    scroller.register_render(function () {
      if (splashFaded) {
        pause();
      } else if (!doc.hidden) {
        play();
      }
    });

    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) {
        pause();
      } else {
        play();
      }
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    play();
  }

  /* ---------------- GSAP intro flourish (optional CDN enhance) ----------- */
  function initGsapIntro() {
    if (!window.gsap || REDUCED || IS_LIGHTHOUSE) {
      return;
    }
    var heroTitle = doc.querySelector('#homepage-hero h1');
    if (!heroTitle || !window.gsap) {
      return;
    }
    try {
      window.gsap.set(heroTitle, { css: { transformOrigin: '50% 100%' } });
      window.gsap.from(heroTitle, {
        duration: 1.2,
        delay: 0.25,
        y: 36,
        ease: 'power2.inOut'
      });
      var hint = doc.querySelector('.scroll-hint');
      if (hint) {
        window.gsap.from(hint, { duration: 1, delay: 1.1, opacity: 0, ease: 'power1.out' });
      }
    } catch (err) {
      /* GSAP is decorative only — never block the page */
    }
  }

  /* ---------------- Page transition flavour ------------------------------ */
  function markReady() {
    body.classList.add('init');
    window.setTimeout(function () {
      body.classList.add('ready');
    }, 120);
  }

  /* ---------------- Init sequence (Website._init analogue) ---------------- */
  function init() {
    setViewportVar();

    var yearEl = doc.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    scroller.register_handlers();
    measureHero();

    initReveals();
    initMarquee();
    initHelloRotator();
    initClocks();
    initNewsletterForm();
    initMenu();
    initAnchors();
    initLogo();
    initSplashCanvas();
    initGsapIntro();
    markReady();

    scroller.layout_all();
    scroller.start();

    /* Re-cache offsets once late assets settle (fonts shift the hero). */
    window.addEventListener('load', function () {
      measureHero();
      scroller.layout_all();
      scroller.start();
    }, { passive: true });
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () {
        measureHero();
        scroller.layout_all();
        scroller.start();
      }).catch(function () {});
    }
  }

  if (window.jQuery) {
    window.jQuery(init);
  } else if (doc.readyState !== 'loading') {
    init();
  } else {
    doc.addEventListener('DOMContentLoaded', init);
  }
})();
