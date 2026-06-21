/* ==========================================================================
   Sample showcase — art-director portfolio reel
   Behaviour layer rebuilt from websites/zhenyary/design.md
   - Loader curtain + ready state
   - Three-rate custom cursor follower (lerp /10, /6, /20)
   - Lerped scroll controller (.07 / .05) driving case-study parallax
   - IntersectionObserver reveals (services chars, contact lines, CTA)
   - Portrait lens + hover-swap variants, theme toggles, showreel canvas
   GSAP is loaded from a CDN and used opportunistically (guarded).
   ========================================================================== */

(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var win = window;

  /* ------------------------------------------------------------------------
     Environment
     ------------------------------------------------------------------------ */
  var mqReduce = win.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = win.matchMedia('(hover: hover) and (pointer: fine)');
  var reduceMotion = mqReduce.matches;
  var finePointer = mqFine.matches;
  var hasGsap = typeof win.gsap !== 'undefined';

  if (!finePointer) {
    body.classList.remove('no-touch');
    body.classList.add('touch');
  }

  /* Helpers ----------------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }
  function clamp(v, min, max) { return v < min ? min : v > max ? max : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ------------------------------------------------------------------------
     Loader — veil fades once fonts settle, then the node is removed
     ------------------------------------------------------------------------ */
  var loader = $('#loader');

  function finishLoading() {
    body.classList.add('ready');
    if (hasGsap) {
      win.gsap.fromTo('.home-title', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, delay: .15 });
    }
    if (!loader) {
      body.classList.remove('loading');
      return;
    }
    win.setTimeout(function () {
      loader.classList.add('is-done');
      win.setTimeout(function () {
        if (loader.parentNode) { loader.parentNode.removeChild(loader); }
        body.classList.remove('loading');
      }, 750);
    }, reduceMotion ? 60 : 1150);
  }

  var pageLoaded = new Promise(function (resolve) {
    if (doc.readyState === 'complete') { resolve(); }
    else { win.addEventListener('load', resolve, { once: true }); }
  });

  var minimumBeat = new Promise(function (resolve) {
    win.setTimeout(resolve, reduceMotion ? 50 : 700);
  });

  Promise.all([pageLoaded, minimumBeat]).then(finishLoading);

  /* ------------------------------------------------------------------------
     Custom cursor — three-rate eased follower (fast /10, mid /6, slow /20)
     ------------------------------------------------------------------------ */
  var cursor = $('#cursor');
  var pointer = { x: win.innerWidth / 2, y: win.innerHeight / 2 };
  var curFast = { x: pointer.x, y: pointer.y };
  var curMid = { x: pointer.x, y: pointer.y };
  var curSlow = { x: pointer.x, y: pointer.y };

  if (cursor && finePointer && !reduceMotion) {
    win.addEventListener('mousemove', function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      cursor.classList.add('is-live');
    }, { passive: true });

    win.addEventListener('mousedown', function () { cursor.classList.add('is-down'); });
    win.addEventListener('mouseup', function () { cursor.classList.remove('is-down'); });

    doc.addEventListener('mouseover', function (e) {
      if (e.target.closest && e.target.closest('a, button')) {
        cursor.classList.add('is-hover');
      }
    });
    doc.addEventListener('mouseout', function (e) {
      if (e.target.closest && e.target.closest('a, button')) {
        cursor.classList.remove('is-hover');
      }
    });
    doc.addEventListener('mouseleave', function () { cursor.classList.remove('is-live'); });
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  /* ------------------------------------------------------------------------
     Scroll controller — lerped positions drive case-study parallax
     ------------------------------------------------------------------------ */
  var vh = win.innerHeight;
  var scrollTarget = win.pageYOffset || doc.documentElement.scrollTop || 0;
  var scrollEase = scrollTarget;
  var scrollEaseSlow = scrollTarget;

  win.addEventListener('scroll', function () {
    scrollTarget = win.pageYOffset || doc.documentElement.scrollTop || 0;
  }, { passive: true });

  /* Case-study pieces ------------------------------------------------------- */
  var works = $all('.work').map(function (section) {
    return {
      el: section,
      letter: $('.letter-container', section),
      figure: $('.work__figure--tall', section),
      strip: $('.work-strip', section),
      dot: $('.dot-container', section),
      top: 0,
      height: 1
    };
  });

  function measure() {
    vh = win.innerHeight;
    works.forEach(function (w) {
      var rect = w.el.getBoundingClientRect();
      w.top = rect.top + (win.pageYOffset || 0);
      w.height = Math.max(rect.height, 1);
    });
  }

  function paintParallax() {
    works.forEach(function (w) {
      /* p: 0 = section below the fold · .5 = centred · 1 = scrolled past */
      var p = clamp((scrollEase - (w.top - vh)) / w.height, 0, 1);

      if (w.letter) {
        /* Pin the giant letter to viewport centre while the panel passes */
        var centreDelta = (w.top + w.height / 2) - (scrollEase + vh / 2);
        var pinned = clamp(-centreDelta * .9, -w.height / 2, w.height / 2);
        w.letter.style.transform = 'translate3d(0,' + pinned.toFixed(1) + 'px,0)';
        w.letter.style.opacity = String(clamp(1.6 - Math.abs(p - .5) * 2.2, 0, 1));
      }

      if (w.figure) {
        var scale = lerp(1.35, 1, clamp(p * 1.8, 0, 1));
        w.figure.style.transform = 'scale3d(' + scale.toFixed(3) + ',' + scale.toFixed(3) + ',1)';
      }

      if (w.strip) {
        var drift = (p - .5) * 46;
        w.strip.style.transform = 'translate3d(0,' + drift.toFixed(1) + 'px,0)';
      }

      if (w.dot) {
        var arc = Math.sin(p * Math.PI) * -70;
        w.dot.style.transform = 'translate3d(0,' + arc.toFixed(1) + 'px,0)';
      }
    });
  }

  /* Single RAF loop: cursor follower + scroll interpolation ------------------ */
  function tick() {
    /* Cursor — three rates produce the dragged-through-honey feel */
    if (cursor && finePointer && !reduceMotion) {
      curFast.x = lerp(curFast.x, pointer.x, .10);
      curFast.y = lerp(curFast.y, pointer.y, .10);
      curMid.x = lerp(curMid.x, pointer.x, .16);
      curMid.y = lerp(curMid.y, pointer.y, .16);
      curSlow.x = lerp(curSlow.x, pointer.x, .05);
      curSlow.y = lerp(curSlow.y, pointer.y, .05);

      cursor.style.transform =
        'translate3d(' + (curFast.x - 50).toFixed(1) + 'px,' +
                        (curFast.y - 50).toFixed(1) + 'px,0)';
      var tilt = clamp((curMid.x - curSlow.x) * .08, -14, 14);
      cursor.style.rotate = tilt.toFixed(2) + 'deg';
    }

    /* Scroll interpolation at the spec'd .07 / .05 factors */
    scrollEase = lerp(scrollEase, scrollTarget, .07);
    scrollEaseSlow = lerp(scrollEaseSlow, scrollTarget, .05);

    /* Nav flips from paper to ink once clear of the dark hero */
    if (topnav) {
      topnav.classList.toggle('past-hero', scrollEase > vh * .72);
    }

    if (!reduceMotion) {
      paintParallax();

      /* Slow channel nudges the hero lens ring for depth */
      if (portrait && portrait.classList.contains('is-lit')) {
        portrait.style.setProperty('--lens-drift',
          ((scrollEaseSlow - scrollEase) * .12).toFixed(2) + 'px');
      }
    }

    win.requestAnimationFrame(tick);
  }

  win.requestAnimationFrame(tick);
  measure();
  win.addEventListener('resize', measure);
  win.addEventListener('load', measure);

  /* ------------------------------------------------------------------------
     Hero portrait — lens reveal + eleven hover-swap variants
     ------------------------------------------------------------------------ */
  var portrait = $('#portrait');

  if (portrait && finePointer && !reduceMotion) {
    var basePlate = $('.portrait__base', portrait);
    var variants = [
      'grayscale(1) contrast(1.06)',
      'grayscale(1) brightness(1.12)',
      'grayscale(1) contrast(1.3)',
      'grayscale(1) invert(.06)',
      'grayscale(.85) sepia(.22)',
      'grayscale(1) brightness(.9) contrast(1.2)',
      'grayscale(1) invert(.12)',
      'grayscale(.7) contrast(1.15)',
      'grayscale(1) brightness(1.2)',
      'grayscale(1) contrast(1.45)',
      'grayscale(.9) hue-rotate(12deg)'
    ];

    portrait.addEventListener('mousemove', function (e) {
      var box = portrait.getBoundingClientRect();
      var px = e.clientX - box.left;
      var py = e.clientY - box.top;
      portrait.classList.add('is-lit');
      portrait.style.setProperty('--mx', ((px / box.width) * 100).toFixed(2) + '%');
      portrait.style.setProperty('--my', ((py / box.height) * 100).toFixed(2) + '%');
      if (basePlate) {
        var idx = clamp(Math.floor((px / box.width) * variants.length), 0, variants.length - 1);
        basePlate.style.filter = variants[idx];
      }
    });

    portrait.addEventListener('mouseleave', function () {
      portrait.classList.remove('is-lit');
      if (basePlate) { basePlate.style.filter = ''; }
    });
  }

  /* ------------------------------------------------------------------------
     Reveals — IntersectionObserver flips `.ready` / `.in` state classes
     ------------------------------------------------------------------------ */
  var io = ('IntersectionObserver' in win) && !reduceMotion
    ? new IntersectionObserver(onIntersect, { threshold: .22 })
    : null;

  function onIntersect(entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      var el = entry.target;
      if (el.classList.contains('mobile-anime')) {
        el.classList.add('in');
      } else {
        el.classList.add('ready');
      }
      io.unobserve(el);
    });
  }

  function observe(el) {
    if (!el) { return; }
    if (io) { io.observe(el); }
    else { el.classList.add(el.classList.contains('mobile-anime') ? 'in' : 'ready'); }
  }

  /* Services list — split each word into per-character spans ----------------- */
  var gems = $('#services');

  if (gems) {
    $all('.word', gems).forEach(function (word) {
      var text = word.textContent;
      word.textContent = '';
      var frag = doc.createDocumentFragment();
      for (var i = 0; i < text.length; i++) {
        var ch = text[i];
        var span = doc.createElement('span');
        span.className = 'inner';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        frag.appendChild(span);
      }
      word.appendChild(frag);
      word.classList.add('split');
    });

    /* Stagger delays land here so the wave reads left-to-right */
    $all('.inner', gems).forEach(function (span, i) {
      span.style.transitionDelay = (i * 26) + 'ms';
    });

    observe(gems);
  }

  observe($('#contact'));
  observe($('#workslink'));
  $all('.mobile-anime').forEach(observe);

  /* ------------------------------------------------------------------------
     Theme toggles — "In Red" / "In Light" class swap on the shell
     ------------------------------------------------------------------------ */
  var toggleRed = $('#toggleRed');
  var toggleLight = $('#toggleLight');

  function setTheme(red) {
    body.classList.toggle('in-red', red);
    if (toggleRed) { toggleRed.classList.toggle('active', red); }
    if (toggleLight) { toggleLight.classList.toggle('active', !red); }
    if (hasGsap) {
      win.gsap.fromTo('.hero-footer', { opacity: .35 }, { opacity: 1, duration: .5 });
    }
  }

  if (toggleRed) { toggleRed.addEventListener('click', function () { setTheme(true); }); }
  if (toggleLight) { toggleLight.addEventListener('click', function () { setTheme(false); }); }

  /* ------------------------------------------------------------------------
     Click-click hint — cascading capability list
     ------------------------------------------------------------------------ */
  var hint = $('#hint');
  var hintBtn = $('#hintBtn');

  if (hint && hintBtn) {
    hintBtn.addEventListener('click', function () {
      var open = hint.classList.toggle('open');
      hintBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* ------------------------------------------------------------------------
     Showreel overlay — canvas placeholder reel instead of external video
     ------------------------------------------------------------------------ */
  var overlay = $('#videoOverlay');
  var playBtn = $('#playBtn');
  var closeBtn = $('#videoClose');
  var reelCanvas = $('#reelCanvas');
  var reelCtx = reelCanvas ? reelCanvas.getContext('2d') : null;
  var reelRunning = false;
  var reelT = 0;
  var reelRaf = null;

  function drawStar(ctx, cx, cy, spikes, outerR, innerR, rot, fill) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    for (var i = 0; i < spikes * 2; i++) {
      var r = (i % 2 === 0) ? outerR : innerR;
      var a = (Math.PI * i) / spikes;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function drawReelFrame() {
    if (!reelCtx) { return; }
    var w = reelCanvas.width;
    var h = reelCanvas.height;
    reelT += .016;

    reelCtx.fillStyle = '#0A0A09';
    reelCtx.fillRect(0, 0, w, h);

    /* Faint ruled grid */
    reelCtx.strokeStyle = 'rgba(219,213,201,.07)';
    reelCtx.lineWidth = 1;
    for (var gx = 0; gx <= w; gx += 48) {
      reelCtx.beginPath(); reelCtx.moveTo(gx, 0); reelCtx.lineTo(gx, h); reelCtx.stroke();
    }
    for (var gy = 0; gy <= h; gy += 48) {
      reelCtx.beginPath(); reelCtx.moveTo(0, gy); reelCtx.lineTo(w, gy); reelCtx.stroke();
    }

    /* Orbiting palette discs */
    var orbs = [
      { r: 150, speed: .9, size: 26, color: '#F93700' },
      { r: 104, speed: -1.35, size: 16, color: '#F9DDDD' },
      { r: 196, speed: .62, size: 10, color: '#DBD5C9' }
    ];
    orbs.forEach(function (o, i) {
      var a = reelT * o.speed + i * 2.1;
      var x = w / 2 + Math.cos(a) * o.r;
      var y = h / 2 + Math.sin(a) * o.r * .58;
      reelCtx.beginPath();
      reelCtx.arc(x, y, o.size, 0, Math.PI * 2);
      reelCtx.fillStyle = o.color;
      reelCtx.fill();
    });

    /* Spinning eight-point star, the site's signature glyph */
    drawStar(reelCtx, w / 2, h / 2, 8, 64, 26, reelT * .5, '#F93700');

    /* Sweeping shutter bar */
    var barX = ((reelT * 260) % (w + 320)) - 160;
    reelCtx.fillStyle = 'rgba(242,242,242,.06)';
    reelCtx.fillRect(barX, 0, 90, h);

    /* Timecode */
    var secs = Math.floor(reelT);
    var frames = Math.floor((reelT % 1) * 24);
    reelCtx.fillStyle = 'rgba(255,255,255,.72)';
    reelCtx.font = '300 20px Archivo, sans-serif';
    reelCtx.fillText('00:' + ('0' + secs).slice(-2) + ':' + ('0' + frames).slice(-2), 32, h - 32);
  }

  function reelLoop() {
    if (!reelRunning) { return; }
    drawReelFrame();
    reelRaf = win.requestAnimationFrame(reelLoop);
  }

  function startReel() {
    if (reelRunning) { return; }
    reelRunning = true;
    reelLoop();
  }

  function stopReel() {
    reelRunning = false;
    if (reelRaf) { win.cancelAnimationFrame(reelRaf); }
    reelRaf = null;
  }

  function openShowreel() {
    if (!overlay) { return; }
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    if (hasGsap) {
      win.gsap.fromTo('.video-frame',
        { scale: .92, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: .5, ease: 'power2.out' });
    }
    startReel();
    if (closeBtn) { closeBtn.focus(); }
  }

  function closeShowreel() {
    if (!overlay || !overlay.classList.contains('is-open')) { return; }
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    stopReel();
    if (playBtn) { playBtn.focus(); }
  }

  if (playBtn) { playBtn.addEventListener('click', openShowreel); }
  if (closeBtn) { closeBtn.addEventListener('click', closeShowreel); }
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) { closeShowreel(); }
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeShowreel(); }
  });

  /* ------------------------------------------------------------------------
     Mobile navigation overlay
     ------------------------------------------------------------------------ */
  var burger = $('#burger');
  var mobileNav = $('#navMobile');
  var mobileClose = $('#navClose');

  function setMobileNav(open) {
    if (!mobileNav) { return; }
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    if (burger) { burger.setAttribute('aria-expanded', String(open)); }
  }

  if (burger) {
    burger.addEventListener('click', function () { setMobileNav(true); });
  }
  if (mobileClose) {
    mobileClose.addEventListener('click', function () { setMobileNav(false); });
  }
  if (mobileNav) {
    $all('a', mobileNav).forEach(function (link) {
      link.addEventListener('click', function () { setMobileNav(false); });
    });
  }

  /* ------------------------------------------------------------------------
     Nav state — active link tracking + light-on-red flip over the contact
     (`past-hero` ink flip is handled inside the RAF scroll loop above)
     ------------------------------------------------------------------------ */
  var topnav = $('#topnav');
  var contactSection = $('#contact');

  if (topnav && contactSection && 'IntersectionObserver' in win) {
    var navFlip = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        topnav.classList.toggle('red', entry.isIntersecting);
      });
    }, { rootMargin: '-12% 0px -70% 0px' });
    navFlip.observe(contactSection);
  }

  var navLinks = $all('.topnav__link');

  if (navLinks.length && 'IntersectionObserver' in win) {
    var linkSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = '#' + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px' });

    ['services', 'work', 'about', 'contact'].forEach(function (id) {
      var section = doc.getElementById(id);
      if (section) { linkSpy.observe(section); }
    });
  }
})();
