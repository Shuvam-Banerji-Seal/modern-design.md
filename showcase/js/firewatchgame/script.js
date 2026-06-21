(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktopQuery = window.matchMedia('(min-width: 601px)');
  var coarsePointerQuery = window.matchMedia('(pointer: coarse)');

  function motionAllowed() {
    return !reduceMotionQuery.matches;
  }

  /* ---------------------------------------------------------- year stamp */

  function setYear() {
    var el = $('#year');
    if (!el) return;
    try {
      el.textContent = String(new Date().getFullYear());
    } catch (err) {
      el.textContent = '2026';
    }
  }

  /* ------------------------------------------------------------ parallax */

  var Parallax = {
    layers: [],
    scrim: null,
    hero: null,
    bound: false,
    ticking: false
  };

  function collectParallaxTargets() {
    Parallax.layers = $$('#parallax .parallax');
    Parallax.scrim = $('#keyart-scrim');
    Parallax.hero = $('#hero-copy');
  }

  function resetParallaxTransforms() {
    Parallax.layers.forEach(function (layer) {
      layer.style.transform = 'translate3d(0, 0, 0)';
    });
    if (Parallax.scrim) {
      Parallax.scrim.style.opacity = '0';
    }
    if (Parallax.hero) {
      Parallax.hero.style.opacity = '';
      Parallax.hero.style.transform = '';
    }
  }

  function updateParallax() {
    Parallax.ticking = false;
    if (!motionAllowed()) {
      resetParallaxTransforms();
      return;
    }
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;

    Parallax.layers.forEach(function (layer) {
      var speed = parseFloat(layer.getAttribute('data-speed')) || 0;
      var offset = -(y * speed / 100);
      layer.style.transform = 'translate3d(0px, ' + offset.toFixed(2) + 'px, 0px)';
    });

    if (Parallax.scrim) {
      var scrimProgress = clamp((y - 350) / 750, 0, 1);
      Parallax.scrim.style.opacity = scrimProgress.toFixed(3);
    }

    if (Parallax.hero) {
      var fade = clamp(1 - y / 480, 0, 1);
      Parallax.hero.style.opacity = fade.toFixed(3);
      Parallax.hero.style.transform =
        'translateX(-50%) translateY(' + (-(1 - fade) * 40).toFixed(2) + 'px)';
    }
  }

  function requestParallaxUpdate() {
    if (Parallax.ticking) return;
    Parallax.ticking = true;
    window.requestAnimationFrame(updateParallax);
  }

  function evaluateParallaxMode() {
    var shouldAnimate =
      desktopQuery.matches && motionAllowed() && !coarsePointerQuery.matches;

    if (shouldAnimate) {
      collectParallaxTargets();
      if (!Parallax.bound && Parallax.layers.length) {
        window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
        Parallax.bound = true;
      }
      updateParallax();
    } else if (Parallax.bound) {
      window.removeEventListener('scroll', requestParallaxUpdate);
      Parallax.bound = false;
      resetParallaxTransforms();
    }
  }

  /* ----------------------------------------------------------- fireflies */

  var FIREFLY_COUNT = 14;

  function randomBetween(lo, hi) {
    return lo + Math.random() * (hi - lo);
  }

  function spawnFireflies() {
    var holder = $('#fireflies');
    if (!holder || !motionAllowed()) return;
    for (var i = 0; i < FIREFLY_COUNT; i++) {
      var dot = document.createElement('span');
      dot.className = 'firefly';
      dot.style.left = randomBetween(4, 96).toFixed(2) + '%';
      dot.style.top = randomBetween(30, 88).toFixed(2) + '%';
      dot.style.setProperty('--ff-dx', randomBetween(-90, 90).toFixed(1) + 'px');
      dot.style.setProperty('--ff-dy', randomBetween(-140, -40).toFixed(1) + 'px');
      dot.style.setProperty('--ff-dur', randomBetween(7, 15).toFixed(2) + 's');
      dot.style.setProperty('--ff-delay', randomBetween(0, 9).toFixed(2) + 's');
      holder.appendChild(dot);
    }
  }

  /* ------------------------------------------------------ smooth anchors */

  function bindSmoothAnchors() {
    document.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var hash = link.getAttribute('href');
      if (!hash || hash === '#' || hash.length < 2) return;
      var target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (motionAllowed()) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        target.scrollIntoView({ block: 'start' });
      }
    });
  }

  /* ------------------------------------------------- reveal on scroll */

  function bindSectionReveals() {
    var targets = $$('.section, .japan-block, .copyright');
    if (!targets.length) return;

    if (!motionAllowed() || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    targets.forEach(function (el) { el.classList.add('reveal-section'); });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  /* ---------------------------------------------------------- lightbox */

  var Lightbox = {
    root: null,
    stage: null,
    caption: null,
    counter: null,
    items: [],
    index: 0,
    lastFocus: null,

    collectItems: function () {
      this.items = $$('.thumbnails li a').map(function (anchor) {
        var svg = anchor.querySelector('svg');
        return {
          label: anchor.getAttribute('aria-label') || 'Firewatch screenshot',
          source: svg ? svg.cloneNode(true) : null
        };
      }).filter(function (item) { return item.source !== null; });
    },

    isOpen: function () {
      return this.root && !this.root.hidden;
    },

    open: function (index) {
      if (!this.root || !this.items.length) return;
      this.lastFocus = document.activeElement;
      this.root.hidden = false;
      document.body.classList.add('no-scroll');
      this.show(index);
      var closeBtn = $('.lb-close', this.root);
      if (closeBtn) closeBtn.focus();
    },

    show: function (index) {
      if (!this.items.length) return;
      this.index = (index + this.items.length) % this.items.length;
      var item = this.items[this.index];
      if (!this.stage || !item.source) return;
      this.stage.innerHTML = '';
      var clone = item.source.cloneNode(true);
      clone.removeAttribute('aria-hidden');
      clone.removeAttribute('role');
      this.stage.appendChild(clone);

      var caption = $('.lb-caption', this.root);
      var counter = $('.lb-counter', this.root);
      if (caption) caption.textContent = item.label.replace(/^Open screenshot: /i, '');
      if (counter) counter.textContent = (this.index + 1) + ' / ' + this.items.length;

      if (this.stage.parentElement) {
        this.stage.style.animation = 'none';
        void this.stage.offsetWidth;
        this.stage.style.animation = '';
      }
    },

    step: function (direction) {
      this.show(this.index + direction);
    },

    close: function () {
      if (!this.root || this.root.hidden) return;
      this.root.hidden = true;
      document.body.classList.remove('no-scroll');
      if (this.stage) this.stage.innerHTML = '';
      if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
        this.lastFocus.focus();
      }
    },

    bind: function () {
      this.collectItems();
      this.root = $('#lightbox');
      this.stage = $('.lb-stage', this.root || document);
      if (!this.root || !this.items.length) return;

      $$('.thumbnails li a').forEach(function (anchor, i) {
        anchor.addEventListener('click', function (event) {
          event.preventDefault();
          Lightbox.open(i);
        });
      });

      var closeBtn = $('.lb-close', this.root);
      var prevBtn = $('.lb-prev', this.root);
      var nextBtn = $('.lb-next', this.root);
      if (closeBtn) closeBtn.addEventListener('click', function () { Lightbox.close(); });
      if (prevBtn) prevBtn.addEventListener('click', function () { Lightbox.step(-1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { Lightbox.step(1); });

      this.root.addEventListener('click', function (event) {
        if (event.target === Lightbox.root) Lightbox.close();
      });

      document.addEventListener('keydown', function (event) {
        if (!Lightbox.isOpen()) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          Lightbox.close();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          Lightbox.step(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          Lightbox.step(1);
        }
      });
    }
  };

  /* -------------------------------------------------------------- boot */

  var resizeTimer = null;

  function onResize() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(evaluateParallaxMode, 150);
  }

  function bindQueryListeners() {
    var handlers = [reduceMotionQuery, desktopQuery, coarsePointerQuery];
    handlers.forEach(function (mq) {
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', evaluateParallaxMode);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(evaluateParallaxMode);
      }
    });
  }

  function init() {
    setYear();
    bindSmoothAnchors();
    bindSectionReveals();
    Lightbox.bind();
    spawnFireflies();
    evaluateParallaxMode();
    bindQueryListeners();
    window.addEventListener('resize', onResize);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
