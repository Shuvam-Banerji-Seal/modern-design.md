/* ============================================================
   Hello Monday — design recreation, interaction layer.
   Mirrors the behaviors documented in websites/hellomonday/design.md:
   countdown chip, rotating hero word, ambient background canvas,
   menu blob curtain, paper page-wipe, scroll reveals, back-to-top.
   GSAP is loaded from a CDN and treated as optional everywhere.
   ============================================================ */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. Helpers & environment
     --------------------------------------------------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const gsapRef = window.gsap; // GSAP 3 exports an object, not a function
  const hasGsap = !!(gsapRef && typeof gsapRef.to === "function");
  const hasScrollTo = hasGsap && typeof window.ScrollToPlugin !== "undefined";
  if (hasScrollTo) {
    gsapRef.registerPlugin(window.ScrollToPlugin);
  }

  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp01 = (t) => Math.min(1, Math.max(0, t));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function scrollToY(targetY) {
    if (!reduceMotion && hasScrollTo) {
      window.gsap.to(window, {
        duration: 0.9,
        scrollTo: { y: targetY, autoKill: true },
        ease: "power3.out"
      });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
  }

  /* ---------------------------------------------------------
     1. Countdown — "X days until Monday"
     --------------------------------------------------------- */
  (function initCountdown() {
    const el = $("#countdownDisplay");
    if (!el) return;

    function daysUntilMonday() {
      const now = new Date();
      const day = now.getDay(); // 0 Sun … 6 Sat
      let diff = (8 - day) % 7 || 7; // Monday = 1 → next occurrence
      return diff;
    }

    const n = daysUntilMonday();
    const unit = n === 1 ? "day" : "days";
    el.textContent = n + " " + unit + " until Monday";
  })();

  /* ---------------------------------------------------------
     2. Intro overlay → logo reveal → headline reveal
     Timeline per spec: intro panel fades once, then the corner
     logo fades in and the hero headline animates to opacity 1.
     --------------------------------------------------------- */
  (function initIntroSequence() {
    const intro = $("#introOverlay");
    const logo = $(".site-header .logo");
    const headline = $(".HeroModule .headline");

    function finishIntro() {
      if (logo) logo.classList.add("is-in");
      if (headline && !reduceMotion && hasGsap) {
        window.gsap.fromTo(
          headline,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
        );
      } else if (headline) {
        headline.style.opacity = "1";
      }
    }

    if (reduceMotion) {
      if (intro) intro.style.display = "none";
      finishIntro();
      return;
    }

    if (!intro) {
      finishIntro();
      return;
    }

    requestAnimationFrame(() => intro.classList.add("is-active"));

    window.setTimeout(() => {
      intro.classList.remove("is-active");
      window.setTimeout(() => {
        intro.style.display = "none";
      }, 900);
      finishIntro();
    }, 1400);
  })();

  /* ---------------------------------------------------------
     3. Rotating hero word ("Branding" → next craft…)
     --------------------------------------------------------- */
  (function initWordRotator() {
    const h1 = $("#heroWord");
    if (!h1) return;

    const words = (h1.getAttribute("data-words") || h1.textContent)
      .split("|")
      .map((w) => w.trim())
      .filter(Boolean);
    if (words.length < 2 || reduceMotion) return;

    let index = 0;
    let busy = false;

    function swap() {
      if (busy) return;
      busy = true;
      index = (index + 1) % words.length;
      const next = words[index];

      if (hasGsap) {
        window.gsap.to(h1, {
          yPercent: -40,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          onComplete() {
            h1.textContent = next;
            window.gsap.fromTo(
              h1,
              { yPercent: 40, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.45,
                ease: "power3.out",
                onComplete() {
                  busy = false;
                }
              }
            );
          }
        });
      } else {
        h1.style.transition = "opacity 0.3s linear";
        h1.style.opacity = "0";
        window.setTimeout(() => {
          h1.textContent = next;
          h1.style.opacity = "1";
          busy = false;
        }, 320);
      }
    }

    window.setInterval(swap, 2600);
  })();

  /* ---------------------------------------------------------
     4. Ambient hero canvas (BackgroundRenderer homage).
     Soft blobs drift behind the hero instead of the looping MP4.
     --------------------------------------------------------- */
  (function initHeroCanvas() {
    const canvas = $("#HeroCanvas");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function sizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * DPR);
      canvas.height = Math.round(rect.height * DPR);
    }
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);

    const palette = [
      { rgb: "175,238,238", r: 0.55, sx: 0.21, sy: 0.30, ax: 0.10, ay: 0.07, sp: 0.00042 },
      { rgb: "219,112,147", r: 0.34, sx: 0.72, sy: 0.62, ax: 0.08, ay: 0.11, sp: -0.00031 },
      { rgb: "243,144,150", r: 0.44, sx: 0.45, sy: 0.80, ax: 0.12, ay: 0.06, sp: 0.00024 },
      { rgb: "201,201,197", r: 0.50, sx: 0.85, sy: 0.18, ax: 0.06, ay: 0.09, sp: -0.00018 }
    ];

    let running = true;
    let rafId = 0;

    function draw(now) {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const b of palette) {
        const cx = (b.sx + Math.sin(now * b.sp) * b.ax) * w;
        const cy = (b.sy + Math.cos(now * b.sp * 1.4) * b.ay) * h;
        const rad = b.r * Math.min(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, "rgba(" + b.rgb + ",0.75)");
        grad.addColorStop(1, "rgba(" + b.rgb + ",0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    // Pause offscreen work.
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const shouldRun = entry.isIntersecting;
          if (shouldRun && !running) {
            running = true;
            rafId = requestAnimationFrame(draw);
          } else if (!shouldRun && running) {
            running = false;
            cancelAnimationFrame(rafId);
          }
        });
      });
      io.observe(canvas);
    }
  })();

  /* ---------------------------------------------------------
     5. Menu open/close — burger toggles the full-screen nav.
     The MainMenu canvas paints an expanding ink circle that
     stands in for the original Paper.js blob morph.
     --------------------------------------------------------- */
  (function initMenu() {
    const burger = $(".mobile-burger");
    const overlay = $("#menuOverlay");
    const closeIcon = $(".mobile-burger .closeX");
    const menuCanvasWrap = $(".MainMenu");
    if (!burger || !overlay) return;

    const canvas = menuCanvasWrap ? menuCanvasWrap.querySelector("canvas") : null;
    const ctx = canvas ? canvas.getContext("2d") : null;

    function paintBlob(progress) {
      if (!ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
      if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (progress <= 0) return;
      const maxR = Math.hypot(w, h) * 0.72;
      const grad = ctx.createRadialGradient(
        w - 90, 70, 0,
        w - 90, 70, maxR * clamp01(progress)
      );
      grad.addColorStop(0, "#191919");
      grad.addColorStop(0.82, "#191919");
      grad.addColorStop(1, "rgba(25,25,25,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function animateBlob(from, to, duration, done) {
      if (reduceMotion) { paintBlob(to); if (done) done(); return; }
      const t0 = performance.now();
      (function frame(now) {
        const p = clamp01((now - t0) / duration);
        paintBlob(from + (to - from) * easeOutCubic(p));
        if (p < 1) {
          requestAnimationFrame(frame);
        } else if (done) {
          done();
        }
      })(t0);
    }

    let open = false;

    function setOpen(state) {
      open = state;
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      overlay.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-is-open", open);
      if (closeIcon) closeIcon.classList.toggle("is-on", open);
      if (open) {
        overlay.classList.add("is-open");
        animateBlob(0, 1, 550);
      } else {
        animateBlob(1, 0, 420, () => overlay.classList.remove("is-open"));
      }
    }

    burger.addEventListener("click", () => setOpen(!open));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    });

    $$("#menuOverlay a[data-nav]").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    // Keep last frame crisp across resizes while closed.
    window.addEventListener("resize", () => {
      if (!open) paintBlob(0);
    });
  })();

  /* ---------------------------------------------------------
     6. Paper page-wipe on internal navigation.
     Internal [data-nav] links paint an expanding disc using the
     target section's data-color, snap-scroll, then retract.
     --------------------------------------------------------- */
  (function initPageWipe() {
    const canvas = document.querySelector("canvas.PageWipe");
    const links = $$("a[data-nav]");
    if (!canvas || links.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || reduceMotion) return;

    function sizeWipe() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sizeWipe();
    window.addEventListener("resize", sizeWipe);

    let wiping = false;

    function runWipe(colorHex, midCallback) {
      if (wiping) return;
      wiping = true;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const maxR = Math.hypot(w / 2, h / 2) * 2.05;

      function paint(p, reverse) {
        ctx.clearRect(0, 0, w, h);
        const eased = easeOutCubic(clamp01(p));
        const r = reverse ? maxR * (1 - eased) : maxR * eased;
        ctx.globalAlpha = 1;
        ctx.fillStyle = colorHex;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, Math.max(r, 0), 0, Math.PI * 2);
        ctx.fill();
      }

      const growDur = 620;
      const shrinkDur = 560;
      let start = null;

      function stepGrow(ts) {
        if (start === null) start = ts;
        const p = clamp01((ts - start) / growDur);
        paint(p, false);
        if (p < 1) {
          requestAnimationFrame(stepGrow);
        } else {
          midCallback();
          start = null;
          requestAnimationFrame(function stepShrink(ts2) {
            if (start === null) start = ts2;
            const q = clamp01((ts2 - start) / shrinkDur);
            paint(q, true);
            if (q < 1) {
              requestAnimationFrame(stepShrink);
            } else {
              ctx.clearRect(0, 0, w, h);
              wiping = false;
            }
          });
        }
      }
      requestAnimationFrame(stepGrow);
    }

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const hash = link.getAttribute("href") || "";
        if (hash.charAt(0) !== "#") return;
        const target = document.querySelector(hash);
        if (!target || hash === "#top") return;
        e.preventDefault();

        const color = target.getAttribute("data-color") || "#ffffff";
        const top = target.getBoundingClientRect().top + window.pageYOffset;

        runWipe(color, () => {
          window.scrollTo(0, top);
          history.replaceState(null, "", hash);
        });
      });
    });
  })();

  /* ---------------------------------------------------------
     7. Scroll reveals via IntersectionObserver
     --------------------------------------------------------- */
  (function initReveals() {
    const targets = $$(".reveal");
    if (targets.length === 0) return;
    targets.forEach((el) => el.classList.add("in-view"));
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    // Re-arm after the intro forced them visible, so scrolling reveals fire.
    window.setTimeout(() => {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.remove("in-view");
          io.observe(el);
        }
      });
    }, 1600);
  })();

  /* ---------------------------------------------------------
     8. Back to top — label slides up near the footer,
     click tweens back to the top of the page.
     --------------------------------------------------------- */
  (function initBackToTop() {
    const btn = $(".back-to-top");
    if (!btn) return;

    btn.addEventListener("click", () => scrollToY(0));

    if (!("IntersectionObserver" in window)) {
      btn.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          btn.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    io.observe($(".Footer") || btn);
  })();

  /* ---------------------------------------------------------
     9. Deep-dive play / pause — freezes the drifting blobs.
     --------------------------------------------------------- */
  (function initPlayPause() {
    const btn = $(".play-pause");
    const stage = $("#deepDiveVisual");
    if (!btn || !stage) return;

    btn.addEventListener("click", () => {
      const paused = btn.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", String(paused));
      btn.setAttribute(
        "aria-label",
        paused ? "Resume background motion" : "Pause background motion"
      );
      $$(".drift", stage).forEach((d) => {
        d.style.animationPlayState = paused ? "paused" : "running";
      });
    });
  })();

  /* ---------------------------------------------------------
     10. Footer year
     --------------------------------------------------------- */
  (function initYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  })();
})();
