(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var formatTime = function (sec) {
    sec = Math.max(0, Math.round(sec));
    return pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60);
  };

  var yearEl = $('[data-copyright-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var takeover = $('[data-takeover]');
  if (takeover) {
    var killTakeover = function () {
      takeover.classList.add('is-done');
      window.setTimeout(function () {
        if (takeover && takeover.parentNode) takeover.parentNode.removeChild(takeover);
      }, reduceMotion ? 40 : 420);
    };
    if (reduceMotion) {
      killTakeover();
    } else {
      var mask = $('[data-takeover-mask]', takeover);
      if (mask) mask.addEventListener('animationend', killTakeover, { once: true });
      window.setTimeout(killTakeover, 2400);
    }
  }

  var header = $('#site-header');
  var hero = $('.home-intro');
  var syncHeader = function () {
    if (!header || !hero) return;
    var limit = hero.offsetHeight * 0.55;
    header.setAttribute('data-transparent', window.scrollY < limit ? 'true' : 'false');
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('resize', syncHeader);
  syncHeader();

  var menu = $('#site-menu');
  var menuButton = $('[data-menu-button]');
  var lastMenuTrigger = null;

  var openMenu = function () {
    if (!menu) return;
    menu.setAttribute('data-is-open', 'true');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('u-lock');
    lastMenuTrigger = document.activeElement;
    window.setTimeout(function () {
      var closer = $('.menu__close', menu);
      if (closer) closer.focus();
    }, reduceMotion ? 30 : 480);
  };
  var closeMenu = function () {
    if (!menu) return;
    menu.setAttribute('data-is-open', 'false');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('u-lock');
    if (lastMenuTrigger && typeof lastMenuTrigger.focus === 'function') lastMenuTrigger.focus();
  };
  var toggleMenu = function () {
    if (!menu) return;
    if (menu.getAttribute('data-is-open') === 'true') closeMenu();
    else openMenu();
  };

  if (menuButton) menuButton.addEventListener('click', toggleMenu);
  if (menu) {
    $$('[data-menu-close]', menu).forEach(function (el) {
      el.addEventListener('click', closeMenu);
    });
    $$('.menu__link', menu).forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menu && menu.getAttribute('data-is-open') === 'true') closeMenu();
  });

  var revealEls = $$('.reveal-fade, .reveal-mask');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-inview'); });
  }

  var cursors = [];
  var cursorLoopRunning = false;
  var cursorTick = function () {
    var anyVisible = false;
    cursors.forEach(function (c) {
      if (c.visible) {
        anyVisible = true;
        c.x = lerp(c.x, c.tx, 0.22);
        c.y = lerp(c.y, c.ty, 0.22);
        c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px,0)';
      }
    });
    if (anyVisible) {
      window.requestAnimationFrame(cursorTick);
    } else {
      cursorLoopRunning = false;
    }
  };
  var startCursorLoop = function () {
    if (!cursorLoopRunning) {
      cursorLoopRunning = true;
      window.requestAnimationFrame(cursorTick);
    }
  };

  function FollowCursor(zone, cursorEl) {
    this.zone = zone;
    this.el = cursorEl;
    this.x = -200; this.y = -200; this.tx = -200; this.ty = -200;
    this.visible = false;
    var self = this;
    if (!finePointer || !zone || !cursorEl) return;
    zone.addEventListener('pointerenter', function (e) {
      self.x = self.tx = e.clientX;
      self.y = self.ty = e.clientY;
      self.visible = true;
      self.el.classList.add('is-visible');
      startCursorLoop();
    }, true);
    zone.addEventListener('pointermove', function (e) {
      self.tx = e.clientX;
      self.ty = e.clientY;
    });
    zone.addEventListener('pointerleave', function () {
      self.visible = false;
      self.el.classList.remove('is-visible');
    }, true);
    cursors.push(this);
  }

  var DURATION = 96;

  var reel = (function () {
    var section = $('.home-intro');
    var canvas = $('[data-reel-canvas]');
    if (!section || !canvas) return null;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;

    var hitbox = $('[data-hitbox]', section);
    var badge = $('[data-playbadge]', section);
    var player = $('[data-player]', section);
    var seekerEl = $('[data-seeker]', section);
    var progressEl = $('[data-progress]', section);
    var timeCurrent = $('[data-time-current]', section);
    var heroCursorLabel = $('[data-hero-cursor-label]');

    var state = 'idle';
    var t = 0;
    var lastTs = null;
    var w = 0; var h = 0; var dpr = 1;
    var hash = function (n) {
      var s = Math.sin(n * 127.1) * 43758.5453;
      return s - Math.floor(s);
    };

    var sizeCanvas = function () {
      var rect = section.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    var drawFrame = function () {
      var speed = reduceMotion ? 0 : (state === 'playing' ? 1 : 0.28);
      ctx.clearRect(0, 0, w, h);
      var grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#2A2927');
      grad.addColorStop(0.55, '#252422');
      grad.addColorStop(1, '#191918');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      var base = Math.min(w, h);
      var cx = w * 0.68;
      var cy = h * 0.44;
      var rings = [
        { r: base * 0.34, sp: 0.10, col: 'rgba(249,205,205,0.5)', arc: 1.35 },
        { r: base * 0.24, sp: -0.16, col: 'rgba(255,255,255,0.30)', arc: 1.05 },
        { r: base * 0.15, sp: 0.22, col: 'rgba(94,94,94,0.55)', arc: 1.6 }
      ];
      rings.forEach(function (ring) {
        var start = t * ring.sp;
        ctx.beginPath();
        ctx.arc(cx, cy, ring.r, start, start + Math.PI * ring.arc);
        ctx.strokeStyle = ring.col;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      for (var i = 0; i < 26; i++) {
        var px = hash(i) * w;
        var drift = (hash(i + 50) * h + t * (14 + hash(i) * 26)) % (h + 40);
        var py = h + 20 - drift;
        var pr = 0.8 + hash(i + 90) * 2.4;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(249,205,205,0.5)' :
          (i % 3 === 1 ? 'rgba(255,255,255,0.35)' : 'rgba(148,148,145,0.3)');
        ctx.fill();
      }

      var spacing = 84;
      var offset = (t * 16) % spacing;
      ctx.strokeStyle = 'rgba(244,244,244,0.045)';
      ctx.lineWidth = 1;
      for (var y = offset - spacing; y < h; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      var fs = Math.floor(base / 4.6);
      ctx.font = '700 ' + fs + 'px Archivo, "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(244,244,244,0.07)';
      ctx.lineWidth = 2;
      var wob = state === 'playing' ? Math.sin(t * 0.8) * base * 0.01 : 0;
      ctx.strokeText('B/D\u00AE', w * 0.5 + wob, h * 0.52);

      if (progressEl && state !== 'idle') {
        progressEl.style.transform = 'translateY(-50%) scaleX(' + clamp(t / DURATION, 0, 1).toFixed(4) + ')';
      }
      if (timeCurrent) timeCurrent.textContent = formatTime(t);
      if (seekerEl) seekerEl.setAttribute('aria-valuenow', String(Math.round(t)));
    };

    var setLabel = function (text) {
      if (heroCursorLabel) heroCursorLabel.textContent = text;
    };
    var syncUi = function () {
      if (player) player.setAttribute('data-playing', state !== 'idle' ? 'true' : 'false');
      if (player) player.classList.toggle('is-visible', state !== 'idle');
      if (badge) badge.classList.toggle('is-hidden', state !== 'idle');
      if (hitbox) {
        hitbox.setAttribute('aria-label',
          state === 'idle' ? 'Play the agency reel' :
          state === 'paused' ? 'Resume the agency reel' : 'Pause the agency reel');
      }
      setLabel(state === 'idle' ? 'Watch Reel' : state === 'paused' ? 'Play' : 'Pause');
    };
    var stopAtEnd = function () {
      state = 'idle';
      t = 0;
      syncUi();
    };
    var frame = function (ts) {
      if (lastTs === null) lastTs = ts;
      var dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      if (state === 'playing') {
        t += dt;
        if (t >= DURATION) { t = DURATION; drawFrame(); stopAtEnd(); return; }
      }
      drawFrame();
      window.requestAnimationFrame(frame);
    };

    var togglePlay = function () {
      if (state === 'idle') { state = 'playing'; }
      else if (state === 'playing') { state = 'paused'; }
      else { state = 'playing'; }
      lastTs = null;
      syncUi();
    };

    sizeCanvas();
    drawFrame();
    if (!reduceMotion) window.requestAnimationFrame(frame);

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { sizeCanvas(); drawFrame(); }).observe(section);
    } else {
      window.addEventListener('resize', function () { sizeCanvas(); drawFrame(); });
    }

    if (hitbox) hitbox.addEventListener('click', togglePlay);

    var seeking = false;
    var seekFromEvent = function (e) {
      if (!seekerEl) return;
      var rect = seekerEl.getBoundingClientRect();
      var pct = clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
      t = pct * DURATION;
      drawFrame();
    };
    if (seekerEl) {
      seekerEl.addEventListener('pointerdown', function (e) {
        seeking = true;
        if (seekerEl.setPointerCapture) seekerEl.setPointerCapture(e.pointerId);
        seekFromEvent(e);
      });
      seekerEl.addEventListener('pointermove', function (e) { if (seeking) seekFromEvent(e); });
      seekerEl.addEventListener('pointerup', function () { seeking = false; });
      seekerEl.addEventListener('pointercancel', function () { seeking = false; });
      seekerEl.addEventListener('keydown', function (e) {
        var step = 5;
        if (e.key === 'ArrowRight') t = clamp(t + step, 0, DURATION);
        else if (e.key === 'ArrowLeft') t = clamp(t - step, 0, DURATION);
        else if (e.key === 'Home') t = 0;
        else if (e.key === 'End') t = DURATION;
        else return;
        e.preventDefault();
        if (state === 'idle') { state = 'paused'; syncUi(); }
        drawFrame();
      });
    }
    return { togglePlay: togglePlay };
  })();

  $$('[data-carousel]').forEach(function (root) {
    var track = $('[data-track]', root);
    var progress = $('[data-carousel-progress]', root.closest('[data-carousel-section]') || document);
    var indexEl = $('[data-carousel-index]', root.closest('[data-carousel-section]') || document);
    var cursorEl = $('[data-carousel-cursor]', root);
    var cursorLabel = $('[data-carousel-cursor-label]', root);
    var section = root.closest('[data-carousel-section]');
    if (!track) return;

    var items = $$('[data-case]', track);
    var count = Math.max(items.length, 1);
    var dragStartX = 0;
    var scrollStart = 0;
    var dragging = false;
    var moved = false;

    var renderProgress = function () {
      var maxScroll = track.scrollWidth - track.clientWidth;
      var p = maxScroll > 0 ? clamp(track.scrollLeft / maxScroll, 0, 1) : 0;
      if (progress) progress.style.transform = 'translateY(-50%) scaleX(' + p.toFixed(4) + ')';
      if (indexEl) indexEl.textContent = '(' + pad2(Math.round(p * (count - 1)) + 1) + '/' + pad2(count) + ')';
    };
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { renderProgress(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', renderProgress);
    renderProgress();

    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      moved = false;
      dragStartX = e.clientX;
      scrollStart = track.scrollLeft;
      root.classList.add('is-dragging');
      if (cursorEl) cursorEl.classList.add('is-active');
      if (cursorLabel) cursorLabel.textContent = 'Drag';
    });
    track.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) moved = true;
      track.scrollLeft = scrollStart - dx;
    });
    var endDrag = function () {
      dragging = false;
      root.classList.remove('is-dragging');
      if (cursorEl) cursorEl.classList.remove('is-active');
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', endDrag);
    track.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); moved = false; }
    }, true);

    if (finePointer && cursorEl) new FollowCursor(root, cursorEl);

    if (section) {
      section.addEventListener('pointerenter', function () { section.setAttribute('data-hover', 'true'); }, true);
      section.addEventListener('pointerleave', function () { section.removeAttribute('data-hover'); }, true);
    }
  });

  (function () {
    var group = $('[data-filters]');
    if (!group) return;
    var buttons = $$('.button-radio', group);
    var newsItems = $$('[data-news]');
    var counterEl = $('[data-news-index]');
    var applyFilter = function (value) {
      var visible = 0;
      newsItems.forEach(function (item) {
        var show = value === 'all' || item.getAttribute('data-category') === value;
        item.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      if (counterEl) counterEl.textContent = '(01/' + pad2(Math.max(visible, 1)) + ')';
    };
    var selectButton = function (btn) {
      buttons.forEach(function (b) { b.setAttribute('aria-checked', String(b === btn)); });
      applyFilter(btn.getAttribute('data-filter'));
    };
    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () { selectButton(btn); });
      btn.addEventListener('keydown', function (e) {
        var dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 :
          e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var next = (i + dir + buttons.length) % buttons.length;
        selectButton(buttons[next]);
        buttons[next].focus();
      });
    });
  })();

  (function () {
    var form = $('[data-newsletter]');
    if (!form) return;
    var input = $('input[type="email"]', form);
    var status = $('[data-form-status]', form);
    var validate = function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!input || !status) return;
      var ok = validate(input.value.trim());
      status.textContent = ok
        ? 'Thanks — you are on the list.'
        : 'Enter a valid email address.';
      status.classList.toggle('is-error', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (ok) {
        input.value = '';
        input.blur();
      } else {
        input.focus();
      }
    });
    if (input) {
      input.addEventListener('input', function () {
        if (!status) return;
        status.textContent = '';
        status.classList.remove('is-error');
        input.removeAttribute('aria-invalid');
      });
    }
  })();
})();
