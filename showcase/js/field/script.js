/* ==========================================================================
   FIELD.IO — design recreation · script.js
   Behavior mirrors design.md §JavaScript & Libraries:
   plain inline-style logic only — no animation frameworks. The original
   ships no Three.js / GSAP / Lottie; motion is opacity + transform.
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1. Hero carousel — stacked absolute slides, opacity cross-fade,
        per-slide tag pill revealed with the staggered enter wave.
     ------------------------------------------------------------------ */
  function initCarousel() {
    var stage = $("[data-hero-stage]");
    var slides = $$("[data-slide]");
    var dots = $$("[data-dot]");
    if (!stage || slides.length === 0) return;

    var index = 0;
    var total = slides.length;
    var interval = 6000;
    var timer = null;

    // Alternate the three staggered durations observed in the source dump.
    var staggerDurations = ["0.5s", "1s", "1.5s"];

    function activate(next) {
      var prev = index;
      if (next === prev) return;

      slides[prev].classList.remove("is-active");
      slides[prev].setAttribute("aria-hidden", "true");

      var slide = slides[next];
      slide.classList.add("is-active");
      slide.removeAttribute("aria-hidden");

      // Re-trigger the pill's staggered enter each time a slide becomes live.
      var pill = $(".pill-tag", slide);
      if (pill && !reducedMotion) {
        pill.style.animation = "none";
        // Force a reflow so the keyframes restart cleanly.
        void pill.offsetWidth;
        pill.style.animation =
          "hero-enter " +
          staggerDurations[next % staggerDurations.length] +
          " cubic-bezier(0.25, 1, 0.5, 1) 300ms both";
      }

      if (dots[next]) {
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === next);
          dot.setAttribute("aria-selected", i === next ? "true" : "false");
        });
      }

      index = next;
    }

    function goTo(next) {
      activate((next + total) % total);
      restart();
    }

    function tick() {
      activate((index + 1) % total);
    }

    function restart() {
      if (timer) window.clearInterval(timer);
      if (reducedMotion) return; // static presentation when motion is reduced
      timer = window.setInterval(tick, interval);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { goTo(i); });
    });

    // Pause cycling while the tab is hidden to keep timing honest.
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (timer) window.clearInterval(timer);
        timer = null;
      } else {
        restart();
      }
    });

    // Swipe support on touch devices.
    var startX = null;
    stage.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48) goTo(index + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });

    restart();
  }

  /* ------------------------------------------------------------------
     2. Mobile menu toggle
     ------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = $("[data-nav-toggle]");
    var menu = $("[data-mobile-menu]");
    if (!toggle || !menu) return;

    var open = false;
    var closeTimer = null;

    function setOpen(next) {
      open = next;
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

      if (open) {
        if (closeTimer) window.clearTimeout(closeTimer);
        menu.hidden = false;
        // Next frame so the opacity transition can play from 0.
        window.requestAnimationFrame(function () {
          menu.classList.add("is-open");
        });
        document.body.style.overflow = "hidden";
      } else {
        menu.classList.remove("is-open");
        document.body.style.overflow = "";
        closeTimer = window.setTimeout(function () {
          if (!open) menu.hidden = true;
        }, 320);
      }
    }

    toggle.addEventListener("click", function () { setOpen(!open); });

    $$(".menu-link", menu).forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------
     3. Header state after leaving the hero
     ------------------------------------------------------------------ */
  function initHeaderState() {
    var header = $("[data-header]");
    var hero = $(".hero");
    if (!header) return;

    var threshold = hero ? hero.offsetHeight * 0.6 : 80;

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > threshold);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      threshold = hero ? hero.offsetHeight * 0.6 : 80;
      onScroll();
    });
    onScroll();
  }

  /* ------------------------------------------------------------------
     4. Scroll reveals — sections fade-rise once, via IntersectionObserver
     ------------------------------------------------------------------ */
  function initReveals() {
    var targets = $$("[data-reveal]");
    if (targets.length === 0) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
        el.style.opacity = "1";
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     5. Work filter chips — show/hide cards, replaying the stagger wave
     ------------------------------------------------------------------ */
  function initFilters() {
    var chips = $$("[data-filter]");
    var cards = $$("[data-project-grid] .project-card");
    var countEl = $("[data-work-count]");
    if (chips.length === 0 || cards.length === 0) return;

    var delays = [0, 60, 120, 180, 240, 300];
    var durs = ["0.5s", "1s", "1.5s"];

    function apply(filter) {
      var shown = 0;

      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;

        card.classList.remove("is-shown");
        card.classList.toggle("is-hidden", !match);

        if (match) {
          // Restart the enter animation with the source's alternating timings.
          void card.offsetWidth;
          card.style.setProperty("--enter-delay", (delays[shown % delays.length] / 1000) + "s");
          card.style.setProperty("--enter-dur", durs[shown % durs.length]);
          card.classList.add("is-shown");
          shown += 1;
        }
      });

      if (countEl) {
        countEl.textContent = shown + (shown === 1 ? " Project" : " Projects");
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        apply(chip.getAttribute("data-filter"));
      });
    });

    // Initial pass marks everything visible without hiding anything.
    cards.forEach(function (card) { card.classList.add("is-shown"); });
  }

  /* ------------------------------------------------------------------
     6. Client ticker — duplicate the track so translateX(-50%) loops
     ------------------------------------------------------------------ */
  function initTicker() {
    var track = $("[data-ticker-track]");
    if (!track) return;

    track.innerHTML += track.innerHTML;
    track.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------
     7. Cookie notice (klaro-style)
     ------------------------------------------------------------------ */
  function initCookieNotice() {
    var note = $("[data-cookie]");
    if (!note) return;

    var KEY = "field-recreation-consent";

    var stored = null;
    try { stored = window.localStorage.getItem(KEY); } catch (err) { stored = null; }
    if (stored) return;

    window.setTimeout(function () {
      note.hidden = false;
      window.requestAnimationFrame(function () {
        note.classList.add("is-visible");
      });
    }, 1200);

    function dismiss(value) {
      note.classList.remove("is-visible");
      window.setTimeout(function () { note.hidden = true; }, 320);
      try { window.localStorage.setItem(KEY, value); } catch (err) { /* storage unavailable */ }
    }

    var ok = $("[data-cookie-ok]", note);
    var no = $("[data-cookie-no]", note);
    if (ok) ok.addEventListener("click", function () { dismiss("accepted"); });
    if (no) no.addEventListener("click", function () { dismiss("declined"); });
  }

  /* ------------------------------------------------------------------
     8. Scroll-spy — highlight the nav link of the section in view
     ------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = $$(".nav-link[href^='#']");
    if (links.length === 0 || !("IntersectionObserver" in window)) return;

    var map = {};
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) map[id] = link;
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = map[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    Object.keys(map).forEach(function (id) {
      spy.observe(document.getElementById(id));
    });
  }

  /* ------------------------------------------------------------------
     9. Footer year
     ------------------------------------------------------------------ */
  function initYear() {
    var el = $("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function boot() {
    initCarousel();
    initMobileMenu();
    initHeaderState();
    initReveals();
    initFilters();
    initTicker();
    initCookieNotice();
    initScrollSpy();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
