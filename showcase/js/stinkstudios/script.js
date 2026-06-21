(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  var timeScale = 0.75;

  root.classList.add('js-ready');
  if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  function qs(sel, scope) { return (scope || doc).querySelector(sel); }
  function qsa(sel, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(sel));
  }

  function dismissLoader() {
    body.classList.remove('is-booting');
    var loader = qs('#loader');
    if (!loader) return;
    window.setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 900);
  }

  if (doc.readyState === 'complete') {
    window.setTimeout(dismissLoader, reducedMotion ? 100 : 700);
  } else {
    window.addEventListener('load', function () {
      window.setTimeout(dismissLoader, reducedMotion ? 100 : 700);
    });
    window.setTimeout(dismissLoader, 3500);
  }

  function initHeaderScroll() {
    var header = qs('#site-header');
    var hero = qs('.hero');
    if (!header) return;

    var lastY = window.scrollY || 0;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || 0;
      var delta = y - lastY;
      var heroEnd = hero ? hero.offsetHeight * 0.5 : 400;

      header.classList.toggle('has-background', y > heroEnd);

      if (!body.classList.contains('menu-open')) {
        if (delta > 4 && y > 140) {
          header.classList.add('is-hidden');
        } else if (delta < -4) {
          header.classList.remove('is-hidden');
        }
      }

      if (y + window.innerHeight >= doc.documentElement.scrollHeight - 4) {
        header.classList.add('is-hidden');
      }

      qsa('.nav-link').forEach(function (link) {
        var target = link.getAttribute('href');
        if (!target || target.charAt(0) !== '#') return;
        var section = qs(target);
        if (!section) return;
        var rect = section.getBoundingClientRect();
        link.classList.toggle(
          'is-active',
          rect.top <= window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.4
        );
      });

      lastY = y;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  }

  function initThemeToggle() {
    var toggle = qs('#theme-toggle');
    var overlay = qs('#theme-overlay');
    if (!toggle || !overlay) return;

    var busy = false;

    toggle.addEventListener('click', function () {
      if (busy) return;
      busy = true;

      var goingLight = !root.classList.contains('light-mode');
      toggle.setAttribute('aria-label', goingLight ? 'Switch to dark mode' : 'Switch to light mode');
      toggle.setAttribute('aria-pressed', String(goingLight));

      overlay.setAttribute('aria-hidden', 'false');
      overlay.classList.add('is-active');

      window.setTimeout(function () {
        root.classList.toggle('light-mode', goingLight);
      }, reducedMotion ? 20 : 200);

      window.setTimeout(function () {
        overlay.classList.remove('is-active');
        overlay.setAttribute('aria-hidden', 'true');
        busy = false;
      }, reducedMotion ? 60 : 520);
    });
  }

  function initMobileMenu() {
    var toggle = qs('#menu-toggle');
    var menu = qs('#mobile-menu');
    var header = qs('#site-header');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'close' : 'menu';
      body.classList.toggle('is-locked', open);
      if (header) header.classList.toggle('is-hidden', false);
    }

    toggle.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });

    qsa('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
    });
  }

  function initCanvasReel() {
    var canvas = qs('#hero-canvas');
    if (!canvas) return;
    if (!canvas.getContext) {
      body.classList.add('no-canvas');
      return;
    }
    if (reducedMotion) {
      drawFrame(0, canvas.getContext('2d'), canvas);
      return;
    }

    var ctx = canvas.getContext('2d');
    var running = true;
    var visible = true;
    var t = 0;

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(canvas.offsetWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.offsetHeight * dpr));
    }

    size();
    if (reducedMotion) {
      drawFrame(0, ctx, canvas);
      return;
    }

    function drawFrame(time, context, targetCanvas) {
      var w = targetCanvas.width;
      var h = targetCanvas.height;
      if (!w || !h) return;
      context.fillStyle = '#000000';
      context.fillRect(0, 0, w, h);

      var blobs = [
        { x: 0.3 + Math.sin(time * 0.11) * 0.16, y: 0.32 + Math.cos(time * 0.13) * 0.12, r: 0.55, a: 0.30 },
        { x: 0.72 + Math.cos(time * 0.09) * 0.14, y: 0.6 + Math.sin(time * 0.1) * 0.15, r: 0.48, a: 0.22 },
        { x: 0.5 + Math.sin(time * 0.07 + 2) * 0.2, y: 0.85 + Math.cos(time * 0.08) * 0.08, r: 0.62, a: 0.14 }
      ];

      for (var i = 0; i < blobs.length; i++) {
        var b = blobs[i];
        var g = context.createRadialGradient(b.x * w, b.y * h, 0, b.x * w, b.y * h, b.r * Math.max(w, h));
        g.addColorStop(0, 'rgba(255,255,255,' + b.a + ')');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        context.fillStyle = g;
        context.fillRect(0, 0, w, h);
      }

      context.fillStyle = 'rgba(255,255,255,0.05)';
      for (var n = 0; n < 90; n++) {
        context.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
    }

    function loop() {
      if (!running) return;
      if (visible && !doc.hidden) {
        t += 1;
        drawFrame(t / 60, ctx, canvas);
      }
      window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', size);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0 }).observe(canvas);
    }

    loop();
  }

  function revealWithFallback(el, className) {
    el.style.transition = 'opacity 1s cubic-bezier(0.215, 0.61, 0.355, 1)';
    el.style.opacity = '1';
    el.style.visibility = 'visible';
    if (className) el.classList.add(className);
  }

  function initHeroWords() {
    var words = qsa('.js-word');
    if (!words.length) return;

    if (reducedMotion || !hasST) {
      words.forEach(function (word, i) {
        word.style.transitionDelay = (i % 5) * 70 + 'ms';
        revealWithFallback(word);
      });
      return;
    }

    window.gsap.set(words, { autoAlpha: 0 });

    window.gsap.timeline({
      scrollTrigger: { trigger: '#hero-title', start: 'top 85%' },
      onComplete: null
    })
      .to(words, {
        autoAlpha: 1,
        duration: 0.4,
        stagger: 0.07,
        ease: 'power3.out'
      });
  }

  function initCardReveals() {
    var cards = qsa('.card');

    if (reducedMotion) {
      cards.forEach(function (card) {
        ['.js-stagger', '.js-subtitle'].concat(qsa('.js-tag', card)).forEach(function (sel) {
          var el = typeof sel === 'string' ? qs(sel, card) : sel;
          if (el) revealWithFallback(el);
        });
      });
      return;
    }

    cards.forEach(function (card) {
      var title = qs('.js-stagger', card);
      var subtitle = qs('.js-subtitle', card);
      var tags = qsa('.js-tag', card);
      var targets = [title].concat(tags).filter(Boolean);

      targets.forEach(function (el) {
        el.style.willChange = 'opacity, visibility';
      });

      function playFallback() {
        if (title) revealWithFallback(title);
        if (subtitle) window.setTimeout(function () { revealWithFallback(subtitle); }, 500);
        tags.forEach(function (tag, i) {
          window.setTimeout(function () { revealWithFallback(tag); }, 800 + i * 120);
        });
      }

      if (!hasST) {
        if ('IntersectionObserver' in window) {
          var seen = false;
          new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting && !seen) {
              seen = true;
              playFallback();
            }
          }, { threshold: 0.25 }).observe(card);
        } else {
          playFallback();
        }
        return;
      }

      window.gsap.set(targets.concat(subtitle ? [subtitle] : []), { autoAlpha: 0 });

      var tl = window.gsap.timeline({
        paused: true,
        scrollTrigger: { trigger: card, start: 'top 78%' }
      });

      if (targets.length) {
        tl.to(targets, { autoAlpha: 1, duration: 0.1, stagger: 0.15, ease: 'none' }, 0.25);
      }
      if (subtitle) {
        tl.to(subtitle, { autoAlpha: 1, duration: 1, ease: 'power3.out' }, 1);
      }
      tl.timeScale(timeScale);
    });

    if (hasST) {
      qsa('.js-inner').forEach(function (el) {
        window.gsap.fromTo(el,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        );
      });
    } else {
      qsa('.js-inner').forEach(revealWithFallback);
    }
  }

  function initCaseOverlay() {
    var overlay = qs('#case-overlay');
    var media = qs('#case-media');
    var clientEl = qs('#case-client');
    var subtitleEl = qs('#case-subtitle');
    var closeBtn = qs('#case-close');
    if (!overlay || !media || !closeBtn) return;

    var artClass = '';
    var originRect = null;
    var animating = false;

    function setArt(name) {
      media.firstElementChild.className = 'art' + (name ? ' ' + name : '');
    }

    function open(card) {
      if (animating || overlay.classList.contains('is-open')) return;
      animating = true;

      var mainLink = qs('.card__main', card);
      var rect = (mainLink || card).getBoundingClientRect();
      originRect = rect;
      var artClass = card.getAttribute('data-art') || '';

      setArt(artClass);
      if (clientEl) clientEl.textContent = card.getAttribute('data-client') || '';
      if (subtitleEl) subtitleEl.textContent = card.getAttribute('data-subtitle') || '';

      overlay.setAttribute('aria-hidden', 'false');
      overlay.classList.add('is-open');
      body.classList.add('is-locked');

      if (reducedMotion || !hasGsap) {
        animating = false;
        closeBtn.focus();
        return;
      }

      var sx = rect.width / window.innerWidth;
      var sy = rect.height / window.innerHeight;

      window.gsap.set(media, {
        transformOrigin: 'top left',
        x: rect.left,
        y: rect.top,
        scaleX: sx,
        scaleY: sy
      });

      window.gsap.to(media, {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 1,
        ease: 'power4.inOut',
        onComplete: function () {
          animating = false;
          closeBtn.focus();
        }
      });
    }

    function close() {
      if (animating || !overlay.classList.contains('is-open')) return;
      animating = true;

      if (reducedMotion || !hasGsap || !originRect) {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        body.classList.remove('is-locked');
        animating = false;
        return;
      }

      var sx = originRect.width / window.innerWidth;
      var sy = originRect.height / window.innerHeight;

      window.gsap.to(media, {
        x: originRect.left,
        y: originRect.top,
        scaleX: sx,
        scaleY: sy,
        duration: 1,
        ease: 'power4.out',
        onComplete: function () {
          overlay.classList.remove('is-open');
          overlay.setAttribute('aria-hidden', 'true');
          body.classList.remove('is-locked');
          window.gsap.set(media, { clearProps: 'all' });
          animating = false;
        }
      });
    }

    qsa('.card').forEach(function (card) {
      var trigger = qs('.card__main', card);
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        open(card);
      });
    });

    closeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      close();
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function initFooterLogotype() {
    var svg = qs('#logotype');
    if (!svg || !svg.querySelectorAll) return;
    var paths = Array.prototype.slice.call(svg.querySelectorAll('path'));
    if (!paths.length) return;

    paths.forEach(function (path) {
      var len = 600;
      try { len = Math.ceil(path.getTotalLength()) + 2; } catch (err) { len = 600; }
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      path.dataset.len = len;
    });

    function draw() {
      paths.forEach(function (path, i) {
        path.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.165, 0.84, 0.44, 1)';
        path.style.transitionDelay = (i * 140) + 'ms';
        path.style.strokeDashoffset = '0';
      });
    }

    if (reducedMotion) {
      paths.forEach(function (path) { path.style.strokeDashoffset = '0'; });
      return;
    }

    if ('IntersectionObserver' in window) {
      var done = false;
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !done) {
          done = true;
          window.setTimeout(draw, 150);
        }
      }, { threshold: 0.3 }).observe(svg);
    } else {
      draw();
    }
  }

  function initNewsletter() {
    var form = qs('#newsletter-form');
    var input = qs('#newsletter-email');
    var row = qs('#newsletter-row');
    var errorEl = qs('#newsletter-error');
    var successEl = qs('#newsletter-success');
    if (!form || !input) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = (input.value || '').trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

      if (errorEl) errorEl.hidden = valid;
      form.classList.toggle('has-error', !valid);

      if (!valid) {
        input.focus();
        return;
      }

      if (successEl) successEl.hidden = false;
      form.classList.add('is-success');
      row.hidden = true;
    });
  }

  function initClocks() {
    var clocks = qsa('[data-clock]');
    if (!clocks.length) return;

    function tick() {
      var now = new Date();
      clocks.forEach(function (el) {
        var tz = el.getAttribute('data-tz');
        try {
          el.textContent = new Intl.DateTimeFormat('en-GB', {
            timeZone: tz,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          }).format(now);
        } catch (err) {
          el.textContent = now.toTimeString().slice(0, 8);
        }
      });
    }

    tick();
    window.setInterval(tick, 1000);
  }

  function initCookieBanner() {
    var banner = qs('#cookie-banner');
    if (!banner) return;
    var accepted = null;
    try { accepted = window.localStorage.getItem('ss-sample-consent'); } catch (err) { accepted = null; }
    if (accepted) return;

    window.setTimeout(function () {
      banner.hidden = false;
    }, 1200);

    function choose(value) {
      try { window.localStorage.setItem('ss-sample-consent', value); } catch (err) {}
      banner.hidden = true;
    }

    var accept = qs('#cookie-accept');
    var deny = qs('#cookie-deny');
    var details = qs('#cookie-details');
    var prefs = qs('#cookie-prefs');

    if (accept) accept.addEventListener('click', function () { choose('accepted'); });
    if (deny) deny.addEventListener('click', function () { choose('denied'); });
    if (details && prefs) {
      details.addEventListener('click', function () {
        var openNow = prefs.hidden;
        prefs.hidden = !openNow;
        details.setAttribute('aria-expanded', String(openNow));
      });
    }
  }

  function initRouteTransitions() {
    var routeLoader = qs('#route-loader');

    qsa('[data-route]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var hash = link.getAttribute('href');
        if (!hash || hash.charAt(0) !== '#' || hash === '#') return;
        var target = qs(hash);
        if (!target) return;

        e.preventDefault();
        if (body.classList.contains('is-booting')) return;

        var show = routeLoader && !reducedMotion;

        if (show) {
          routeLoader.classList.add('is-active');
          routeLoader.setAttribute('aria-hidden', 'false');
        }

        window.setTimeout(function () {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }, show ? 420 : 0);

        window.setTimeout(function () {
          if (show) {
            routeLoader.classList.remove('is-active');
            routeLoader.setAttribute('aria-hidden', 'true');
          }
        }, show ? 1150 : 0);
      });
    });
  }

  function initViewToggle() {
    var btn = qs('#view-toggle');
    var grid = qs('.project-grid');
    if (!btn || !grid) return;

    var listMode = false;
    btn.addEventListener('click', function () {
      listMode = !listMode;
      btn.textContent = listMode ? 'View grid' : 'View list';
      btn.setAttribute('aria-pressed', String(listMode));
      grid.classList.toggle('is-list', listMode);
    });
  }

  function init() {
    initHeaderScroll();
    initThemeToggle();
    initMobileMenu();
    initCanvasReel();
    initHeroWords();
    initCardReveals();
    initCaseOverlay();
    initFooterLogotype();
    initNewsletter();
    initClocks();
    initCookieBanner();
    initRouteTransitions();
    initViewToggle();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
