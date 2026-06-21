(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');

  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Live online counter */

  var onlineCount = 47;
  var countEl = $('#online-count');
  var onlineWrap = $('#online');

  function renderOnline() {
    if (!countEl) return;
    countEl.textContent = String(onlineCount);
    if (onlineWrap) {
      onlineWrap.setAttribute('aria-label', onlineCount + ' online now');
    }
  }

  renderOnline();

  window.setInterval(function () {
    var delta = Math.floor(Math.random() * 7) - 3;
    onlineCount = Math.min(96, Math.max(28, onlineCount + delta));
    renderOnline();
  }, 4200);

  /* Relative timestamp */

  var UPDATED_MINUTES = 187;
  var updatedEl = $('#last-updated');

  function fmtAgo(minutes) {
    if (minutes < 60) return minutes + 'm ago';
    if (minutes < 1440) return Math.floor(minutes / 60) + 'h ago';
    return Math.floor(minutes / 1440) + 'd ago';
  }

  if (updatedEl) updatedEl.textContent = fmtAgo(UPDATED_MINUTES);

  /* Hero counts */

  var cards = $$('.card');
  var itemsEl = $('#count-items');
  var freshEl = $('#count-new');

  if (itemsEl) itemsEl.textContent = String(cards.length);
  if (freshEl) freshEl.textContent = String($$('.card[data-new]').length);

  /* Scroll lock helpers */

  var locks = 0;

  function lock() {
    locks += 1;
    root.classList.add('locked');
  }

  function unlock() {
    locks = Math.max(0, locks - 1);
    if (locks === 0) root.classList.remove('locked');
  }

  /* Subscribe modal */

  var scrim = $('#scrim');
  var modal = $('#subscribe-modal');
  var lastFocus = null;
  var closeTimer = null;

  function focusables(el) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', el)
      .filter(function (node) { return node.offsetParent !== null; });
  }

  function modalIsOpen() {
    return !!(modal && modal.classList.contains('open'));
  }

  function openModal(trigger) {
    if (!modal || !scrim || modalIsOpen()) return;
    window.clearTimeout(closeTimer);
    lastFocus = trigger || doc.activeElement;
    scrim.hidden = false;
    modal.hidden = false;
    void modal.offsetWidth;
    scrim.classList.add('open');
    modal.classList.add('open');
    lock();
    $$('[data-open-modal]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'true');
    });
    var email = $('#email');
    window.setTimeout(function () {
      if (email) email.focus();
    }, 80);
  }

  function closeModal() {
    if (!modal || !modalIsOpen()) return;
    modal.classList.remove('open');
    scrim.classList.remove('open');
    modal.classList.add('closing');
    scrim.classList.add('closing');
    $$('[data-open-modal]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
    });
    try {
      window.sessionStorage.setItem('recent.modal.seen', '1');
    } catch (err) {}
    closeTimer = window.setTimeout(function () {
      scrim.hidden = true;
      modal.hidden = true;
      modal.classList.remove('closing');
      scrim.classList.remove('closing');
      unlock();
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }, 200);
  }

  if (modal) {
    modal.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      var list = focusables(modal);
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  $$('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn);
    });
  });

  if (scrim) scrim.addEventListener('click', closeModal);

  $$('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  try {
    if (!window.sessionStorage.getItem('recent.modal.seen')) {
      window.setTimeout(function () {
        openModal(null);
      }, 900);
    }
  } catch (err) {}

  /* Subscribe form */

  var form = $('#sub-form');
  var emailInput = $('#email');
  var submitBtn = $('#sub-btn');
  var okMsg = $('#sub-ok');

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form && emailInput && submitBtn) {
    submitBtn.disabled = true;
    emailInput.addEventListener('input', function () {
      submitBtn.disabled = !validEmail(emailInput.value.trim());
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validEmail(emailInput.value.trim())) {
        emailInput.focus();
        return;
      }
      form.hidden = true;
      if (okMsg) okMsg.hidden = false;
    });
  }

  /* Sort combobox */

  var sortWrap = $('#sort');
  var sortBtn = $('#sort-btn');
  var sortMenu = $('#sort-menu');
  var sortLabel = $('#sort-label');

  var comparators = {
    recent: function (a, b) { return (+a.dataset.ts) - (+b.dataset.ts); },
    liked: function (a, b) { return (+b.dataset.likes) - (+a.dataset.likes); },
    viewed: function (a, b) { return (+b.dataset.views) - (+a.dataset.views); }
  };

  function menuIsOpen() {
    return !!(sortMenu && !sortMenu.hidden);
  }

  function openSortMenu() {
    if (!sortMenu || !sortBtn) return;
    sortMenu.hidden = false;
    sortBtn.setAttribute('aria-expanded', 'true');
    if (sortWrap) sortWrap.classList.add('open');
  }

  function closeSortMenu() {
    if (!menuIsOpen()) return;
    sortMenu.hidden = true;
    sortBtn.setAttribute('aria-expanded', 'false');
    if (sortWrap) sortWrap.classList.remove('open');
  }

  function applySort(key) {
    var cmp = comparators[key];
    if (!cmp) return;
    $$('.masonry').forEach(function (wall) {
      var kids = $$('.card', wall);
      kids.sort(cmp);
      kids.forEach(function (kid) { wall.appendChild(kid); });
    });
  }

  function selectOption(option) {
    if (!option) return;
    $$('#sort-menu [role="option"]').forEach(function (item) {
      item.setAttribute('aria-selected', item === option ? 'true' : 'false');
    });
    if (sortLabel) sortLabel.textContent = option.textContent.trim();
    applySort(option.dataset.sort);
    closeSortMenu();
    if (sortBtn) sortBtn.focus();
  }

  if (sortBtn && sortMenu) {
    sortBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      if (menuIsOpen()) {
        closeSortMenu();
      } else {
        openSortMenu();
      }
    });

    $$('#sort-menu [role="option"]').forEach(function (option) {
      option.addEventListener('click', function () {
        selectOption(option);
      });
    });

    sortMenu.addEventListener('keydown', function (event) {
      var options = $$('#sort-menu [role="option"]');
      var index = options.indexOf(doc.activeElement);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        options[Math.min(options.length - 1, index + 1)].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        options[Math.max(0, index - 1)].focus();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (index >= 0) selectOption(options[index]);
      }
    });
  }

  doc.addEventListener('click', function (event) {
    if (menuIsOpen() && sortWrap && !sortWrap.contains(event.target)) {
      closeSortMenu();
    }
  });

  /* Filter navigation */

  var navLinks = $$('.side-nav a[data-filter]');
  var feed = $('#feed');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var filter = link.dataset.filter;
      navLinks.forEach(function (other) {
        var active = other === link;
        other.classList.toggle('is-active', active);
        if (active) {
          other.setAttribute('aria-current', 'page');
        } else {
          other.removeAttribute('aria-current');
        }
      });
      cards.forEach(function (card) {
        card.hidden = filter !== 'all' && card.dataset.cat !== filter;
      });
      $$('[data-section]').forEach(function (section) {
        var anyVisible = $$('.card', section).some(function (card) {
          return !card.hidden;
        });
        section.hidden = !anyVisible;
      });
      if (feed) {
        feed.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* Lightbox */

  var lightbox = $('#lightbox');
  var stage = $('#lb-stage');
  var lbCard = null;
  var lbCloseTimer = null;

  function parseRatio(card) {
    var raw = card.style.getPropertyValue('--ar') || '1/1';
    var parts = raw.split('/');
    var w = parseFloat(parts[0]) || 1;
    var h = parseFloat(parts[1]) || 1;
    return w / h;
  }

  function sizeClone(clone, ratio) {
    var maxWidth = Math.min(window.innerWidth * 0.92, 760);
    var maxHeight = window.innerHeight * 0.82;
    var height = Math.min(maxHeight, maxWidth / ratio);
    var width = height * ratio;
    clone.style.aspectRatio = 'auto';
    clone.style.width = width + 'px';
    clone.style.height = height + 'px';
  }

  function lbIsOpen() {
    return !!(lightbox && lightbox.classList.contains('open'));
  }

  function openLightbox(card) {
    if (!lightbox || !stage || !card || lbIsOpen()) return;
    lbCard = card;
    var clone = card.cloneNode(true);
    clone.removeAttribute('data-reveal');
    clone.setAttribute('data-in', '');
    clone.classList.add('ghost');
    $$('a, button', clone).forEach(function (node) {
      node.tabIndex = -1;
    });
    stage.innerHTML = '';
    stage.appendChild(clone);
    sizeClone(clone, parseRatio(card));
    lightbox.hidden = false;
    void lightbox.offsetWidth;
    lightbox.classList.add('open');
    lock();
    var closeX = $('.lb-x', lightbox);
    if (closeX) closeX.focus();
  }

  function closeLightbox() {
    if (!lbIsOpen()) return;
    lightbox.classList.remove('open');
    lightbox.classList.add('closing');
    lbCloseTimer = window.setTimeout(function () {
      lightbox.hidden = true;
      lightbox.classList.remove('closing');
      stage.innerHTML = '';
      unlock();
      if (lbCard) {
        var zoom = $('.zoom', lbCard);
        if (zoom && !lbCard.hidden) zoom.focus();
      }
      lbCard = null;
    }, 190);
  }

  doc.addEventListener('click', function (event) {
    var trigger = event.target.closest('.zoom');
    if (!trigger || trigger.closest('.lb-stage')) return;
    openLightbox(trigger.closest('.card'));
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  $$('[data-close-lb]').forEach(function (btn) {
    btn.addEventListener('click', closeLightbox);
  });

  window.addEventListener('resize', function () {
    if (!lbIsOpen() || !lbCard) return;
    var clone = $('.card', stage);
    if (clone) sizeClone(clone, parseRatio(lbCard));
  });

  /* Global keyboard handling */

  doc.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (lbIsOpen()) {
      closeLightbox();
    } else if (modalIsOpen()) {
      closeModal();
    } else {
      closeSortMenu();
    }
  });

  /* Stub external links */

  doc.addEventListener('click', function (event) {
    var stub = event.target.closest('[data-ext]');
    if (stub) event.preventDefault();
  });

  /* Scroll reveal */

  var revealEls = $$('[data-reveal]');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-in', '');
        }
      });
    }, {
      threshold: 0.06,
      rootMargin: '0px 0px 40px 0px'
    });

    revealEls.forEach(function (el, index) {
      el.style.transitionDelay = ((index % 6) * 45) + 'ms';
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.setAttribute('data-in', '');
    });
  }

  /* Footer year */

  var year = String(new Date().getFullYear());
  ['year', 'year-footer'].forEach(function (id) {
    var el = $('#' + id);
    if (el) el.textContent = year;
  });
})();
