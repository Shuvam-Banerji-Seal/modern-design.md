/* ==========================================================================
   Sequence — design showcase recreation
   Behaviors observed in websites/sequence/design.md:
   - theme toggle persisting a data-theme attribute via cookie
   - dot-matrix background SVG whose rects breathe opacity on desynced loops
   - CSS marquee driven by @keyframes scroll-left (--speed: 26s)
   - nav disclosure chevrons rotating when menus open
   ========================================================================== */
(function () {
  "use strict";

  var THEME_COOKIE = "seq-theme";
  var COOKIE_MAX_AGE = 60 * 60 * 24 * 365; /* one year */

  /* ------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------ */
  function qs(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function readCookie(name) {
    var parts = document.cookie ? document.cookie.split("; ") : [];
    for (var i = 0; i < parts.length; i++) {
      var eq = parts[i].indexOf("=");
      if (eq === -1) continue;
      if (decodeURIComponent(parts[i].slice(0, eq)) === name) {
        return decodeURIComponent(parts[i].slice(eq + 1));
      }
    }
    return null;
  }

  function writeCookie(name, value) {
    document.cookie =
      encodeURIComponent(name) + "=" + encodeURIComponent(value) +
      "; path=/; max-age=" + COOKIE_MAX_AGE + "; SameSite=Lax";
  }

  /* Deterministic pseudo-random generator so the matrix looks identical
     between reloads, like a static asset would. */
  function makeRng(seed) {
    var state = seed >>> 0 || 1;
    return function () {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) {
    prefersReducedMotion = false;
  }

  /* ------------------------------------------------------------------
     Theme manager — mirrors useColorScheme writing data-theme to <html>
     and persisting the choice through a cookie.
     ------------------------------------------------------------------ */
  var ThemeManager = {
    init: function () {
      this.root = document.documentElement;
      this.button = qs("#theme-toggle");
      var stored = readCookie(THEME_COOKIE);
      var system = "light";

      if (!stored && window.matchMedia) {
        system = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }

      this.apply(stored || system, { persist: false });

      if (this.button) {
        this.button.addEventListener("click", this.toggle.bind(this));
      }
    },

    apply: function (theme, options) {
      this.theme = theme === "dark" ? "dark" : "light";
      this.root.setAttribute("data-theme", this.theme);

      if (!options || options.persist !== false) {
        writeCookie(THEME_COOKIE, this.theme);
      }
      this.syncButton();
    },

    syncButton: function () {
      if (!this.button) return;
      var dark = this.theme === "dark";
      this.button.setAttribute("aria-pressed", dark ? "true" : "false");
      this.button.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme"
      );
    },

    toggle: function () {
      this.apply(this.theme === "dark" ? "light" : "dark");
    }
  };

  /* ------------------------------------------------------------------
     Dot-matrix hero background — recreates the animated matrix.svg:
     sparse rounded squares whose opacity loops run out of phase at
     2.4s / 3.6s / 4.8s durations.
     ------------------------------------------------------------------ */
  var MatrixBackground = {
    SIZE: 1662,
    COLS: 44,
    DURATIONS: [2.4, 3.6, 4.8],

    build: function (host) {
      if (!host || host.dataset.matrixReady === "true") return;

      var svgNS = "http://www.w3.org/2000/svg";
      var svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 " + this.SIZE + " " + this.SIZE);
      svg.setAttribute("role", "presentation");
      svg.setAttribute("focusable", "false");

      var rng = makeRng(20260823);
      var cell = this.SIZE / this.COLS;

      for (var row = 0; row < this.COLS; row++) {
        for (var col = 0; col < this.COLS; col++) {
          /* keep the grid sparse like the source asset */
          if (rng() > 0.22) continue;

          var side = cell * (0.26 + rng() * 0.12);
          var rect = document.createElementNS(svgNS, "rect");
          rect.setAttribute("x", (col * cell + (cell - side) / 2).toFixed(1));
          rect.setAttribute("y", (row * cell + (cell - side) / 2).toFixed(1));
          rect.setAttribute("width", side.toFixed(1));
          rect.setAttribute("height", side.toFixed(1));
          rect.setAttribute("rx", (side * 0.3).toFixed(1));
          rect.setAttribute("fill", "var(--matrix-dot)");

          if (!prefersReducedMotion) {
            var base = 0.35 + rng() * 0.45;
            var low = base * 0.15;
            var animate = document.createElementNS(svgNS, "animate");
            animate.setAttribute("attributeName", "opacity");
            animate.setAttribute(
              "values",
              base.toFixed(2) + ";" + low.toFixed(2) + ";" + base.toFixed(2)
            );
            animate.setAttribute(
              "dur",
              this.DURATIONS[Math.floor(rng() * this.DURATIONS.length)] + "s"
            );
            animate.setAttribute("begin", (-rng() * 5).toFixed(2) + "s");
            animate.setAttribute("repeatCount", "indefinite");
            rect.appendChild(animate);
          } else {
            rect.setAttribute("opacity", "0.3");
          }

          svg.appendChild(rect);
        }
      }

      host.dataset.matrixReady = "true";
      host.appendChild(svg);
    }
  };

  /* ------------------------------------------------------------------
     Marquee — duplicates track children so translateX(-50%) loops
     seamlessly, matching data-animate="true" + --speed:26s behavior.
     ------------------------------------------------------------------ */
  function initMarquee(track) {
    if (!track || track.dataset.cloned === "true") return;

    var viewport = track.parentElement;
    if (!viewport) return;

    var seeds = Array.prototype.slice.call(track.children);
    if (seeds.length === 0) return;

    var guard = 0;
    while (
      !prefersReducedMotion &&
      track.scrollWidth < Math.max(viewport.offsetWidth * 2, 600) &&
      guard < 6
    ) {
      seeds.forEach(function (node) {
        track.appendChild(node.cloneNode(true));
      });
      guard++;
    }

    /* Even after cloning, guarantee two identical halves for the -50% loop */
    if (!prefersReducedMotion) {
      seeds.forEach(function (node) {
        track.appendChild(node.cloneNode(true));
      });
    }

    track.dataset.cloned = "true";

    if (prefersReducedMotion) {
      track.style.animation = "none";
      track.style.flexWrap = "wrap";
      track.style.width = "100%";
    }
  }

  /* ------------------------------------------------------------------
     Dropdown menus — Radix-Popper-style disclosure behavior:
     aria-expanded toggling, outside click, Escape to dismiss.
     ------------------------------------------------------------------ */
  var DropdownController = {
    init: function () {
      this.triggers = qsa("[data-dropdown-trigger]");
      var self = this;

      this.triggers.forEach(function (trigger) {
        trigger.addEventListener("click", function (event) {
          event.stopPropagation();
          self.toggle(trigger);
        });
        trigger.addEventListener("keydown", function (event) {
          if (event.key === "Escape") self.close(trigger);
        });
      });

      document.addEventListener("click", function (event) {
        self.triggers.forEach(function (trigger) {
          if (!trigger.contains(event.target)) self.close(trigger);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          self.triggers.forEach(function (trigger) {
            if (trigger.getAttribute("aria-expanded") === "true") {
              self.close(trigger);
              trigger.focus();
            }
          });
        }
      });
    },

    menuFor: function (trigger) {
      return document.getElementById(
        trigger.getAttribute("aria-controls") || ""
      );
    },

    toggle: function (trigger) {
      var open = trigger.getAttribute("aria-expanded") === "true";
      this.closeAll();
      if (!open) this.open(trigger);
    },

    open: function (trigger) {
      var menu = this.menuFor(trigger);
      if (!menu) return;
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      var item = trigger.closest(".has-menu");
      if (item) item.classList.add("is-open");
    },

    close: function (trigger) {
      var menu = this.menuFor(trigger);
      if (!menu) return;
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      var item = trigger.closest(".has-menu");
      if (item) item.classList.remove("is-open");
    },

    closeAll: function () {
      var self = this;
      this.triggers.forEach(function (trigger) {
        self.close(trigger);
      });
    }
  };

  /* ------------------------------------------------------------------
     Sub-navigation — the small-viewport sticky row under the header.
     The chevron swings between -90deg and 90deg when disclosed.
     ------------------------------------------------------------------ */
  function initSubNav() {
    var toggle = qs("#subnav-toggle");
    var list = qs("#subnav-list");
    if (!toggle || !list) return;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      list.hidden = open;
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
    });

    /* Close the drawer after choosing a section */
    qsa(".sub-nav__link", list).forEach(function (link) {
      link.addEventListener("click", function () {
        list.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------
     Active link tracking — highlights nav links whose target section
     is currently scrolled into view. Color + hairline underline only,
     no transforms (per spec: "opacity over transform").
     ------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = qsa('.main-nav__list a[href^="#"], .sub-nav__link[href^="#"]');
    var targets = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    if (targets.length === 0 || !("IntersectionObserver" in window)) return;

    var visible = new Set();

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });

        links.forEach(function (link) {
          var id = link.getAttribute("href").slice(1);
          link.classList.toggle("is-active", visible.has(id));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    targets.forEach(function (target) {
      observer.observe(target);
    });
  }

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  function initFooterYear() {
    var el = qs("#footer-year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function boot() {
    ThemeManager.init();
    MatrixBackground.build(qs("#dot-matrix"));

    qsa(".marquee__track").forEach(initMarquee);

    DropdownController.init();
    initSubNav();
    initScrollSpy();
    initFooterYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
