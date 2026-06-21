/* ============================================================
   ToyFight — rebuild showcase script
   Implements the behaviors specified in websites/toyfight/design.md:
   - intro loader (TransitionMaskWrapper bars + LOADING/PLS/WAIT pill)
   - mobile nav toggle (MobileNav off-canvas panel)
   - footer tagline word rotator (FooterTaglineWord ticker)
   - hero year caption ticker (mix-blend-mode difference caption)
   - Lenis smooth scroll (CDN) with custom lerp fallback
   - GSAP ScrollTrigger reveals + CustomEase registration
   - pinned-section eligibility flag (>=1280px x >=950px)
   - hero canvas scene (mouse-reactive orbs standing in for Spline)
   - CRT / disco / bw easter eggs toggled on <html>

   Libraries load from jsDelivr before this file and are
   feature-detected throughout: if any CDN request fails every
   behavior still works through local fallbacks.
   ============================================================ */

(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  var reducedMotion = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* --- Library detection (CDN scripts run before this file) ------ */
  var hasGsap = typeof window.gsap !== "undefined";
  var hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";
  if (hasST && typeof window.gsap.registerPlugin === "function") {
    window.gsap.registerPlugin(window.ScrollTrigger);
    try {
      if (typeof window.CustomEase !== "undefined") {
        /* spec registers CustomEase as "_CE"; out-expo-ish curve */
        window.CustomEase.create("_CE", "M0,0 C0.19,1 0.22,1 1,1");
      }
    } catch (err) { /* ease name already registered */ }
  }

  /* ---------------------------------------------------------------
     1. Intro loader — mask bars scaleX 0 -> 1.05 with stagger,
        pill letters rise, bars retract. Skipped under reduced motion.
     --------------------------------------------------------------- */
  var mask = $("#transition-mask");
  var introPlayed = false;
  function playIntro() {
    if (!mask || reducedMotion || introPlayed) return;
    introPlayed = true;
    mask.classList.add("is-active");
    setTimeout(function () {
      mask.classList.remove("is-active");
    }, 1150);
  }
  playIntro();

  /* ---------------------------------------------------------------
     2. Mobile nav (MobileNav) — Menu/Close label swap is pure CSS,
        driven by aria-expanded on the toggle button.
     --------------------------------------------------------------- */
  var navToggle = $("#mobile-toggle");
  var mobileNav = $("#mobile-nav");
  function setMobileNav(open) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
  }
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      setMobileNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (event) {
      if (event.target && event.target.closest &&
          event.target.closest("a")) {
        setMobileNav(false);
      }
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMobileNav(false);
    });
  }

  /* ---------------------------------------------------------------
     3. Footer tagline rotator — spec swaps the visible word every
        ~2s; outgoing word fades/slides out, incoming fades in.
     --------------------------------------------------------------- */
  var tagEl = $("#tagline-word");
  if (tagEl) {
    var tagWords = ["studio", "agency", "makers", "designers", "collective"];
    var tagIndex = 0;
    setInterval(function () {
      tagIndex = (tagIndex + 1) % tagWords.length;
      tagEl.classList.add("is-swapping");       /* fade/slide out */
      setTimeout(function () {
        tagEl.textContent = tagWords[tagIndex]; /* swap mid-flight */
        tagEl.classList.remove("is-swapping");  /* settle back in */
      }, 230);
    }, 2400);
  }

  /* ---------------------------------------------------------------
     4. Hero year caption — cycles three terminal-style strings;
        readability handled by mix-blend-mode: difference in CSS.
     --------------------------------------------------------------- */
  var yearEl = $("#hero-year");
  if (yearEl) {
    var yearStates = ["2026", "LOADING…", "PLS WAIT"];
    var yearIndex = 0;
    setInterval(function () {
      yearIndex = (yearIndex + 1) % yearStates.length;
      yearEl.textContent = yearStates[yearIndex];
    }, 2600);
  }

  /* ---------------------------------------------------------------
     5. Smooth scroll — Lenis 1.0.42 via CDN with spec values
        (lerp 0.1, wheelMultiplier 1, touchMultiplier 1). Falls back
        to a local lerp loop; skipped under reduced motion.
     --------------------------------------------------------------- */
  var lenis = null;
  if (!reducedMotion && typeof window.Lenis === "function") {
    root.classList.add("lenis", "lenis-smooth");
    lenis = new window.Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1
    });
    if (hasGsap && typeof window.gsap.ticker !== "undefined") {
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var lenisRaf = function (now) {
        lenis.raf(now);
        window.requestAnimationFrame(lenisRaf);
      };
      window.requestAnimationFrame(lenisRaf);
    }
  } else if (!reducedMotion) {
    /* Local lerp stand-in. Resyncs whenever the page scrolls
       natively (anchor jumps, keyboard) so it never fights the
       browser — fixes the snap-back bug of naive loops. */
    root.classList.add("lenis", "lenis-smooth");
    var scrollTarget = window.scrollY || 0;
    var scrollCurrent = scrollTarget;
    var lastWritten = scrollTarget;
    function maxScroll() {
      var h = doc.documentElement.scrollHeight || doc.body.scrollHeight || 0;
      return Math.max(0, h - window.innerHeight);
    }
    window.addEventListener("wheel", function (event) {
      if (event.target && event.target.closest &&
          event.target.closest("[data-lenis-prevent]")) return;
      scrollTarget = clamp(scrollTarget + event.deltaY, 0, maxScroll());
    }, { passive: true });
    var lerpLoop = function () {
      if (Math.abs(window.scrollY - lastWritten) > 2) {
        scrollTarget = scrollCurrent = window.scrollY;
      }
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.1;
      if (Math.abs(scrollTarget - scrollCurrent) < 0.5) {
        scrollCurrent = scrollTarget;
      }
      if (scrollCurrent !== lastWritten) {
        window.scrollTo(0, scrollCurrent);
        lastWritten = scrollCurrent;
      }
      window.requestAnimationFrame(lerpLoop);
    };
    window.requestAnimationFrame(lerpLoop);
  }

  /* ---------------------------------------------------------------
     6. Scroll reveals — GSAP ScrollTrigger.batch when available
        (spec behavior), IntersectionObserver otherwise. JS only adds
        .is-visible; the CSS transition owns the tween.
     --------------------------------------------------------------- */
  var revealEls = $all("[data-reveal], [data-reveal-child]");
  function revealNow(el, extra) {
    var delay = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
    setTimeout(function () {
      el.classList.add("is-visible");
    }, delay + (extra || 0));
  }
  if (hasST && typeof window.ScrollTrigger.batch === "function") {
    window.ScrollTrigger.batch(revealEls, {
      start: "top 88%",
      once: true,
      onEnter: function (batch) {
        batch.forEach(function (el, i) { revealNow(el, i * 70); });
      }
    });
  } else if ("IntersectionObserver" in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealNow(entry.target, 0);
        revealIO.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* HorizontalRule — scaleX 0 -> 1 when in view (spec services rule) */
  $all(".rule").forEach(function (ruleEl) {
    if ("IntersectionObserver" in window) {
      var ruleIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          ruleIO.unobserve(entry.target);
        });
      }, { threshold: 0.4 });
      ruleIO.observe(ruleEl);
    } else {
      ruleEl.classList.add("is-visible");
    }
  });

  /* ---------------------------------------------------------------
     7. Pinned-section flag — spec pins intro/links sections only
        when viewport >= 1280px wide AND >= 950px tall.
     --------------------------------------------------------------- */
  function checkPinned() {
    var eligible = window.innerWidth >= 1280 && window.innerHeight >= 950;
    doc.body.classList.toggle("is-pinned-eligible", eligible);
  }
  checkPinned();
  window.addEventListener("resize", checkPinned);

  /* ---------------------------------------------------------------
     8. Hero canvas scene — soft drifting orbs with mouse parallax.
        A lightweight stand-in for the Spline scene described in the
        spec. DPR-aware, pauses off-screen, static under reduced motion.
     --------------------------------------------------------------- */
  var canvas = $("#hero-canvas");
  if (canvas && typeof canvas.getContext === "function") {
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = 0, ch = 0;
    var orbs = [
      { x: 0.28, y: 0.38, r: 0.42, c: "255,216,245", vx: 0.00016, vy: 0.00012, depth: 46 },
      { x: 0.72, y: 0.60, r: 0.38, c: "233,227,243", vx: -0.00014, vy: 0.00010, depth: 30 },
      { x: 0.56, y: 0.26, r: 0.30, c: "255,229,0",   vx: 0.00011, vy: -0.00013, depth: 58 },
      { x: 0.40, y: 0.74, r: 0.26, c: "253,237,212", vx: -0.00009, vy: -0.00011, depth: 36 }
    ];
    function sizeCanvas() {
      cw = canvas.clientWidth;
      ch = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(cw * dpr));
      canvas.height = Math.max(1, Math.round(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function drawScene(offX, offY) {
      ctx.clearRect(0, 0, cw, ch);
      for (var i = 0; i < orbs.length; i++) {
        var o = orbs[i];
        o.x += o.vx;
        o.y += o.vy;
        if (o.x < -0.15 || o.x > 1.15) o.vx *= -1;
        if (o.y < -0.15 || o.y > 1.15) o.vy *= -1;
        var cx = o.x * cw + offX * o.depth;
        var cy = o.y * ch + offY * o.depth;
        var radius = o.r * Math.max(cw, ch) * 0.5;
        var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, "rgba(" + o.c + ",0.55)");
        grad.addColorStop(1, "rgba(" + o.c + ",0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    sizeCanvas();
    drawScene(0, 0);
    if (!reducedMotion) {
      var mtx = 0, mty = 0, smx = 0, smy = 0, sceneRunning = true;
      window.addEventListener("mousemove", function (event) {
        mtx = event.clientX / window.innerWidth - 0.5;
        mty = event.clientY / window.innerHeight - 0.5;
      }, { passive: true });
      var sceneLoop = function () {
        if (sceneRunning) {
          smx += (mtx - smx) * 0.05;
          smy += (mty - smy) * 0.05;
          drawScene(smx, smy);
        }
        window.requestAnimationFrame(sceneLoop);
      };
      window.requestAnimationFrame(sceneLoop);
      if ("IntersectionObserver" in window && canvas.parentElement) {
        new IntersectionObserver(function (entries) {
          sceneRunning = entries[0].isIntersecting;
        }, { threshold: 0 }).observe(canvas.parentElement);
      }
    }
    window.addEventListener("resize", sizeCanvas);
  }

  /* ---------------------------------------------------------------
     9. Parallax scrub — spec pins/scrubs sections via ScrollTrigger;
        here two gentle scrubs run only when GSAP loaded and motion
        is allowed.
     --------------------------------------------------------------- */
  if (hasST && !reducedMotion) {
    window.gsap.to(".intro__inner", {
      yPercent: -6,
      ease: "none",
      scrollTrigger: {
        trigger: ".intro",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    window.gsap.to(".hero__center", {
      yPercent: 14,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  /* ---------------------------------------------------------------
     10. FX easter eggs — one-shot filter modes (~0.5s hold per spec),
         then CRT overlay toggle; C+R+T keys peek the overlay, Esc clears.
     --------------------------------------------------------------- */
  var fxModes = ["bw", "negative", "sepia", "blur", "pop", "disco"];
  var crtBtn = $("#crt-trigger");
  var fxIndex = -1;
  function clearFx() {
    fxModes.forEach(function (mode) { root.classList.remove(mode); });
  }
  if (crtBtn) {
    crtBtn.addEventListener("click", function () {
      clearFx();
      fxIndex = (fxIndex + 1) % (fxModes.length + 1);
      if (fxIndex < fxModes.length) {
        root.classList.add(fxModes[fxIndex]);
        setTimeout(clearFx, 500);
      } else {
        root.classList.toggle("crt");
      }
    });
  }
  var keysDown = {};
  doc.addEventListener("keydown", function (event) {
    var key = (event.key || "").toLowerCase();
    keysDown[key] = true;
    if (keysDown.c && keysDown.r && keysDown.t) root.classList.add("crt");
    if (key === "escape") { clearFx(); root.classList.remove("crt"); }
  });
  doc.addEventListener("keyup", function (event) {
    delete keysDown[(event.key || "").toLowerCase()];
  });

  /* ---------------------------------------------------------------
     11. Transition flash on in-page anchors — replays the mask bars
         briefly so navigation feels like the spec route change.
     --------------------------------------------------------------- */
  if (mask) {
    doc.addEventListener("click", function (event) {
      var link = event.target && event.target.closest &&
        event.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute("href");
      if (!href || href.length < 2) return;
      mask.classList.add("is-active");
      setTimeout(function () { mask.classList.remove("is-active"); }, 450);
    });
  }

  /* ---------------------------------------------------------------
     12. UI blip — the spec ships button click sounds; synthesized
         locally with WebAudio so no asset fetch is needed.
     --------------------------------------------------------------- */
  var audioCtx = null;
  $all(".play-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = audioCtx || new AC();
        var osc = audioCtx.createOscillator();
        var gainNode = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.value = 660;
        gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
          0.0001, audioCtx.currentTime + 0.08);
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.09);
      } catch (err) { /* audio unavailable — stay silent */ }
    });
  });

  /* ---------------------------------------------------------------
     13. Diagnostic surface for inspection.
     --------------------------------------------------------------- */
  window.__TF_SHOWCASE__ = {
    version: "2.0.0",
    designSource: "websites/toyfight/design.md",
    libraries: {
      gsap: hasGsap,
      scrollTrigger: hasST,
      customEase: typeof window.CustomEase !== "undefined",
      lenis: !!lenis
    },
    features: [
      "intro-loader", "mobile-nav", "tagline-rotator", "year-ticker",
      "smooth-scroll", "scroll-reveals", "pinned-flag", "hero-canvas",
      "parallax-scrub", "fx-easter-eggs", "transition-flash", "ui-blip"
    ]
  };

})();
