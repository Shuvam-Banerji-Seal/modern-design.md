/* ==========================================================================
   The FWA - sample rebuild behaviour
   Vanilla JS standing in for the original React SPA. All motion stays in
   CSS; this file only toggles state, simulates the REST surface, and wires
   the interactions described in the design spec.
   ========================================================================== */
(function () {
  'use strict';

  var docEl = document.documentElement;
  docEl.classList.add('js');

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Simulated REST surface (mirrors /api/timeline in the spec)
     ------------------------------------------------------------------ */
  var CASE_POOL = [
    { title: 'Murmuration — Generative Birds', studio: 'Fieldnotes Studio', award: 'fotd', awardLabel: 'FWA of the Day', score: '88.6', days: '04', art: 7 },
    { title: 'Loop Garden', studio: 'Studio Vessel', award: 'fotm', awardLabel: 'FWA of the Month', score: '86.9', days: '12', art: 8 },
    { title: 'Vantablack Radio', studio: 'Nightshift Collective', award: 'fotd', awardLabel: 'FWA of the Day', score: '83.4', days: '06', art: 9 },
    { title: 'Kiosk 2049', studio: 'Tomorrow Dept.', award: 'pca', awardLabel: "People's Choice Award", score: '81.8', days: '07', art: 10 },
    { title: 'Soft Machines', studio: 'Halftone Co.', award: 'fotd', awardLabel: 'FWA of the Day', score: '80.2', days: '02', art: 1 },
    { title: 'Echo Chamber — Podcast Platform', studio: 'Bureau Parallel', award: 'fotm', awardLabel: 'FWA of the Month', score: '79.5', days: '10', art: 2 },
    { title: 'Driftwood Type Foundry', studio: 'Atelier Nine', award: 'fotd', awardLabel: 'FWA of the Day', score: '77.8', days: '05', art: 3 },
    { title: 'Analog Futures', studio: 'Meridian Labs', award: 'pca', awardLabel: "People's Choice Award", score: '76.4', days: '08', art: 4 },
    { title: 'Quiet Storm — Album Experience', studio: 'Studio Vessel', award: 'fotd', awardLabel: 'FWA of the Day', score: '75.9', days: '03', art: 5 },
    { title: 'Neon Arboretum', studio: 'Nightshift Collective', award: 'fotm', awardLabel: 'FWA of the Month', score: '74.6', days: '13', art: 6 },
    { title: 'Static Bloom', studio: 'Tomorrow Dept.', award: 'fotd', awardLabel: 'FWA of the Day', score: '73.2', days: '04', art: 7 },
    { title: 'Cinder Trail — Trail Journal', studio: 'Fieldnotes Studio', award: 'pca', awardLabel: "People's Choice Award", score: '72.5', days: '09', art: 8 }
  ];

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  var RIBBON_CLASS = { fotd: 'ribbon--fotd', fotm: 'ribbon--fotm', foty: 'ribbon--foty', pca: 'ribbon--pca' };
  var RIBBON_TEXT = {
    fotd: 'Site of the Day',
    fotm: 'Site of the Month',
    foty: 'Site of the Year',
    pca: "People's Choice"
  };

  /* ------------------------------------------------------------------
     Toast (error-toaster stand-in)
     ------------------------------------------------------------------ */
  var toaster = $('#errorToaster');
  var toastTimer = null;

  function showToast(message) {
    if (!toaster) { return; }
    $('p', toaster).textContent = message;
    toaster.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toaster.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------
     Hero day stamp (today's date)
     ------------------------------------------------------------------ */
  function initHeroDate() {
    var now = new Date();
    var dayEl = $('#heroDay');
    var monthEl = $('#heroMonth');
    if (dayEl) { dayEl.textContent = String(now.getDate()).padStart(2, '0'); }
    if (monthEl) { monthEl.textContent = MONTHS[now.getMonth()]; }
  }

  /* ------------------------------------------------------------------
     Context menu (.globalnav) + burger morph
     ------------------------------------------------------------------ */
  var burgerButton = $('#burgerButton');
  var globalnav = $('#globalnav');

  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (burgerButton) {
      burgerButton.setAttribute('aria-expanded', 'false');
      burgerButton.setAttribute('aria-label', 'Open navigation menu');
    }
    if (globalnav) { globalnav.setAttribute('aria-hidden', 'true'); }
  }

  function openMenu() {
    closeFilters();
    closeSearch();
    document.body.classList.add('menu-open');
    if (burgerButton) {
      burgerButton.setAttribute('aria-expanded', 'true');
      burgerButton.setAttribute('aria-label', 'Close navigation menu');
    }
    if (globalnav) { globalnav.setAttribute('aria-hidden', 'false'); }
  }

  function toggleMenu() {
    if (document.body.classList.contains('menu-open')) { closeMenu(); } else { openMenu(); }
  }

  /* ------------------------------------------------------------------
     Filter panel (.multiselect)
     ------------------------------------------------------------------ */
  var filterActivator = $('#filterActivator');
  var filterPanel = $('#filterPanel');
  var filterCount = $('#filterCount');
  var dateList = $('#dateList');

  function closeFilters() {
    document.body.classList.remove('filters-open');
    if (filterActivator) { filterActivator.setAttribute('aria-expanded', 'false'); }
    if (filterPanel) { filterPanel.setAttribute('aria-hidden', 'true'); }
  }

  function openFilters() {
    closeMenu();
    closeSearch();
    document.body.classList.add('filters-open');
    if (filterActivator) { filterActivator.setAttribute('aria-expanded', 'true'); }
    if (filterPanel) { filterPanel.setAttribute('aria-hidden', 'false'); }
  }

  function buildDateFilters() {
    if (!dateList) { return; }
    var frag = document.createDocumentFragment();
    var now = new Date();
    var year = now.getFullYear();
    var month = now.getMonth();

    for (var i = 0; i < 14; i++) {
      var label = document.createElement('label');
      label.className = 'custom-checkbox';

      var input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'date';
      input.value = year + '-' + String(month + 1).padStart(2, '0');

      var box = document.createElement('span');
      box.className = 'custom-checkbox__pseudo';

      label.appendChild(input);
      label.appendChild(box);
      label.appendChild(document.createTextNode(MONTHS[month] + ' ' + year));
      frag.appendChild(label);

      month -= 1;
      if (month < 0) { month = 11; year -= 1; }
    }
    dateList.appendChild(frag);
  }

  function updateFilterCount() {
    if (!filterCount || !filterPanel) { return; }
    var checked = $$('input[type="checkbox"]:checked', filterPanel).length;
    filterCount.hidden = checked === 0;
    filterCount.textContent = String(checked);
  }

  /* ------------------------------------------------------------------
     Promo slider (.slider) - auto-rotate every 4s
     ------------------------------------------------------------------ */
  var promoSlider = $('#promoSlider');
  var slideIndex = 0;
  var slideTimer = null;

  function showSlide(nextIndex) {
    if (!promoSlider) { return; }
    var slides = $$('.slider-slide', promoSlider);
    if (!slides.length) { return; }
    slides[slideIndex].classList.remove('slider-slide--active');
    slideIndex = (nextIndex + slides.length) % slides.length;
    slides[slideIndex].classList.add('slider-slide--active');
  }

  function startSlides() {
    if (!promoSlider || prefersReducedMotion) { return; }
    stopSlides();
    slideTimer = window.setInterval(function () {
      showSlide(slideIndex + 1);
    }, 4000);
  }

  function stopSlides() {
    if (slideTimer !== null) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  /* ------------------------------------------------------------------
     Down-arrow chevron - arrow-to-bottom-to-center / reverse on scroll
     ------------------------------------------------------------------ */
  var heroArrow = $('#heroArrow');
  var heroSection = $('.timeline-hero');
  var arrowState = 'top';

  function playArrow(state) {
    if (!heroArrow) { return; }
    heroArrow.classList.remove('anim-down', 'anim-up');
    void heroArrow.offsetWidth; /* restart the keyframe */
    heroArrow.classList.add(state === 'bottom' ? 'anim-down' : 'anim-up');
    arrowState = state;
  }

  function updateArrow() {
    if (!heroArrow || !heroSection) { return; }
    var threshold = heroSection.offsetTop + heroSection.offsetHeight - 140;
    var past = window.scrollY > threshold;
    if (past && arrowState !== 'bottom') { playArrow('bottom'); }
    else if (!past && arrowState !== 'top') { playArrow('top'); }
  }

  /* ------------------------------------------------------------------
     Timeline - reveal-on-scroll, infinite scroll, entry factory
     ------------------------------------------------------------------ */
  var timeline = $('#timeline');
  var scrollTrigger = $('#infinitescrollTrigger');
  var triggerLabel = $('#triggerLabel');
  var timelineCount = $('#timelineCount');
  var cursorDate = new Date();
  var isLoadingMore = false;
  var totalEntries = CASE_POOL.length + $$('.timeline-case').length;

  function shiftCursorDate() {
    cursorDate.setDate(cursorDate.getDate() - (1 + Math.round(Math.random())));
  }

  function formatDateParts(date) {
    return {
      day: String(date.getDate()).padStart(2, '0'),
      month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()]
    };
  }

  function buildCase(data) {
    shiftCursorDate();
    var parts = formatDateParts(cursorDate);

    var article = document.createElement('article');
    article.className = 'timeline-case just-appended';

    var ribbon = data.award && RIBBON_CLASS[data.award]
      ? '<span class="ribbon ' + RIBBON_CLASS[data.award] + ' ribbon--small" aria-hidden="true">' +
        RIBBON_TEXT[data.award] + '</span>'
      : '';

    article.innerHTML =
      '<div class="timeline-case__row">' +
        '<p class="timeline-case__date">' +
          '<span class="timeline-case__date--day">' + parts.day + '</span>' +
          '<span class="timeline-case__date--month">' + parts.month + '</span>' +
        '</p>' +
        '<a class="timeline-case__glitter-img" href="#">' +
          '<span class="case-art case-art--' + data.art + ' pixel-pattern" aria-hidden="true"></span>' +
          ribbon +
          '<span class="timeline-case__glitter-img__buttons-container"><span class="view-btn">View case</span></span>' +
        '</a>' +
        '<div class="timeline-case__glitter-scorecard">' +
          '<p class="glitter-scorecard__item"><span class="glitter-scorecard__score">' + data.score + '</span><span class="glitter-scorecard__label">Avg score</span></p>' +
          '<p class="glitter-scorecard__item"><span class="glitter-scorecard__days">' + data.days + '</span><span class="glitter-scorecard__label">Days in voting</span></p>' +
        '</div>' +
      '</div>' +
      '<div class="timeline-case__details">' +
        '<h3 class="timeline-case__title"><a href="#">' + data.title + '</a></h3>' +
        '<p class="timeline-case__profile">' + data.studio + '</p>' +
        '<span class="timeline-case__details-award">' + data.awardLabel + '</span>' +
      '</div>';

    return article;
  }

  function appendBatch(count) {
    if (!timeline) { return; }
    var batch = CASE_POOL.splice(0, count);
    batch.forEach(function (data) {
      timeline.appendChild(buildCase(data));
    });
    observeReveals();
    updateEntryCount();
  }

  function finishLoadingState(done) {
    var spinner = scrollTrigger ? $('.spinner', scrollTrigger) : null;
    if (spinner) { spinner.hidden = true; }
    isLoadingMore = false;
    if (done && triggerLabel && scrollTrigger) {
      triggerLabel.textContent = 'You have reached the beginning of the archive';
      scrollTrigger.classList.add('is-done');
      scrollTrigger.removeAttribute('role');
      scrollTrigger.removeAttribute('tabindex');
      scrollTrigger.setAttribute('aria-label', 'End of the timeline');
    }
  }

  function loadMore() {
    if (isLoadingMore) { return; }
    if (!CASE_POOL.length) {
      finishLoadingState(true);
      return;
    }
    isLoadingMore = true;
    var spinner = scrollTrigger ? $('.spinner', scrollTrigger) : null;
    if (triggerLabel) { triggerLabel.textContent = 'Loading'; }
    if (spinner) { spinner.hidden = false; }

    /* Stand-in for GET /api/timeline/?offset=N&limit=4 */
    var delay = prefersReducedMotion ? 60 : 900;
    window.setTimeout(function () {
      appendBatch(Math.min(4, CASE_POOL.length));
      finishLoadingState(!CASE_POOL.length);
    }, delay);
  }

  function updateEntryCount() {
    if (!timelineCount) { return; }
    var shown = $$('.timeline-case:not([hidden])', timeline).length;
    timelineCount.textContent = 'Showing ' + shown + ' of ' + totalEntries + ' entries';
  }

  /* ------------------------------------------------------------------
     Reveal-on-scroll observer (page-transition language: translateY 70px)
     ------------------------------------------------------------------ */
  var revealObserver = null;

  function observeReveals() {
    var pending = $$('.reveal:not(.is-visible)');
    if (!pending.length) { return; }
    if (!('IntersectionObserver' in window)) {
      pending.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    }
    pending.forEach(function (el) { revealObserver.observe(el); });
  }

  function initInfiniteScroll() {
    if (!scrollTrigger) { return; }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { loadMore(); }
        });
      }, { rootMargin: '240px 0px' });
      io.observe(scrollTrigger);
    } else {
      showToast('This browser lacks IntersectionObserver — use the Load more tile.');
      loadMore();
    }
    scrollTrigger.addEventListener('click', loadMore);
    scrollTrigger.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        loadMore();
      }
    });
  }

  /* ------------------------------------------------------------------
     Cookie notice (localStorage persisted)
     ------------------------------------------------------------------ */
  var cookieNotice = $('#cookieNotice');
  var cookieAccept = $('#cookieAccept');
  var COOKIE_KEY = 'fwa-rebuild-notice-ok';

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  function initCookieNotice() {
    if (!cookieNotice || !cookieAccept) { return; }
    if (storageGet(COOKIE_KEY) === 'yes') { return; }
    cookieNotice.hidden = false;
    window.setTimeout(function () {
      cookieNotice.classList.add('is-visible');
    }, prefersReducedMotion ? 60 : 800);

    cookieAccept.addEventListener('click', function () {
      cookieNotice.classList.remove('is-visible');
      storageSet(COOKIE_KEY, 'yes');
      window.setTimeout(function () {
        cookieNotice.hidden = true;
      }, prefersReducedMotion ? 0 : 240);
    });
  }

  /* ------------------------------------------------------------------
     Video modal (.youtube-overlay)
     ------------------------------------------------------------------ */
  var videoOverlay = $('#videoOverlay');
  var videoClose = $('#videoClose');
  var lastFocused = null;

  function openVideo() {
    if (!videoOverlay) { return; }
    lastFocused = document.activeElement;
    videoOverlay.classList.add('is-open');
    videoOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (videoClose) { videoClose.focus(); }
  }

  function closeVideo() {
    if (!videoOverlay || !videoOverlay.classList.contains('is-open')) { return; }
    videoOverlay.classList.remove('is-open');
    videoOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocused && typeof lastFocused.focus === 'function') { lastFocused.focus(); }
  }

  /* ------------------------------------------------------------------
     Search overlay + live timeline filtering
     ------------------------------------------------------------------ */
  var searchToggleBtn = $('#searchToggle');
  var searchPage = $('#searchPage');
  var searchInput = $('#searchInput');
  var searchResultHead = $('#searchResultHead');

  function closeSearch() {
    document.body.classList.remove('search-open');
    if (searchPage) { searchPage.setAttribute('aria-hidden', 'true'); }
    if (searchToggleBtn) { searchToggleBtn.setAttribute('aria-expanded', 'false'); }
  }

  function openSearch() {
    closeMenu();
    closeFilters();
    document.body.classList.add('search-open');
    if (searchPage) { searchPage.setAttribute('aria-hidden', 'false'); }
    if (searchToggleBtn) { searchToggleBtn.setAttribute('aria-expanded', 'true'); }
    window.setTimeout(function () {
      if (searchInput) { searchInput.focus(); }
    }, prefersReducedMotion ? 30 : 420);
  }

  function applySearchFilter(query) {
    if (!timeline) { return; }
    var cases = $$('.timeline-case', timeline);
    var term = query.trim().toLowerCase();
    var matches = 0;

    cases.forEach(function (article) {
      var haystack = article.textContent.toLowerCase();
      var hit = !term || haystack.indexOf(term) !== -1;
      article.hidden = !hit;
      if (hit) { matches += 1; }
    });

    if (searchResultHead) {
      searchResultHead.textContent = term
        ? matches + ' result' + (matches === 1 ? '' : 's') + ' for "' + query.trim() + '"'
        : 'Type to filter by project title or studio.';
    }
    updateEntryCount();
  }

  /* ------------------------------------------------------------------
     Demo actions + placeholder links
     ------------------------------------------------------------------ */
  var DEMO_MESSAGES = {
    submit: 'Case submission is out of scope for this rebuild.',
    signin: 'Accounts are not part of this rebuild sample.',
    credits: 'Full credits are listed on the original case page.',
    visit: 'This rebuild stops at the gallery — no case pages included.'
  };

  function initDemoActions() {
    $$('[data-demo-action]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        showToast(DEMO_MESSAGES[el.getAttribute('data-demo-action')] || DEMO_MESSAGES.visit);
      });
    });
  }

  function initPlaceholderLinks() {
    document.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href="#"]') : null;
      if (link) {
        event.preventDefault();
      }
    });
  }

  /* ------------------------------------------------------------------
     Global wiring
     ------------------------------------------------------------------ */
  function initGlobalKeys() {
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') { return; }
      if (videoOverlay && videoOverlay.classList.contains('is-open')) { closeVideo(); return; }
      if (document.body.classList.contains('search-open')) { closeSearch(); return; }
      if (document.body.classList.contains('filters-open')) { closeFilters(); return; }
      if (document.body.classList.contains('menu-open')) { closeMenu(); }
    });
  }

  function init() {
    initHeroDate();

    if (burgerButton) { burgerButton.addEventListener('click', toggleMenu); }
    if (filterActivator) { filterActivator.addEventListener('click', openFilters); }

    var filterClose = $('#filterClose');
    if (filterClose) { filterClose.addEventListener('click', closeFilters); }

    buildDateFilters();

    filterPanel.addEventListener('change', updateFilterCount);

    var filterApply = $('#filterApply');
    if (filterApply) {
      filterApply.addEventListener('click', function () {
        var awards = $$('input[name="award"]:checked', filterPanel).map(function (input) {
          return input.value;
        });
        if (!awards.length) {
          showToast('Showing every entry in the timeline.');
        } else {
          showToast('Award filters applied: ' + awards.join(', ') + '.');
        }
        closeFilters();
      });
    }

    var filterClear = $('#filterClear');
    if (filterClear) {
      filterClear.addEventListener('click', function () {
        $$('input[type="checkbox"]', filterPanel).forEach(function (input) {
          input.checked = false;
        });
        updateFilterCount();
        showToast('All filters cleared.');
      });
    }

    if (searchToggleBtn) { searchToggleBtn.addEventListener('click', openSearch); }
    var searchClose = $('#searchClose');
    if (searchClose) { searchClose.addEventListener('click', closeSearch); }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        applySearchFilter(searchInput.value);
      });
    }

    var heroArrowWrap = $('#heroArrowWrap');
    if (heroArrowWrap) {
      heroArrowWrap.addEventListener('click', function () {
        var target = $('.timeline-section');
        if (target) { target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }); }
      });
    }

    var playButton = $('.trigger-play');
    if (playButton) { playButton.addEventListener('click', openVideo); }
    if (videoClose) { videoClose.addEventListener('click', closeVideo); }
    if (videoOverlay) {
      videoOverlay.addEventListener('click', function (event) {
        if (event.target === videoOverlay) { closeVideo(); }
      });
    }

    if (promoSlider) {
      startSlides();
      promoSlider.addEventListener('mouseenter', stopSlides);
      promoSlider.addEventListener('mouseleave', startSlides);
    }

    window.addEventListener('scroll', updateArrow, { passive: true });
    updateArrow();

    observeReveals();
    initInfiniteScroll();
    initCookieNotice();
    initDemoActions();
    initPlaceholderLinks();
    initGlobalKeys();
    updateEntryCount();

    window.addEventListener('load', function () {
      document.body.classList.remove('preload');
      document.body.classList.add('is-loaded');
    });

    /* Safety net: never leave the page stuck pre-intro if load already fired. */
    if (document.readyState === 'complete') {
      document.body.classList.remove('preload');
      document.body.classList.add('is-loaded');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
