/* ============================================================
   CSS Design Awards — showcase recreation
   Vanilla JS port of the original jQuery controllers:
   Header (movePage + fadeSlider), Modal, Thumb-overlap,
   Vote rings, plus reveal-on-scroll and Go-to-Top helpers.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     Header controller — measures the fixed header and writes the
     height into #page's padding-top (the original c.movePage()).
     ------------------------------------------------------------ */
  var Header = {
    wrapper: null,
    page: null,

    init: function () {
      this.wrapper = $('.header__main-wrapper');
      this.page = $('#page');
      if (!this.wrapper || !this.page) { return; }
      this.movePage();
      window.addEventListener('resize', this.movePage.bind(this));
    },

    movePage: function () {
      var h = Math.round(this.wrapper.getBoundingClientRect().height);
      if (h > 0) {
        this.page.style.paddingTop = h + 'px';
      }
    }
  };

  /* ------------------------------------------------------------
     Sponsor fade slider — swaps .active every 3000ms; CSS does
     the 1s cross-fade. Pauses while the tab is hidden.
     ------------------------------------------------------------ */
  var FadeSlider = {
    slides: [],
    index: 0,
    timer: null,
    INTERVAL: 3000,

    init: function () {
      this.slides = $$('.header__fade-slider__slide');
      if (this.slides.length < 2) { return; }
      this.index = Math.max(0, this.slides.findIndex(function (s) {
        return s.classList.contains('active');
      }));
      this.start();
      document.addEventListener('visibilitychange', this.onVisibility.bind(this));
    },

    start: function () {
      this.stop();
      var self = this;
      this.timer = window.setInterval(function () { self.next(); }, this.INTERVAL);
    },

    stop: function () {
      if (this.timer !== null) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
    },

    next: function () {
      this.slides[this.index].classList.remove('active');
      this.index = (this.index + 1) % this.slides.length;
      this.slides[this.index].classList.add('active');
    },

    onVisibility: function () {
      if (document.hidden) { this.stop(); } else { this.start(); }
    }
  };

  /* ------------------------------------------------------------
     Modal controller — [data-modal-open] / [data-modal-close],
     body.no-scroll lock storing scrollY, restored after 550ms
     once closing finishes. ESC + backdrop click also close.
     ------------------------------------------------------------ */
  var Modal = {
    active: null,
    opener: null,
    storedY: 0,

    init: function () {
      var self = this;

      $$('[data-modal-open]').forEach(function (btn) {
        btn.addEventListener('click', function (event) {
          event.preventDefault();
          var name = btn.getAttribute('data-modal-open');
          var modal = $('.modal[data-modal="' + name + '"]');
          if (modal) { self.open(modal, btn); }
        });
      });

      $$('[data-modal-close]').forEach(function (el) {
        el.addEventListener('click', function () { self.close(); });
      });

      $$('.modal').forEach(function (modal) {
        modal.addEventListener('click', function (event) {
          if (event.target === modal) { self.close(); }
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && self.active) { self.close(); }
      });
    },

    open: function (modal, opener) {
      if (this.active) { this.close(0); }
      this.active = modal;
      this.opener = opener || null;
      this.storedY = window.scrollY || window.pageYOffset || 0;

      document.body.style.top = -this.storedY + 'px';
      document.body.classList.add('no-scroll');

      modal.classList.add('active');

      if (opener && opener.hasAttribute('aria-expanded')) {
        opener.setAttribute('aria-expanded', 'true');
      }

      var focusable = $('.modal__close', modal) || $('input, button, a[href]', modal);
      window.setTimeout(function () {
        if (focusable) { focusable.focus(); }
      }, reduceMotion ? 0 : 300);

      if (modal.getAttribute('data-modal') === 'header-main-search') {
        var input = $('#site-search', modal);
        window.setTimeout(function () { if (input) { input.focus(); } }, 350);
      }
    },

    close: function (delayOverride) {
      var modal = this.active;
      if (!modal) { return; }

      modal.classList.remove('active');
      this.active = null;

      $$('[data-modal-open][aria-expanded="true"]').forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
      });

      var y = this.storedY;
      var unlockDelay = typeof delayOverride === 'number' ? delayOverride : 550;
      window.setTimeout(function () {
        document.body.classList.remove('no-scroll');
        document.body.style.top = '';
        window.scrollTo(0, y);
        if (Modal.opener && typeof Modal.opener.focus === 'function') {
          Modal.opener.focus();
        }
        Modal.opener = null;
      }, reduceMotion ? 0 : unlockDelay);
    }
  };

  /* ------------------------------------------------------------
     WOTD thumb-overlap — measures .home-wotd__scores__top and
     sets a matching negative margin-bottom on the hero thumbnail
     so the screenshot bleeds under the score shelf (the original
     d.init(), re-run on resize).
     ------------------------------------------------------------ */
  var ThumbOverlap = {
    thumb: null,
    strip: null,

    init: function () {
      this.thumb = $('.home-wotd__thumbnail');
      this.strip = $('.home-wotd__scores__top');
      if (!this.thumb || !this.strip) { return; }
      this.update();
      window.addEventListener('resize', this.update.bind(this));
    },

    update: function () {
      if (window.innerWidth <= 991) {
        this.thumb.style.marginBottom = '';
        return;
      }
      var h = Math.round(this.strip.getBoundingClientRect().height);
      var offset = Math.min(Math.max(h, 90), 200);
      this.thumb.style.marginBottom = -offset + 'px';
    }
  };

  /* ------------------------------------------------------------
     Vote rings — clicking the "+" tween-fills the ring, flips it
     to the voted state and disables the control.
     ------------------------------------------------------------ */
  var VoteRings = {
    init: function () {
      $$('.vote__circle__button').forEach(this.bind.bind(this));
    },

    bind: function (button) {
      var circle = button.closest('.vote__circle');
      var item = button.closest('.vote__item');
      if (!circle || !item) { return; }

      button.addEventListener('click', function () {
        if (item.classList.contains('voted')) { return; }
        item.classList.add('voted');
        button.disabled = true;
        button.setAttribute('aria-label', button.getAttribute('aria-label').replace(/^Add/, 'Added'));
        VoteRings.tween(circle);
      });
    },

    tween: function (circle) {
      var from = parseInt(circle.getAttribute('data-score'), 10) || 0;
      var to = Math.min(100, from + 2);

      if (reduceMotion || from === to) {
        circle.style.setProperty('--score', to);
        return;
      }

      var duration = 500;
      var start = null;

      function step(timestamp) {
        if (start === null) { start = timestamp; }
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = Math.round(from + (to - from) * eased);
        circle.style.setProperty('--score', value);
        if (progress < 1) { window.requestAnimationFrame(step); }
      }
      window.requestAnimationFrame(step);
    }
  };

  /* ------------------------------------------------------------
     Reveal on scroll — adds .in-view to .reveal elements as they
     enter the viewport; per-grid stagger via animation-delay.
     ------------------------------------------------------------ */
  var Reveal = {
    init: function () {
      var targets = $$('.reveal');
      if (!targets.length) { return; }

      if (reduceMotion || !('IntersectionObserver' in window)) {
        targets.forEach(function (el) { el.classList.add('in-view'); });
        return;
      }

      targets.forEach(function (el) {
        var siblings = $$('.reveal', el.parentElement).filter(function (s) { return s !== el; });
        void siblings; /* stagger computed below against grid position */
      });

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          var el = entry.target;
          var parent = el.parentElement;
          var peers = $$('.reveal', parent);
          var pos = peers.indexOf(el);
          el.style.animationDelay = ((pos >= 0 ? pos : 0) % 3) * 90 + 'ms';
          el.classList.add('in-view');
          observer.unobserve(el);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      targets.forEach(function (el) { observer.observe(el); });
    }
  };

  /* ------------------------------------------------------------
     Go to Top — appears after scrolling past one viewport.
     ------------------------------------------------------------ */
  var GoTop = {
    button: null,
    ticking: false,

    init: function () {
      this.button = $('#go-top');
      if (!this.button) { return; }

      this.button.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });

      window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
      this.onScroll();
    },

    onScroll: function () {
      if (this.ticking) { return; }
      this.ticking = true;
      var self = this;
      window.requestAnimationFrame(function () {
        var past = (window.scrollY || window.pageYOffset || 0) > window.innerHeight * 0.6;
        self.button.classList.toggle('visible', past);
        self.ticking = false;
      });
    }
  };

  /* ------------------------------------------------------------
     Search demo — the recreation has no backend, so submitting
     surfaces an inline hint instead of navigating away.
     ------------------------------------------------------------ */
  var SearchForm = {
    init: function () {
      var form = $('#frmSearch');
      if (!form) { return; }

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var hint = $('.header-modal-search__hint', form);
        if (!hint) { return; }
        var q = ($('#site-search', form) || {}).value || '';
        hint.textContent = q.trim()
          ? 'No backend here — searching "' + q.trim() + '" is a visual demo.'
          : 'Type a project name first.';
        hint.hidden = false;
      });
    }
  };

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */
  function boot() {
    Header.init();
    FadeSlider.init();
    Modal.init();
    ThumbOverlap.init();
    VoteRings.init();
    Reveal.init();
    GoTop.init();
    SearchForm.init();

    /* Re-measure layout once web fonts settle (header height can shift). */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () {
        Header.movePage();
        ThumbOverlap.update();
      });
    }

    window.addEventListener('load', function () {
      Header.movePage();
      ThumbOverlap.update();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
