/* ==========================================================================
   Monks design study rebuild — behaviour layer
   Mirrors the source runtime conventions described in websites/media-monks/
   design.md: a1-outline word reveal, n1-navigation scroll behaviour,
   o22-monk-quote-video expand, m23-progress-button ring, c20-deep-dive
   overlay and the cl-o0-multi-step-form flow. No frameworks, plain ES2019.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var formatTime = function (seconds) {
    var s = Math.max(0, Math.floor(seconds));
    return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
  };

  /* ------------------------------------------------------------------
     1. a1-outline — per-word text reveal
     ------------------------------------------------------------------ */
  function splitWords(el) {
    var text = el.textContent.trim();
    var words = text.split(/\s+/);
    el.textContent = '';
    el.setAttribute('aria-label', text);
    words.forEach(function (word, i) {
      var outer = document.createElement('span');
      outer.className = 'w';
      outer.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span');
      inner.className = 'wi';
      inner.style.setProperty('--i', i);
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
    });
  }

  $$('[data-split]').forEach(splitWords);

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('[data-split], .rise').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------
     2. Shared canvas helpers + animation driver
     ------------------------------------------------------------------ */
  var loops = [];
  var ticking = false;

  function fitCanvas(canvas) {
    var rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(rect.width * dpr);
    var h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: rect.width, h: rect.height };
  }

  function registerLoop(el, drawFn) {
    var state = { el: el, drawFn: drawFn, visible: false };
    loops.push(state);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          state.visible = entry.isIntersecting;
        });
      }, { threshold: 0.05 });
      io.observe(el);
    } else {
      state.visible = true;
    }
    return state;
  }

  function frame(now) {
    ticking = false;
    for (var i = 0; i < loops.length; i++) {
      var loop = loops[i];
      if (!loop.el.isConnected) continue;
      if (!loop.visible && !loop.forceOnce) continue;
      loop.forceOnce = false;
      var isCanvas = loop.el.tagName === 'CANVAS';
      var size = isCanvas ? fitCanvas(loop.el) : null;
      if (isCanvas && !size) continue;
      if (isCanvas) {
        loop.drawFn(size.ctx, size.w, size.h, now);
      } else {
        loop.drawFn(null, 0, 0, now);
      }
    }
    if (!reduceMotion) requestRaf();
  }

  function requestRaf() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(frame);
    }
  }

  window.addEventListener('resize', function () {
    loops.forEach(function (l) { l.forceOnce = true; });
    requestRaf();
  });

  /* ------------------------------------------------------------------
     3. Hero ribbons (stand-in for the muted autoplay idle video)
     ------------------------------------------------------------------ */
  var heroCanvas = $('#hero-canvas');

  if (heroCanvas) {
    registerLoop(heroCanvas, function (ctx, w, h, now) {
      var t = reduceMotion ? 0 : now * 0.00035;
      ctx.clearRect(0, 0, w, h);

      var grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#F1EFEB');
      grad.addColorStop(1, '#E2DFD9');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      var ribbons = 7;
      for (var i = 0; i < ribbons; i++) {
        var phase = i * 1.7;
        var amp = h * (0.06 + 0.018 * i);
        var baseY = h * (0.22 + 0.09 * i);
        var accent = i % 3 === 2;

        ctx.beginPath();
        for (var x = 0; x <= w; x += 8) {
          var p = x / w;
          var y = baseY
            + Math.sin(p * 6.2 + t * 5 + phase) * amp
            + Math.sin(p * 13.5 - t * 3.4 + phase) * amp * 0.35;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = accent
          ? 'rgba(40, 97, 197, 0.55)'
          : 'rgba(25, 23, 21, ' + (0.16 + 0.05 * (i % 4)) + ')';
        ctx.lineWidth = accent ? 1.6 : 1.2;
        ctx.stroke();
      }

      var dotX = w * (0.5 + Math.sin(t * 2.6) * 0.34);
      var dotY = h * (0.5 + Math.cos(t * 1.9) * 0.26);
      ctx.beginPath();
      ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#2861C5';
      ctx.fill();
    }).forceOnce = true;
    requestRaf();
  }

  /* ------------------------------------------------------------------
     4. Newsletter constellation (stand-in for newsletter.lottie)
     ------------------------------------------------------------------ */
  var newsCanvas = $('#news-canvas');

  if (newsCanvas) {
    var nodes = [];
    for (var n = 0; n < 26; n++) {
      nodes.push({
        x: Math.random(), y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00022,
        vy: (Math.random() - 0.5) * 0.00022,
        accent: n % 6 === 0,
        r: 1.6 + Math.random() * 2.4
      });
    }

    registerLoop(newsCanvas, function (ctx, w, h, now) {
      ctx.clearRect(0, 0, w, h);

      if (!reduceMotion) {
        nodes.forEach(function (p) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0.03 || p.x > 0.97) p.vx *= -1;
          if (p.y < 0.03 || p.y > 0.97) p.vy *= -1;
        });
      }

      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var dx = (nodes[a].x - nodes[b].x) * w;
          var dy = (nodes[a].y - nodes[b].y) * h;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < w * 0.24) {
            ctx.beginPath();
            ctx.moveTo(nodes[a].x * w, nodes[a].y * h);
            ctx.lineTo(nodes[b].x * w, nodes[b].y * h);
            ctx.strokeStyle = 'rgba(45, 45, 45, ' + (0.32 * (1 - dist / (w * 0.24))) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      nodes.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent ? '#2861C5' : '#191715';
        ctx.fill();
      });
    }).forceOnce = true;
    requestRaf();
  }

  /* ------------------------------------------------------------------
     5. Monk-quote orb — playback clock, progress ring, expand modal
     ------------------------------------------------------------------ */
  var DURATION_MS = 24000;
  var quoteRoot = $('[data-component="o22-monk-quote-video"]');

  if (quoteRoot) {
    var orbCanvas = $('#orb-canvas');
    var videoMask = $('.video-mask', quoteRoot);
    var progressBtn = $('[data-component="m23-progress-button"]');
    var timeCircle = $('.progress .time', progressBtn || document);
    var tcCurrent = $('#tc-current');
    var tcTotal = $('#tc-total');
    var playing = !reduceMotion;
    var playhead = 0;
    var lastTick = null;

    if (tcTotal) tcTotal.textContent = formatTime(DURATION_MS / 1000);

    registerLoop(orbCanvas, function (ctx, w, h) {
      var t = playhead / 1000;
      var cx = w / 2;
      var cy = h / 2;
      var radius = Math.min(w, h) * 0.46;

      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createRadialGradient(cx, cy * 0.8, radius * 0.1, cx, cy, radius);
      bg.addColorStop(0, '#2B2724');
      bg.addColorStop(1, '#191715');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      var rings = [
        { r: radius * 0.94, dash: [2, 9], speed: 0.12, width: 1 },
        { r: radius * 0.74, dash: [14, 10], speed: -0.08, width: 1.4 },
        { r: radius * 0.52, dash: [3, 5], speed: 0.18, width: 1 }
      ];

      rings.forEach(function (ring, i) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * ring.speed * Math.PI * 2);
        ctx.setLineDash(ring.dash);
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(234, 232, 228, 0.5)';
        ctx.lineWidth = ring.width;
        ctx.stroke();
        ctx.restore();

        var angle = t * ring.speed * Math.PI * 2 + i * 2.1;
        var px = cx + Math.cos(angle) * ring.r;
        var py = cy + Math.sin(angle) * ring.r;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = i === 1 ? '#2861C5' : '#EAE8E4';
        ctx.fill();
      });

      var pulse = 6 + Math.sin(t * Math.PI * 2) * 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#EAE8E4';
      ctx.fill();
    }).forceOnce = true;
    requestRaf();

    function setPlaying(next) {
      playing = next;
      if (playing) lastTick = null;
      if (progressBtn) {
        progressBtn.classList.toggle('is-paused', !playing);
        progressBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        progressBtn.setAttribute('aria-label',
          (playing ? 'Pause' : 'Play') + ' the background loop');
      }
      if (playing) requestRaf();
    }

    function tickPlayback() {
      if (playing && !reduceMotion) {
        var now = performance.now();
        if (lastTick !== null) {
          playhead = (playhead + (now - lastTick)) % DURATION_MS;
        }
        lastTick = now;
      } else {
        lastTick = null;
      }
      var progress = playhead / DURATION_MS;
      if (timeCircle) timeCircle.style.strokeDashoffset = String(100 - progress * 100);
      if (tcCurrent) tcCurrent.textContent = formatTime(playhead / 1000);
    }

    // Hook playback ticks into the global frame pass.
    loops.push({
      el: quoteRoot, visible: true, forceOnce: false,
      drawFn: tickPlayback
    });

    if (progressBtn) {
      progressBtn.addEventListener('click', function () {
        setPlaying(!playing);
      });
    }

    function setFullVideo(on) {
      quoteRoot.classList.toggle('is-full-video', on);
      videoMask.setAttribute('aria-expanded', on ? 'true' : 'false');
    }

    if (videoMask) {
      videoMask.addEventListener('click', function () {
        setFullVideo(!quoteRoot.classList.contains('is-full-video'));
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && quoteRoot.classList.contains('is-full-video')) {
        setFullVideo(false);
      }
    });

    document.addEventListener('click', function (e) {
      if (quoteRoot.classList.contains('is-full-video')
          && !quoteRoot.contains(e.target)) {
        setFullVideo(false);
      }
    });

    setPlaying(true);
  }

  /* ------------------------------------------------------------------
     6. n1-navigation — hide on scroll down, invert over dark sections
     ------------------------------------------------------------------ */
  var nav = $('[data-component="n1-navigation"]');
  var navToggle = $('.nav-toggle');
  var darkSections = $$('.theme-dark');
  var lastY = window.scrollY;

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $$('.nav-link', nav).forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function updateNav() {
    var y = window.scrollY;

    if (nav) {
      var nearTop = y < 140;
      var goingDown = y > lastY + 4;
      var goingUp = y < lastY - 4;

      if (!nearTop && goingDown && !(navToggle && navToggle.getAttribute('aria-expanded') === 'true')) {
        nav.classList.add('is-hidden');
      } else if (goingUp || nearTop) {
        nav.classList.remove('is-hidden');
      }

      var navBottom = 80;
      var overDark = false;
      for (var i = 0; i < darkSections.length; i++) {
        var rect = darkSections[i].getBoundingClientRect();
        if (rect.top <= navBottom && rect.bottom >= 0) {
          overDark = true;
          break;
        }
      }
      nav.classList.toggle('is-negative', overDark);
    }

    lastY = y;
  }

  /* ------------------------------------------------------------------
     7. Scroll-driven work (single passive listener)
     ------------------------------------------------------------------ */
  var scrollScheduled = false;

  function onScroll() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    window.requestAnimationFrame(function () {
      scrollScheduled = false;
      updateNav();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  updateNav();

  /* ------------------------------------------------------------------
     8. Hero monk-logo entrance: trace the stroke, then fill
     ------------------------------------------------------------------ */
  var logoStage = $('.monk-logo-stage');

  if (logoStage && !reduceMotion) {
    window.setTimeout(function () {
      logoStage.classList.add('is-entered');
      window.setTimeout(function () {
        logoStage.classList.add('is-filled');
      }, 1500);
    }, 350);
  } else if (logoStage) {
    logoStage.classList.add('is-entered', 'is-filled');
  }

  /* ------------------------------------------------------------------
     9. m19-tag filters over the work grid
     ------------------------------------------------------------------ */
  var filterChips = $$('.tag-list .m19-tag[data-filter]');
  var tiles = $$('#work-grid .work-tile');
  var countValue = $('#tag-count-value');

  function applyFilter(filter) {
    var visible = 0;
    tiles.forEach(function (tile) {
      var tags = (tile.getAttribute('data-tags') || '').split(/\s+/);
      var match = filter === 'all' || tags.indexOf(filter) !== -1;
      tile.classList.toggle('is-filtered-out', !match);
      if (match) visible++;
    });
    if (countValue) countValue.textContent = String(visible);
  }

  filterChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filterChips.forEach(function (other) {
        other.classList.toggle('is-selected', other === chip);
        other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
      });
      applyFilter(chip.getAttribute('data-filter'));
    });
  });

  /* ------------------------------------------------------------------
     10. c20-deep-dive case-study overlay
     ------------------------------------------------------------------ */
  var deepDive = $('#deep-dive');
  var ddTitle = $('#dd-title');
  var ddTag = $('#dd-tag');
  var ddDesc = $('#dd-desc');
  var ddClose = $('.dd-close');
  var lastFocused = null;
  var spinnerTimer = null;

  if (deepDive) {
    var spinner = document.createElement('div');
    spinner.className = 'spinner';
    spinner.setAttribute('aria-hidden', 'true');
    deepDive.appendChild(spinner);
  }

  function lockScroll(lock) {
    document.body.classList.toggle('scroll-locked', lock);
  }

  function openDeepDive(trigger) {
    if (!deepDive) return;
    lastFocused = trigger;
    if (ddTag) ddTag.textContent = trigger.getAttribute('data-tile-tag') || 'Case study';
    if (ddTitle) ddTitle.textContent = trigger.getAttribute('data-tile-title') || 'Case study';
    if (ddDesc) ddDesc.textContent = trigger.getAttribute('data-tile-desc') || '';

    deepDive.hidden = false;
    deepDive.classList.add('show-spinner');

    window.requestAnimationFrame(function () {
      deepDive.classList.add('is-open');
    });

    lockScroll(true);

    spinnerTimer = window.setTimeout(function () {
      deepDive.classList.remove('show-spinner');
      if (ddClose) ddClose.focus();
    }, 550);
  }

  function closeDeepDive() {
    if (!deepDive || deepDive.hidden) return;
    window.clearTimeout(spinnerTimer);
    deepDive.classList.remove('is-open', 'show-spinner');
    lockScroll(false);
    window.setTimeout(function () {
      deepDive.hidden = true;
    }, reduceMotion ? 0 : 320);
    if (lastFocused) lastFocused.focus();
  }

  if (deepDive) {
    deepDive.addEventListener('click', function (e) {
      if (e.target.closest('[data-dd-close]')) closeDeepDive();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDeepDive();
    });
  }

  $$('[data-deep-dive]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openDeepDive(trigger);
    });
  });

  /* ------------------------------------------------------------------
     11. cl-o0-multi-step-form — newsletter flow
     ------------------------------------------------------------------ */
  var form = $('#newsletter-form');

  if (form) {
    var emailField = $('.input-field[data-component]', form) || $('.input-field', form);
    var emailInput = $('#news-email');
    var emailHint = $('[data-component="a3-validation-hint"]', form);
    var interestHint = $('[data-hint-interest]', form);
    var status = $('.form-status', form);
    var panel1 = $('[data-step-panel="1"]', form);
    var panel2 = $('[data-step-panel="2"]', form);
    var dot1 = $('[data-step-dot="1"]', form);
    var dot2 = $('[data-step-dot="2"]', form);
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput && emailField) {
      var syncLabel = function () {
        emailField.classList.toggle('has-value', emailInput.value.trim() !== '');
      };
      emailInput.addEventListener('focus', function () {
        emailField.classList.add('has-focus');
      });
      emailInput.addEventListener('blur', function () {
        emailField.classList.remove('has-focus');
      });
      emailInput.addEventListener('input', function () {
        syncLabel();
        clearError();
      });
      syncLabel();
    }

    function showError(message) {
      if (!emailHint) return;
      emailHint.textContent = message;
      emailHint.hidden = false;
      if (emailField) emailField.classList.add('has-error');
    }

    function clearError() {
      if (!emailHint) return;
      emailHint.hidden = true;
      emailHint.textContent = '';
      if (emailField) emailField.classList.remove('has-error');
    }

    function goToStep(step) {
      panel1.hidden = step !== 1;
      panel2.hidden = step !== 2;
      dot1.classList.toggle('is-active', step === 1);
      dot2.classList.toggle('is-active', step === 2);
      var target = step === 1 ? emailInput : $('[data-interest]', form);
      if (target) target.focus();
    }

    var nextBtn = $('[data-step-next]', form);
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var value = emailInput ? emailInput.value.trim() : '';
        if (value === '') {
          showError('Please enter your email address.');
          return;
        }
        if (!EMAIL_RE.test(value)) {
          showError('That address does not look right yet.');
          return;
        }
        clearError();
        goToStep(2);
      });
    }

    var backBtn = $('[data-step-back]', form);
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        goToStep(1);
      });
    }

    var interestChips = $$('[data-interest]', form);

    function selectedInterests() {
      return interestChips.filter(function (chip) {
        return chip.getAttribute('aria-pressed') === 'true';
      });
    }

    interestChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var isSelected = chip.getAttribute('aria-pressed') === 'true';
        if (!isSelected && selectedInterests().length >= 3) {
          if (interestHint) {
            interestHint.textContent = 'Three picks maximum — untick one first.';
            interestHint.hidden = false;
          }
          return;
        }
        chip.setAttribute('aria-pressed', isSelected ? 'false' : 'true');
        chip.classList.toggle('is-selected', !isSelected);
        if (interestHint) interestHint.hidden = true;
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (selectedInterests().length === 0) {
        if (interestHint) {
          interestHint.textContent = 'Choose at least one topic.';
          interestHint.hidden = false;
        }
        return;
      }
      if (status) {
        status.textContent = 'Thanks for signing up — sample form, nothing was sent.';
        status.hidden = false;
      }
      panel1.hidden = true;
      panel2.hidden = true;
      dot1.classList.add('is-active');
      dot2.classList.add('is-active');
    });
  }

  /* ------------------------------------------------------------------
     12. Footer year + final paint pass
     ------------------------------------------------------------------ */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Paint hero-visible reveals once the fonts have settled.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      requestRaf();
    })['catch'](function () { /* font loading is best-effort */ });
  }
})();
