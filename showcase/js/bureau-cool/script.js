(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var doc = document;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reducedMotion = motionQuery.matches;

  var clamp = function (value, min, max) {
    return Math.min(Math.max(value, min), max);
  };

  var header = $('#siteHeader');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  $$('[data-marquee]').forEach(function (track) {
    var parent = track.parentElement;
    if (!parent) return;
    var base = track.innerHTML;
    var guard = 0;
    var target = Math.max(parent.offsetWidth * 1.9, 600);
    while (track.scrollWidth < target && guard < 14) {
      track.innerHTML += base;
      guard += 1;
    }
    track.setAttribute('aria-hidden', 'true');
  });

  $$('[data-scroll-to]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetSel = btn.getAttribute('data-scroll-to');
      if (!targetSel) return;
      var target = $(targetSel);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });

  var rail = $('#rail');
  var railPrev = $('#railPrev');
  var railNext = $('#railNext');
  if (rail) {
    var railDown = false;
    var railStartX = 0;
    var railStartScroll = 0;
    var railMoved = false;

    var railStep = function () {
      var card = $('.project-card', rail);
      return card ? card.getBoundingClientRect().width + 40 : 400;
    };

    rail.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      railDown = true;
      railMoved = false;
      railStartX = event.clientX;
      railStartScroll = rail.scrollLeft;
      rail.classList.add('is-dragging');
    });

    rail.addEventListener('dragstart', function (event) {
      event.preventDefault();
    });

    rail.addEventListener('pointercancel', function () {
      railDown = false;
      rail.classList.remove('is-dragging');
    });

    window.addEventListener('pointermove', function (event) {
      if (!railDown) return;
      var dx = event.clientX - railStartX;
      if (Math.abs(dx) > 5) railMoved = true;
      rail.scrollLeft = railStartScroll - dx;
    });

    window.addEventListener('pointerup', function () {
      railDown = false;
      rail.classList.remove('is-dragging');
    });

    rail.addEventListener('click', function (event) {
      if (railMoved) {
        event.preventDefault();
        event.stopPropagation();
        railMoved = false;
      }
    }, true);

    rail.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        rail.scrollBy({ left: railStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
        event.preventDefault();
      } else if (event.key === 'ArrowLeft') {
        rail.scrollBy({ left: -railStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
        event.preventDefault();
      }
    });

    if (railPrev) {
      railPrev.addEventListener('click', function () {
        rail.scrollBy({ left: -railStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
    if (railNext) {
      railNext.addEventListener('click', function () {
        rail.scrollBy({ left: railStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  var card = $('#dragCard');
  var cover = $('#dragCover');
  var cardClose = $('#dragClose');
  var cardToggle = $('#cardToggle');
  var dragHint = $('#dragHint');
  var edgeW = $('.edge-w', card);
  var edgeE = $('.edge-e', card);
  var ring = cover ? $('.cp-fg', cover) : null;

  var cardState = {
    x: 24,
    y: 160,
    w: 360,
    h: 202.5,
    dist: 0,
    dragging: false,
    resizing: null,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    downW: 0
  };

  var RING_CIRCUMFERENCE = 2 * Math.PI * 52.5;

  var applyCardTransform = function () {
    if (!card) return;
    card.style.transform = 'translate3d(' + cardState.x.toFixed(2) + 'px, ' + cardState.y.toFixed(2) + 'px, 0px)';
  };

  var applyCardSize = function () {
    if (!card) return;
    card.style.width = cardState.w.toFixed(2) + 'px';
    card.style.height = cardState.h.toFixed(2) + 'px';
  };

  var setRingProgress = function (progress) {
    if (!ring) return;
    var p = clamp(progress, 0, 1);
    var dash = p * RING_CIRCUMFERENCE;
    ring.style.strokeDasharray = dash.toFixed(2) + ' ' + (RING_CIRCUMFERENCE - dash).toFixed(2);
  };

  var clampCardPosition = function () {
    if (!card) return;
    var maxX = window.innerWidth - cardState.w - 8;
    var maxY = window.innerHeight - cardState.h - 8;
    cardState.x = clamp(cardState.x, 8, Math.max(8, maxX));
    cardState.y = clamp(cardState.y, 8, Math.max(8, maxY));
  };

  var initCardPosition = function () {
    if (!card) return;
    var vw = window.innerWidth;
    cardState.w = clamp(Math.round(vw * 0.32), 240, 420);
    cardState.h = cardState.w * (202.5 / 360);
    cardState.x = Math.max(8, vw - cardState.w - Math.round(vw * 0.06));
    cardState.y = Math.round(window.innerHeight * 0.22);
    clampCardPosition();
    applyCardSize();
    applyCardTransform();
  };

  if (card && cover) {
    initCardPosition();
    window.addEventListener('resize', function () {
      var maxW = Math.min(720, Math.round(window.innerWidth * 0.6));
      if (cardState.w > maxW) {
        cardState.w = Math.max(220, maxW);
        cardState.h = cardState.w * (202.5 / 360);
        applyCardSize();
      }
      clampCardPosition();
      applyCardTransform();
    });

    cover.addEventListener('pointerdown', function (event) {
      if (event.button !== undefined && event.button !== 0) return;
      cardState.dragging = true;
      cardState.lastX = event.clientX;
      cardState.lastY = event.clientY;
      try {
        cover.setPointerCapture(event.pointerId);
      } catch (err) {
        cardState.dragging = false;
      }
      if (dragHint) dragHint.classList.add('is-done');
    });

    cover.addEventListener('pointermove', function (event) {
      if (!cardState.dragging) return;
      var dx = event.clientX - cardState.lastX;
      var dy = event.clientY - cardState.lastY;
      cardState.lastX = event.clientX;
      cardState.lastY = event.clientY;
      cardState.x += dx;
      cardState.y += dy;
      cardState.dist += Math.sqrt(dx * dx + dy * dy);
      clampCardPosition();
      applyCardTransform();
      setRingProgress(cardState.dist / 1600);
    });

    var endDrag = function () {
      cardState.dragging = false;
    };
    cover.addEventListener('pointerup', endDrag);
    cover.addEventListener('pointercancel', endDrag);

    cover.addEventListener('dblclick', function () {
      cardState.dist = 0;
      setRingProgress(0);
      initCardPosition();
    });

    var startResize = function (mode) {
      return function (event) {
        event.stopPropagation();
        cardState.resizing = mode;
        cardState.downX = event.clientX;
        cardState.downW = cardState.w;
        try {
          event.target.setPointerCapture(event.pointerId);
        } catch (err) {
          cardState.resizing = null;
        }
      };
    };

    var moveResize = function (event) {
      if (!cardState.resizing) return;
      var dx = event.clientX - cardState.downX;
      var nextW = cardState.resizing === 'e' ? cardState.downW + dx : cardState.downW - dx;
      var maxW = Math.min(720, Math.round(window.innerWidth * 0.6));
      nextW = clamp(nextW, 220, maxW);
      if (cardState.resizing === 'w') {
        cardState.x += cardState.w - nextW;
      }
      cardState.w = nextW;
      cardState.h = nextW * (202.5 / 360);
      clampCardPosition();
      applyCardSize();
      applyCardTransform();
    };

    var endResize = function () {
      cardState.resizing = null;
    };

    if (edgeW) {
      edgeW.addEventListener('pointerdown', startResize('w'));
      edgeW.addEventListener('pointermove', moveResize);
      edgeW.addEventListener('pointerup', endResize);
      edgeW.addEventListener('pointercancel', endResize);
    }
    if (edgeE) {
      edgeE.addEventListener('pointerdown', startResize('e'));
      edgeE.addEventListener('pointermove', moveResize);
      edgeE.addEventListener('pointerup', endResize);
      edgeE.addEventListener('pointercancel', endResize);
    }
  }

  var setCardVisible = function (visible) {
    if (!card || !cardToggle) return;
    card.classList.toggle('is-hidden', !visible);
    cardToggle.setAttribute('aria-pressed', visible ? 'true' : 'false');
  };

  if (cardToggle) {
    cardToggle.addEventListener('click', function () {
      var isHidden = card ? card.classList.contains('is-hidden') : false;
      setCardVisible(isHidden);
    });
  }
  if (cardClose) {
    cardClose.addEventListener('click', function () {
      setCardVisible(false);
    });
  }

  var shopLoader = $('#shopLoader');
  var reloadShop = $('#reloadShop');

  var runLoader = function () {
    if (!shopLoader) return;
    shopLoader.hidden = false;
    shopLoader.classList.remove('is-done');
    var delay = reducedMotion ? 60 : 1300;
    window.setTimeout(function () {
      shopLoader.classList.add('is-done');
      window.setTimeout(function () {
        shopLoader.hidden = true;
      }, 480);
    }, delay);
  };

  if (reloadShop) {
    reloadShop.addEventListener('click', runLoader);
  }
  runLoader();

  var cartCount = 0;
  var cartCountEl = $('#cartCount');
  var navCartBadge = $('#navCartBadge');
  var cartIndicator = $('#cartIndicator');

  var renderCart = function () {
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
    if (navCartBadge) {
      navCartBadge.hidden = cartCount === 0;
      navCartBadge.textContent = String(cartCount);
    }
    if (cartIndicator) {
      cartIndicator.classList.remove('is-pulsing');
      void cartIndicator.offsetWidth;
      cartIndicator.classList.add('is-pulsing');
    }
  };

  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cartCount += 1;
      renderCart();
    });
  });

  var clockEl = $('#footerClock');
  var pad2 = function (n) { return n < 10 ? '0' + n : String(n); };

  var tickClock = function () {
    if (!clockEl) return;
    var now = new Date();
    clockEl.textContent = pad2(now.getHours()) + ':' + pad2(now.getMinutes()) + ':' + pad2(now.getSeconds());
  };
  tickClock();
  window.setInterval(tickClock, 1000);

  var yearEl = $('#yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var toTop = $('#toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  var revealTargets = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in-view'); });
  }

  var heroStagger = $('[data-hero-stagger]');
  if (heroStagger && window.gsap && !reducedMotion) {
    window.gsap.from(heroStagger.children, {
      y: 28,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.09,
      delay: 0.15,
      clearProps: 'all'
    });
  }

  var syncMotionPreference = function (event) {
    reducedMotion = event.matches;
    if (reducedMotion) {
      revealTargets.forEach(function (el) { el.classList.add('in-view'); });
    }
  };
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', syncMotionPreference);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(syncMotionPreference);
  }
})();
