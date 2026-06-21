/* ==========================================================================
   basement.studio — sample recreation script
   Implements: BSMNT-DOS boot loader, 15-frame pixel-mask sweep, hide-on-scroll
   nav, mobile menu, Web Audio ambience toggle, canvas wireframe hero scene,
   scroll reveals (IntersectionObserver + optional GSAP intro), Lenis smooth
   scroll, retro contact dialog with validation, newsletter stub.
   ========================================================================== */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var body = document.body;
  docEl.classList.add('js');

  var REDUCE_MOTION = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ------------------------------------------------------------------
     1. BSMNT-DOS boot loader
     ------------------------------------------------------------------ */
  var loader = $('#dos-loader');
  var booted = false;

  function finishBoot() {
    if (booted) return;
    booted = true;
    if (loader) {
      loader.classList.add('done');
      window.setTimeout(function () {
        if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
      }, 500);
    }
    playMaskSweep();
    runHeroIntro();
  }

  var t0 = Date.now();
  if (document.readyState === 'complete') {
    window.setTimeout(finishBoot, Math.max(0, 1050 - (Date.now() - t0)));
  } else {
    window.addEventListener('load', function () {
      window.setTimeout(finishBoot, Math.max(0, 1050 - (Date.now() - t0)));
    });
  }
  window.setTimeout(finishBoot, 3500); // safety net

  /* ------------------------------------------------------------------
     2. Pixel mask sweep — builds a 15-frame SVG sprite at runtime and
        animates mask-position with steps(), mirroring the original's
        data-flip route transition.
     ------------------------------------------------------------------ */
  function buildMaskSprite() {
    var frames = 15;
    var fw = 320;
    var h = 320;
    var rects = '';
    for (var i = 0; i < frames; i++) {
      var x0 = i * fw;
      var cov = Math.round(fw * (frames - i) / frames);
      if (cov > 0) {
        rects += '<rect x="' + x0 + '" y="0" width="' + cov + '" height="' + h + '"/>';
      }
      if (cov < fw && i > 0 && i < frames - 1) {
        var lead = fw - cov;
        var bw1 = Math.min(40, lead);
        var bh1 = 90 + ((i * 53) % 130);
        rects += '<rect x="' + (x0 + cov) + '" y="0" width="' + bw1 + '" height="' + bh1 + '"/>';
        var bw2 = lead - bw1 - 8;
        if (bw2 > 6) {
          var bh2 = 60 + ((i * 37) % 110);
          rects += '<rect x="' + (x0 + cov + bw1 + 8) + '" y="' + (h - bh2) +
                   '" width="' + bw2 + '" height="' + bh2 + '"/>';
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (frames * fw) + ' ' + h +
           '" preserveAspectRatio="none">' + rects + '</svg>';
  }

  function playMaskSweep() {
    if (REDUCE_MOTION) return;
    var container = $('.layout-container');
    if (!container || docEl.getAttribute('data-flip') === 'true') return;
    try {
      var svg = buildMaskSprite();
      var url = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
      docEl.style.setProperty('--mask-url', url);
      // double rAF so the hidden start position is committed before animating
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          docEl.setAttribute('data-flip', 'true');
          window.setTimeout(function () {
            docEl.setAttribute('data-flip', 'false');
          }, 800);
        });
      });
    } catch (err) {
      docEl.setAttribute('data-flip', 'false');
    }
  }

  /* ------------------------------------------------------------------
     3. Lenis smooth scrolling (CDN library, used when available)
     ------------------------------------------------------------------ */
  var lenis = null;
  if (window.Lenis && !REDUCE_MOTION) {
    try {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      var rafLoop = function (time) {
        if (lenis) lenis.raf(time);
        window.requestAnimationFrame(rafLoop);
      };
      window.requestAnimationFrame(rafLoop);
    } catch (err) {
      lenis = null;
    }
  }

  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -40 });
    } else {
      target.scrollIntoView({
        behavior: REDUCE_MOTION ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  $all('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      event.preventDefault();
      closeMenu();
      scrollToTarget(target);
    });
  });

  /* ------------------------------------------------------------------
     4. Hide-on-scroll navigation
     ------------------------------------------------------------------ */
  var nav = $('#site-nav');
  var lastScrollY = window.pageYOffset || 0;

  window.addEventListener('scroll', function () {
    var y = window.pageYOffset || 0;
    if (!nav) return;
    if (y > lastScrollY + 6 && y > 120 && !body.classList.contains('menu-open')) {
      nav.classList.add('nav-hidden');
    } else if (y < lastScrollY - 6 || y <= 120) {
      nav.classList.remove('nav-hidden');
    }
    lastScrollY = y;
  }, { passive: true });

  /* ------------------------------------------------------------------
     5. Mobile menu
     ------------------------------------------------------------------ */
  var menuToggle = $('#menu-toggle');
  var mobileMenu = $('#mobile-menu');

  function closeMenu() {
    body.classList.remove('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var open = body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }
  if (mobileMenu) {
    $all('a', mobileMenu).forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ------------------------------------------------------------------
     6. Web Audio ambience toggle (music channel stand-in)
     ------------------------------------------------------------------ */
  var musicToggle = $('#music-toggle');
  var audioCtx = null;
  var masterGain = null;
  var liveNodes = [];
  var musicPlaying = false;

  function buildAmbience(ctx, out) {
    var nodes = [];
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;
    filter.Q.value = 0.8;
    filter.connect(out);

    [55, 55.7, 110.3].forEach(function (freq, index) {
      var osc = ctx.createOscillator();
      osc.type = index === 2 ? 'sine' : 'sawtooth';
      osc.frequency.value = freq;
      var gain = ctx.createGain();
      gain.gain.value = index === 2 ? 0.018 : 0.035;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      nodes.push(osc);
    });

    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    nodes.push(lfo);

    return nodes;
  }

  function setMusic(on) {
    if (!musicToggle) return;
    if (on) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('no webaudio');
        if (!audioCtx) {
          audioCtx = new AC();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = 0;
          masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        if (liveNodes.length === 0) liveNodes = buildAmbience(audioCtx, masterGain);
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.8);
        musicPlaying = true;
      } catch (err) {
        musicPlaying = false;
      }
    } else if (audioCtx && masterGain) {
      try {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.4);
        window.setTimeout(function () {
          liveNodes.forEach(function (node) {
            try { node.stop(); } catch (e) { /* already stopped */ }
          });
          liveNodes = [];
        }, 500);
        musicPlaying = false;
      } catch (err) {
        musicPlaying = false;
      }
    }
    musicToggle.classList.toggle('is-playing', musicPlaying);
    musicToggle.setAttribute('aria-pressed', String(musicPlaying));
    musicToggle.setAttribute('aria-label', musicPlaying ? 'Turn music off' : 'Turn music on');
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', function () { setMusic(!musicPlaying); });
  }

  /* ------------------------------------------------------------------
     7. Canvas hero scene — wireframe office: perspective floor grid,
        rotating wireframe block, rain streaks, orange godray beam.
     ------------------------------------------------------------------ */
  (function initScene() {
    var canvas = $('#scene-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, dpr = 1;
    var pointer = { x: 0.5, y: 0.5 };
    var rain = [];
    var angleA = 0.4, angleB = 0.8;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < 46; i++) {
      rain.push({
        x: Math.random(),
        y: Math.random(),
        len: 0.02 + Math.random() * 0.05,
        speed: 0.12 + Math.random() * 0.22
      });
    }

    function drawCube(cx, cy, size, rotY, rotX, stroke, lineWidth) {
      var verts = [];
      var corners = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
      ];
      var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      for (var v = 0; v < 8; v++) {
        var c = corners[v];
        var x = c[0] * size, y = c[1] * size, z = c[2] * size;
        var x1 = x * cosY - z * sinY;
        var z1 = x * sinY + z * cosY;
        var y1 = y * cosX - z1 * sinX;
        var z2 = y * sinX + z1 * cosX;
        var depth = 3 / (3 + z2 / size);
        verts.push([cx + x1 * depth, cy + y1 * depth]);
      }
      var edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
      ];
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      edges.forEach(function (e) {
        ctx.moveTo(verts[e[0]][0], verts[e[0]][1]);
        ctx.lineTo(verts[e[1]][0], verts[e[1]][1]);
      });
      ctx.stroke();
    }

    function drawFrame(time) {
      var t = time / 1000;
      var horizon = H * (0.44 + (pointer.y - 0.5) * 0.04);
      var vpX = W * (0.5 + (pointer.x - 0.5) * 0.07);

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);

      // faint glow above horizon
      var glow = ctx.createRadialGradient(vpX, horizon, 10, vpX, horizon, W * 0.45);
      glow.addColorStop(0, 'rgba(230,230,230,0.09)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // orange godray shaft from top-left
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.moveTo(-W * 0.05, 0);
      ctx.lineTo(W * 0.34, 0);
      ctx.lineTo(vpX + W * 0.06, horizon + H * 0.16);
      ctx.lineTo(vpX - W * 0.18, horizon + H * 0.2);
      ctx.closePath();
      var rayGrad = ctx.createLinearGradient(0, 0, vpX, horizon + H * 0.2);
      rayGrad.addColorStop(0, 'rgba(255,77,0,0.10)');
      rayGrad.addColorStop(1, 'rgba(255,77,0,0)');
      ctx.fillStyle = rayGrad;
      ctx.fill();
      ctx.restore();

      // perspective floor grid
      ctx.strokeStyle = 'rgba(230,230,230,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var lane = -11; lane <= 11; lane++) {
        var spread = (lane / 11) * W * 1.25;
        ctx.moveTo(vpX + spread * 0.06, horizon);
        ctx.lineTo(vpX + spread, H);
      }
      ctx.stroke();

      ctx.beginPath();
      var rows = 9;
      for (var r = 0; r < rows; r++) {
        var p = ((r / rows) + (t * 0.05) % (1 / rows)) % 1;
        var rowY = horizon + (H - horizon) * Math.pow(p, 2.1);
        ctx.moveTo(0, rowY);
        ctx.lineTo(W, rowY);
      }
      ctx.stroke();

      // ceiling grid hint
      ctx.strokeStyle = 'rgba(230,230,230,0.06)';
      ctx.beginPath();
      for (var c2 = 1; c2 <= 4; c2++) {
        var q = c2 / 5;
        var ceilY = horizon - (horizon) * Math.pow(q, 1.7);
        ctx.moveTo(0, ceilY);
        ctx.lineTo(W, ceilY);
      }
      ctx.stroke();

      // rotating wireframe "office block"
      angleA += 0.0032;
      angleB += 0.0011;
      drawCube(
        vpX + W * 0.22,
        horizon - H * 0.13 + Math.sin(t * 0.7) * 8,
        Math.min(W, H) * 0.075,
        angleA, angleB,
        'rgba(230,230,230,0.55)', 1
      );
      drawCube(
        vpX - W * 0.26,
        horizon - H * 0.05 + Math.cos(t * 0.6) * 6,
        Math.min(W, H) * 0.045,
        -angleA * 0.8, angleB * 1.4,
        'rgba(255,77,0,0.5)', 1
      );

      // bouncing basketball accent
      var ballT = (t * 0.9) % 1;
      var bounce = Math.abs(Math.sin(ballT * Math.PI));
      var ballY = H - 14 - bounce * H * 0.16;
      var ballX = vpX + W * 0.3 - ballT * W * 0.42;
      ctx.fillStyle = 'rgba(255,77,0,0.85)';
      ctx.beginPath();
      ctx.arc(ballX, ballY, 6, 0, Math.PI * 2);
      ctx.fill();

      // rain streaks
      ctx.strokeStyle = 'rgba(230,230,230,0.20)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var d = 0; d < rain.length; d++) {
        var drop = rain[d];
        drop.y += drop.speed / 60;
        if (drop.y > 1.05) { drop.y = -0.05; drop.x = Math.random(); }
        var dx = drop.x * W;
        var dy = drop.y * H;
        ctx.moveTo(dx, dy);
        ctx.lineTo(dx - 2, dy + drop.len * H);
      }
      ctx.stroke();

      // vignette
      var vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.32, W / 2, H / 2, Math.max(W, H) * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.55)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    if (REDUCE_MOTION) {
      drawFrame(4000);
      return;
    }

    window.addEventListener('pointermove', function (event) {
      pointer.x = event.clientX / Math.max(1, window.innerWidth);
      pointer.y = event.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    var lastTime = 0;
    (function loop(now) {
      if (!lastTime) lastTime = now || 0;
      drawFrame(now || 0);
      window.requestAnimationFrame(loop);
    })(0);
  })();

  /* ------------------------------------------------------------------
     8. Scroll reveals (IntersectionObserver) + optional GSAP hero intro
     ------------------------------------------------------------------ */
  var revealEls = $all('[data-reveal]');
  var hasGsap = typeof window.gsap !== 'undefined';

  var ioList = [];
  revealEls.forEach(function (el) {
    var inHero = el.closest && el.closest('.hero-copy');
    if (!(hasGsap && inHero && !REDUCE_MOTION)) ioList.push(el);
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    ioList.forEach(function (el) { observer.observe(el); });
  } else {
    ioList.forEach(function (el) { el.classList.add('revealed'); });
  }

  function runHeroIntro() {
    if (!hasGsap || REDUCE_MOTION) {
      $all('.hero-copy [data-reveal]').forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }
    var els = $all('.hero-copy [data-reveal]');
    if (!els.length) return;
    els.forEach(function (el) { el.classList.remove('revealed'); });
    window.gsap.set(els, { autoAlpha: 0, y: 28 });
    window.gsap.to(els, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      delay: 0.15,
      ease: 'power3.out',
      overwrite: true
    });
  }

  /* ------------------------------------------------------------------
     9. Randomised crossfade delays on client cells (mobile cycle)
     ------------------------------------------------------------------ */
  $all('.client-cell').forEach(function (cell, index) {
    var delay = (((23 * index + 17) % 31) * 1.5) % 16;
    cell.style.setProperty('--anim-delay', delay.toFixed(2) + 's');
  });

  /* ------------------------------------------------------------------
     10. Retro OS contact dialog
     ------------------------------------------------------------------ */
  var dialog = $('#contact-dialog');
  var backdrop = $('#dialog-backdrop');
  var openTriggers = ['#nav-contact'].map(function (sel) { return $(sel); });
  var closeBtn = $('#dialog-close');
  var form = $('#contact-form');
  var nameInput = $('#cf-name');
  var emailInput = $('#cf-email');
  var messageInput = $('#cf-message');
  var emailError = $('#email-error');
  var messageError = $('#message-error');
  var submitBtn = $('#dialog-submit');
  var dialogHint = $('.dialog-hint');
  var lastFocused = null;

  function dialogIsOpen() { return dialog && !dialog.hidden; }

  function openDialog(trigger) {
    if (!dialog) return;
    lastFocused = trigger || document.activeElement;
    dialog.hidden = false;
    if (backdrop) backdrop.classList.add('open');
    body.style.overflow = 'hidden';
    body.classList.add('dialog-open');
    if (nav) nav.classList.remove('nav-hidden');
    closeMenu();
    if (lenis) lenis.stop();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        dialog.classList.add('open');
      });
    });
    window.setTimeout(function () {
      if (emailInput) emailInput.focus();
    }, 320);
  }

  function closeDialog() {
    if (!dialog || dialog.hidden) return;
    dialog.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    body.style.overflow = '';
    body.classList.remove('dialog-open');
    if (lenis) lenis.start();
    window.setTimeout(function () { dialog.hidden = true; }, 300);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  openTriggers.forEach(function (trigger) {
    if (trigger) trigger.addEventListener('click', function () { openDialog(trigger); });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeDialog);
  if (backdrop) backdrop.addEventListener('click', closeDialog);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (dialogIsOpen()) closeDialog();
      closeMenu();
    }
  });

  function validateField(input, errorEl, predicate, message) {
    if (!input) return false;
    var ok = predicate(input.value.trim());
    if (errorEl) errorEl.textContent = ok ? '' : message;
    return ok;
  }

  function refreshSubmitState() {
    if (!submitBtn) return;
    var emailOk = validateField(emailInput, emailError,
      function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); },
      'NEEDS A REAL ADDRESS');
    var msgOk = validateField(messageInput, messageError,
      function (v) { return v.length > 0; },
      'CANNOT BE EMPTY');
    submitBtn.disabled = !(emailOk && msgOk);
  }

  [emailInput, messageInput].forEach(function (input) {
    if (input) input.addEventListener('input', refreshSubmitState);
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      refreshSubmitState();
      if (submitBtn && submitBtn.disabled) return;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'SENDING…';
      }
      window.setTimeout(function () {
        if (dialogHint) dialogHint.textContent = '> TRANSMISSION RECEIVED — TALK SOON_';
        if (form && typeof form.reset === 'function') form.reset();
        if (submitBtn) {
          submitBtn.textContent = 'SEND MESSAGE →';
          refreshSubmitState();
        }
      }, 900);
    });
  }

  /* ------------------------------------------------------------------
     11. Newsletter stub
     ------------------------------------------------------------------ */
  var newsletterForm = $('#newsletter-form');
  var newsletterEmail = $('#newsletter-email');
  var newsletterStatus = $('#newsletter-status');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!newsletterStatus) return;
      var value = newsletterEmail ? newsletterEmail.value.trim() : '';
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      newsletterStatus.classList.toggle('error', !valid);
      newsletterStatus.textContent = valid
        ? '> SIGNAL LOCKED — SEE YOU IN THE INBOX'
        : '> THAT ADDRESS DOESN\'T PARSE — TRY AGAIN';
      if (valid && newsletterEmail) newsletterEmail.value = '';
    });
  }

})();
