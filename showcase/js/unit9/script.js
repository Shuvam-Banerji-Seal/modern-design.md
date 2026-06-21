/* ==========================================================================
   UNIT9 showcase — script.js
   Recreates the original bundle's behaviours: drawer choreography,
   canvas showreel, scroll parallax, GSAP filter tweens, cookie consent.
   ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var hasGsap = typeof window.gsap !== 'undefined';
  var EASE = 'power2.out'; /* stand-in for TweenLite Quad.easeOut */

  /* ------------------------------------------------------------------
     1. Loader — stop the spinner once the window has painted
     ------------------------------------------------------------------ */
  function dismissLoader() {
    body.classList.remove('is-loading-content');
  }

  if (document.readyState === 'complete') {
    dismissLoader();
  } else {
    window.addEventListener('load', function () {
      /* small beat so the ring is actually seen, mirroring the .4s delay */
      setTimeout(dismissLoader, 450);
    });
  }

  /* ------------------------------------------------------------------
     2. Load choreography — after the title fades in and out, the JS
        pins the logo visible exactly like the legacy animation-finished
        class did.
     ------------------------------------------------------------------ */
  window.setTimeout(function () {
    body.classList.add('animation-finished');
  }, 3600);

  /* ------------------------------------------------------------------
     3. Drawer — hamburger trigger, click-closer, Escape key
     ------------------------------------------------------------------ */
  var trigger = document.getElementById('menu-trigger');
  var menuCloser = document.querySelector('.menu-closer');
  var drawer = document.querySelector('.header-nav');

  function setMenu(open) {
    body.classList.toggle('is-menu-open', open);
    if (trigger) {
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
  }

  if (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      setMenu(!body.classList.contains('is-menu-open'));
    });
  }

  if (menuCloser) {
    menuCloser.addEventListener('click', function () {
      setMenu(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setMenu(false);
      closePopup();
    }
  });

  /* Any in-page link inside the drawer closes the drawer first */
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (link && link.getAttribute('href').length > 1) {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     4. Showreel canvas — an abstract, muted, looping "reel" standing in
        for the autoplaying video. Four monochrome scenes crossfade.
     ------------------------------------------------------------------ */
  var canvas = document.getElementById('reel-canvas');
  var reelStarted = false;
  var rafId = null;
  var SCENE_MS = 4200;
  var FADE_MS = 900;
  var stars = [];
  var reelCtx = null;

  function makeStars(w, h) {
    var stars = [];
    for (var i = 0; i < 140; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.2 + Math.random() * 0.8,
        r: 0.6 + Math.random() * 1.6
      });
    }
    return stars;
  }

  var scenes = [
    /* Scene A — drifting particle field */
    function (ctx, w, h, t, stars) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var x = (s.x - t * 12 * s.z) % w;
        if (x < 0) { x += w; }
        var y = s.y + Math.sin(t * 0.5 * s.z) * 14;
        ctx.globalAlpha = 0.25 + 0.55 * s.z;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    /* Scene B — sweeping light beams */
    function (ctx, w, h, t) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w * 0.7, h * 0.35);
      for (var i = 0; i < 6; i++) {
        var a = t * 0.22 + i * 0.42;
        ctx.save();
        ctx.rotate(a);
        var grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, 'rgba(255,255,255,0.16)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, -30 - i * 8, w, 60 + i * 16);
        ctx.restore();
      }
      ctx.restore();
    },
    /* Scene C — wireframe terrain scrolling past */
    function (ctx, w, h, t) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1;
      var rows = 26;
      for (var j = 0; j < rows; j++) {
        var p = j / rows;
        var y = h * 0.45 + p * p * h * 0.62 + ((t * 40) % (h * 0.02));
        ctx.beginPath();
        for (var x = 0; x <= w; x += 24) {
          var d = Math.sin(x * 0.006 + t * 0.9 + j) * 26 * p +
                  Math.cos(x * 0.002 - t * 0.4) * 18 * p;
          if (x === 0) { ctx.moveTo(x, y + d); } else { ctx.lineTo(x, y + d); }
        }
        ctx.globalAlpha = 0.15 + p * 0.85;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
    /* Scene D — concentric pulse rings */
    function (ctx, w, h, t) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w * 0.32, h * 0.52);
      for (var i = 0; i < 12; i++) {
        var phase = (t * 0.5 + i * 0.16) % 1;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 * (1 - phase)).toFixed(3) + ')';
        ctx.lineWidth = 2;
        ctx.arc(0, 0, phase * Math.max(w, h) * 0.55, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  ];

  function sizeCanvas() {
    if (!canvas || !reelCtx) { return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    reelCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = makeStars(canvas.clientWidth, canvas.clientHeight);
  }

  function drawGrain(w, h) {
    reelCtx.globalAlpha = 0.05;
    reelCtx.fillStyle = '#FFFFFF';
    for (var i = 0; i < 60; i++) {
      reelCtx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
    reelCtx.globalAlpha = 1;
  }

  function frame(now) {
    if (!reelCtx || !canvas) { return; }
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    var elapsed = Math.max(0, now - sceneStart);
    var idx = Math.floor(elapsed / SCENE_MS) % scenes.length;
    var nextIdx = (idx + 1) % scenes.length;
    var intoScene = elapsed % SCENE_MS;
    var fade = Math.max(0, (intoScene - (SCENE_MS - FADE_MS)) / FADE_MS);

    var t = now / 1000;
    scenes[idx](reelCtx, w, h, t, stars);

    if (fade > 0) {
      reelCtx.globalAlpha = fade;
      scenes[nextIdx](reelCtx, w, h, t, stars);
      reelCtx.globalAlpha = 1;
    }

    drawGrain(w, h);
    rafId = requestAnimationFrame(frame);
  }

  var sceneStart = performance.now();

  function startReel() {
    if (!canvas || reelStarted) { return; }
    reelCtx = canvas.getContext('2d');
    if (!reelCtx) { return; }
    reelStarted = true;
    sizeCanvas();
    rafId = requestAnimationFrame(frame);
  }

  startReel();
  window.addEventListener('resize', sizeCanvas);

  /* Pause the loop when the tab hides so background CPU stays idle */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (rafId) { cancelAnimationFrame(rafId); }
      rafId = null;
    } else if (reelStarted && !rafId) {
      sceneStart = performance.now() - (SCENE_MS * 0.5);
      rafId = requestAnimationFrame(frame);
    }
  });

  /* ------------------------------------------------------------------
     5. Hero parallax — mirrors Site.Scrolling.callbacks.hero:
        content translates by half the scroll fraction, opacity dies off
        quadratically; chevron fades at three times the rate.
     ------------------------------------------------------------------ */
  var home = document.getElementById('home');
  var heroLogo = document.querySelector('.home-title__logo');
  var heroTitle = document.querySelector('.home-title');
  var heroContent = document.querySelector('.hero-content');
  var heroNext = document.querySelector('.hero-next');

  function parallax() {
    if (!home || window.innerWidth <= 780) { return; }
    var rect = home.getBoundingClientRect();
    if (rect.bottom <= 0) { return; }
    var f = Math.min(1, Math.max(0, -rect.top / rect.height));
    var shift = Math.round(f * rect.height / 2);
    var opacity = 1 - f * f;
    /* parallax writes to the inner logo span; .home-title keeps its own
       drawer-open transform transition untouched */
    if (heroLogo) {
      heroLogo.style.display = 'inline-block';
      heroLogo.style.transform = 'translateY(' + shift + 'px)';
    }
    if (heroTitle) {
      heroTitle.style.opacity = String(Math.max(0, opacity));
    }
    if (heroContent) {
      heroContent.style.opacity = String(Math.max(0, 1 - f * f * 3));
    }
    if (heroNext) {
      heroNext.style.opacity = String(Math.max(0, 1 - f * 2));
    }
  }

  window.addEventListener('scroll', function () {
    window.requestAnimationFrame(parallax);
  }, { passive: true });

  /* ------------------------------------------------------------------
     6. Work filtering — division tabs + kind dropdown, GSAP-tweened
     ------------------------------------------------------------------ */
  var grid = document.getElementById('work-grid');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.work-card')) : [];
  var chipsBox = document.querySelector('.work-heading-active');
  var activeDivision = 'all';
  var activeKind = 'all';

  var DIVISION_LABELS = {
    all: 'All work', films: 'Films', digital: 'Digital', games: 'Games',
    vr: 'VR / AR', experiential: 'Experiential', vfx: 'Real Time VFX'
  };

  function applyFilters() {
    cards.forEach(function (card) {
      var okDiv = activeDivision === 'all' ||
        card.getAttribute('data-division') === activeDivision;
      var okKind = activeKind === 'all' ||
        card.getAttribute('data-kind') === activeKind;
      var show = okDiv && okKind;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.classList.remove('is-revealed');
        void card.offsetWidth; /* restart reveal animation */
        card.classList.add('is-revealed');
      }
    });
    renderChips();
  }

  function renderChips() {
    if (!chipsBox) { return; }
    chipsBox.innerHTML = '';
    if (activeDivision === 'all' && activeKind === 'all') {
      appendChip('all', 'All work', 'division');
      return;
    }
    if (activeDivision !== 'all') {
      appendChip(activeDivision, DIVISION_LABELS[activeDivision] || activeDivision, 'division');
    }
    if (activeKind !== 'all') {
      appendChip(activeKind, activeKind.charAt(0).toUpperCase() + activeKind.slice(1), 'kind');
    }
  }

  function appendChip(value, label, facet) {
    var li = document.createElement('li');
    li.className = 'chip' + (facet === 'division' ? ' is-active' : '');
    var a = document.createElement('a');
    a.href = '#';
    a.textContent = label;
    a.setAttribute('data-chip-facet', facet);
    a.setAttribute('data-chip-value', value);
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (facet === 'division') { setDivision('all'); }
      if (facet === 'kind') { setKind('all'); }
    });
    li.appendChild(a);
    chipsBox.appendChild(li);
  }

  function setDivision(value) {
    activeDivision = value;
    document.querySelectorAll('.filter-item[data-filter]').forEach(function (item) {
      item.classList.toggle('is-active', item.getAttribute('data-filter') === value);
    });
    applyFilters();
  }

  function setKind(value) {
    activeKind = value;
    var tabLinks = document.querySelectorAll('.filter-tab-list a[data-kind]');
    tabLinks.forEach(function (item) {
      item.classList.toggle('is-active', item.getAttribute('data-kind') === value);
    });
    applyFilters();
    closeFilterTab();
  }

  document.querySelectorAll('.filter-item[data-filter]').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      setDivision(item.getAttribute('data-filter'));
    });
  });

  document.querySelectorAll('.filter-tab-list a[data-kind]').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      setKind(item.getAttribute('data-kind'));
    });
  });

  /* Kind dropdown slide-down, tweened like TweenLite.to(c, .8, Quad.easeOut) */
  var dropWrap = document.querySelector('.filter-drop-wrap');
  var dropTrigger = document.querySelector('.filter-drop-trigger');
  var dropTab = document.querySelector('.filter-tab');

  function openFilterTab() {
    if (!dropWrap || !dropTab) { return; }
    dropWrap.classList.add('is-open');
    if (dropTrigger) { dropTrigger.setAttribute('aria-expanded', 'true'); }
    var target = dropTab.firstElementChild ?
      dropTab.firstElementChild.offsetHeight : 220;
    if (hasGsap) {
      gsap.to(dropTab, { height: target, duration: 0.8, ease: EASE });
    } else {
      dropTab.style.height = target + 'px';
    }
  }

  function closeFilterTab() {
    if (!dropWrap || !dropTab) { return; }
    dropWrap.classList.remove('is-open');
    if (dropTrigger) { dropTrigger.setAttribute('aria-expanded', 'false'); }
    if (hasGsap) {
      gsap.to(dropTab.children, { duration: 0.4, delay: 0.2, opacity: 0 });
      gsap.to(dropTab, {
        height: 0, duration: 0.4, ease: EASE,
        onComplete: function () {
          gsap.set(dropTab.children, { opacity: 1 });
        }
      });
    } else {
      dropTab.style.height = '0px';
    }
  }

  if (dropTrigger) {
    dropTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (dropWrap.classList.contains('is-open')) {
        closeFilterTab();
      } else {
        openFilterTab();
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (dropWrap && dropWrap.classList.contains('is-open') &&
        !dropWrap.contains(e.target)) {
      closeFilterTab();
    }
  });

  renderChips();

  /* ------------------------------------------------------------------
     7. Card reveal on scroll — stands in for Isotope's image-load pass
     ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && cards.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('is-revealed'); });
  }

  /* ------------------------------------------------------------------
     8. Newsletter forms — local validation + confirmation swap
     ------------------------------------------------------------------ */
  document.querySelectorAll('.js-newsletter').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var note = form.querySelector('.form-note');
      if (!input || !note) { return; }
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      note.textContent = valid ?
        'Thank you — you are on the list.' :
        'Please enter a valid e-mail address.';
      if (valid) { input.value = ''; }
    });
  });

  /* ------------------------------------------------------------------
     9. Newsletter popup — auto-opens once per session, closable
     ------------------------------------------------------------------ */
  var popup = document.querySelector('.newsletter-wrapper-popup');

  function openPopup() {
    if (!popup) { return; }
    popup.hidden = false;
    /* double rAF so the transition catches after unhide */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        popup.classList.add('is-visible');
      });
    });
  }

  function closePopup() {
    if (!popup || popup.hidden) { return; }
    popup.classList.remove('is-visible');
    try { sessionStorage.setItem('u9-popup-dismissed', '1'); } catch (err) {}
    window.setTimeout(function () { popup.hidden = true; }, 420);
  }

  document.querySelectorAll('[data-popup-open]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openPopup();
    });
  });

  var popupClose = document.querySelector('.newsletter-close');
  if (popupClose) { popupClose.addEventListener('click', closePopup); }

  if (popup) {
    popup.addEventListener('click', function (e) {
      if (e.target === popup) { closePopup(); }
    });
    window.setTimeout(function () {
      var seen = false;
      try { seen = sessionStorage.getItem('u9-popup-dismissed') === '1'; } catch (err) {}
      if (!seen) { openPopup(); }
    }, 6000);
  }

  /* ------------------------------------------------------------------
     10. Cookie consent banner — persists choices to localStorage
     ------------------------------------------------------------------ */
  var banner = document.getElementById('cookie-consent-banner');

  function readConsent() {
    try {
      return JSON.parse(window.localStorage.getItem('consentMode') || 'null');
    } catch (err) {
      return null;
    }
  }

  function writeConsent(mode) {
    try {
      window.localStorage.setItem('consentMode', JSON.stringify(mode));
    } catch (err) { /* storage unavailable — ignore */ }
  }

  function hideBanner() {
    if (!banner) { return; }
    banner.classList.remove('is-visible');
    window.setTimeout(function () { banner.hidden = true; }, 620);
  }

  if (banner) {
    var stored = readConsent();
    if (!stored) {
      banner.hidden = false;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          banner.classList.add('is-visible');
        });
      });
    }

    banner.querySelectorAll('.cookie-consent-button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-consent');
        var mode;
        if (action === 'all') {
          mode = { analytics: true, preferences: true, marketing: true };
        } else if (action === 'reject') {
          mode = { analytics: false, preferences: false, marketing: false };
        } else {
          mode = {
            analytics: !!(document.getElementById('ck-analytics') || {}).checked,
            preferences: !!(document.getElementById('ck-preferences') || {}).checked,
            marketing: !!(document.getElementById('ck-marketing') || {}).checked
          };
        }
        writeConsent(mode);
        hideBanner();
      });
    });
  }
}());
