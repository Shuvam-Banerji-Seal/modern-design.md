(function () {
  "use strict";

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };

  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var motionEnabled = !(reduceQuery && reduceQuery.matches);
  var G = window.gsap || null;
  var htmlEl = document.documentElement;

  var overlay = $("#loading-overlay");
  var pct = $("#loader-percent");
  var nav = $("#site-nav");
  var discoverBtn = $("#discover-label");
  var heroHeading = $("#main-title");
  var menuToggle = $("#menu-toggle");
  var menuOverlay = $("#menu-overlay");
  var modal = $("#contact-modal");
  var modalClose = $("#contact-close");
  var wordEl = $("#contact-word");
  var grid = $("#work-grid");
  var emptyNote = $("#work-empty");
  var banner = $("#cookie-banner");
  var acceptBtn = $("#cookie-accept");
  var motionBtn = $("#motion-toggle");

  var Artwork = (function () {
    var canvas = $("#artwork-canvas");
    if (!canvas || !canvas.getContext) {
      return { setScroll: function () {}, setMotion: function () {} };
    }
    var ctx = canvas.getContext("2d");
    var W = 0;
    var H = 0;
    var dpr = 1;
    var t = 0;
    var lastTs = 0;
    var rafId = 0;
    var running = false;
    var sc = { cur: 0, target: 0 };
    var mouse = { x: 0.5, y: 0.5, cx: 0.5, cy: 0.5 };

    var PALETTES = {
      day: {
        bgTop: "#141315",
        bgBottom: "#0C0B0D",
        archA: "#E8DAC4",
        archB: "#C9B394",
        rim: "rgba(255,246,232,0.5)",
        fog: "17,17,17",
        stars: false
      },
      night: {
        bgTop: "#0B0A0D",
        bgBottom: "#060507",
        archA: "#4A4038",
        archB: "#221D19",
        rim: "rgba(140,122,99,0.35)",
        fog: "10,10,11",
        stars: true
      }
    };

    var hour = new Date().getHours();
    var pal = PALETTES[hour >= 6 && hour < 18 ? "day" : "night"];

    var CARDS = [
      ["#EC6437", "#F59371"],
      ["#33293A", "#BB96DE"],
      ["#F59371", "#ECE4DA"],
      ["#1A191B", "#5FE32D"],
      ["#BB96DE", "#EC6437"],
      ["#EC6437", "#33293A"],
      ["#ECE4DA", "#F86430"],
      ["#484749", "#DED6CB"],
      ["#5FE32D", "#ECE4DA"],
      ["#F86430", "#1A191B"]
    ];
    var N = CARDS.length;

    var seed = { s: 20260822 };
    function rnd() {
      seed.s = (seed.s * 1664525 + 1013904223) >>> 0;
      return seed.s / 4294967296;
    }

    var speckles = [];
    for (var i = 0; i < 120; i++) {
      speckles.push({ u: rnd() * 2 - 1, v: rnd(), r: 1 + rnd() * 2.4 });
    }

    var stars = [];
    for (var j = 0; j < 110; j++) {
      stars.push({ x: rnd(), y: rnd() * 0.62, tw: rnd() * Math.PI * 2, sp: 0.4 + rnd() * 1.3 });
    }

    var grain = null;
    function buildGrain() {
      try {
        var c = document.createElement("canvas");
        c.width = c.height = 96;
        var g = c.getContext("2d");
        var img = g.createImageData(96, 96);
        for (var p = 0; p < img.data.length; p += 4) {
          var v = Math.floor(rnd() * 255);
          img.data[p] = v;
          img.data[p + 1] = v;
          img.data[p + 2] = v;
          img.data[p + 3] = 16;
        }
        g.putImageData(img, 0, 0);
        grain = ctx.createPattern(c, "repeat");
      } catch (err) {
        grain = null;
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    function roundRect(c, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function hexLum(hex) {
      var n = parseInt(hex.slice(1), 16);
      return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
    }

    function render() {
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, pal.bgTop);
      bg.addColorStop(1, pal.bgBottom);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      if (pal.stars) {
        for (var s = 0; s < stars.length; s++) {
          var st = stars[s];
          var a = 0.18 + 0.5 * Math.abs(Math.sin(t * st.sp + st.tw));
          ctx.fillStyle = "rgba(222,214,203," + a.toFixed(3) + ")";
          ctx.fillRect(st.x * W, st.y * H, 1.3, 1.3);
        }
      }

      var cx = W / 2;
      var cy = H * 1.3;
      var rx = Math.min(W * 0.47, H * 0.92);
      var ry = H * 0.74;
      var zoom = 1 + sc.cur * 0.45;
      var rise = sc.cur * H * 0.16;
      var zig = 1.5 * Math.sin(-sc.cur * Math.PI * N) * W * 0.012;

      ctx.save();
      ctx.translate(cx + zig, H * 0.62);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -H * 0.62);
      ctx.translate(0, -rise);

      var dome = ctx.createLinearGradient(0, cy - ry, 0, cy);
      dome.addColorStop(0, pal.archA);
      dome.addColorStop(1, pal.archB);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2, false);
      ctx.closePath();
      ctx.fillStyle = dome;
      ctx.fill();
      ctx.strokeStyle = pal.rim;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "rgba(26,25,27,0.08)";
      for (var k = 0; k < speckles.length; k++) {
        var sp = speckles[k];
        var lim = Math.sqrt(Math.max(0, 1 - sp.u * sp.u)) * 0.94;
        var px = cx + sp.u * rx * 0.96;
        var py = cy - lim * ry * sp.v;
        ctx.beginPath();
        ctx.arc(px, py, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      var base = Math.min(W, H) * 0.155;
      for (var ci = 0; ci < N; ci++) {
        var theta = Math.PI * (0.07 + 0.86 * (ci / (N - 1)));
        var depth = 0.35 + 0.65 * Math.sin(theta);
        var cw = base * 1.55;
        var chh = base;
        var bob = Math.sin(t * 0.9 + ci * 1.7) * base * 0.06;
        var rot = Math.sin(t * 0.45 + ci * 2.1) * 0.05 + (theta - Math.PI / 2) * 0.14;
        var parX = (mouse.cx - 0.5) * depth * 60;
        var parY = (mouse.cy - 0.5) * depth * 34;
        var x = cx - rx * Math.cos(theta) - cw / 2 + parX;
        var y = cy - ry * Math.sin(theta) - chh - base * (0.35 + depth * 0.55) + bob + parY;

        ctx.save();
        ctx.translate(x + cw / 2, y + chh / 2);
        ctx.rotate(rot);
        ctx.globalAlpha = 0.4 + depth * 0.6;
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = 24 * depth;
        ctx.shadowOffsetY = 10 * depth;
        roundRect(ctx, -cw / 2, -chh / 2, cw, chh, Math.min(12, cw * 0.07));
        var grad = ctx.createLinearGradient(-cw / 2, -chh / 2, cw / 2, chh / 2);
        grad.addColorStop(0, CARDS[ci][0]);
        grad.addColorStop(1, CARDS[ci][1]);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(255,251,245,0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();

        var label = ci < 9 ? "0" + (ci + 1) : String(ci + 1);
        ctx.fillStyle = hexLum(CARDS[ci][1]) > 0.62 ? "rgba(26,25,27,0.78)" : "rgba(255,251,245,0.85)";
        ctx.font = "600 " + Math.max(11, Math.round(chh * 0.28)) + 'px Archivo, sans-serif';
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(label, -cw / 2 + cw * 0.07, chh / 2 - chh * 0.09);
        ctx.restore();
      }

      ctx.restore();

      var fogGrad = ctx.createLinearGradient(0, H * 0.42, 0, H);
      fogGrad.addColorStop(0, "rgba(" + pal.fog + ",0)");
      fogGrad.addColorStop(1, "rgba(" + pal.fog + ",0.72)");
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, 0, W, H);

      var vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.36, W / 2, H / 2, Math.max(W, H) * 0.75);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.42)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      if (grain) {
        ctx.save();
        ctx.globalAlpha = pal.stars ? 0.07 : 0.05;
        ctx.fillStyle = grain;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }

    function loop(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      t += dt;
      sc.cur += (sc.target - sc.cur) * 0.08;
      mouse.cx += (mouse.x - mouse.cx) * 0.05;
      mouse.cy += (mouse.y - mouse.cy) * 0.05;
      render();
      if (running) rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running || !motionEnabled) return;
      running = true;
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "pointermove",
      function (e) {
        mouse.x = e.clientX / Math.max(1, window.innerWidth);
        mouse.y = e.clientY / Math.max(1, window.innerHeight);
      },
      { passive: true }
    );

    buildGrain();
    resize();
    if (motionEnabled) start();

    return {
      setScroll: function (v) {
        sc.target = v;
      },
      setMotion: function (on) {
        if (on) start();
        else {
          stop();
          render();
        }
      }
    };
  })();

  var spyIds = ["top", "work", "about", "manifesto", "ideas"];
  var spyLinks = $$(".links [data-spy]");
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var vh = window.innerHeight || 1;
    var doc = htmlEl.scrollHeight - vh;
    Artwork.setScroll(Math.min(1, Math.max(0, window.scrollY / Math.max(1, doc))));
    var current = "top";
    for (var i = 0; i < spyIds.length; i++) {
      var sec = document.getElementById(spyIds[i]);
      if (sec && sec.getBoundingClientRect().top <= vh * 0.4) current = spyIds[i];
    }
    spyLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-spy") === current);
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  function revealHeading(heading) {
    if (!heading || heading.dataset.done) return;
    heading.dataset.done = "1";
    heading.classList.add("show");
    var words = $$(".word-anim-inner", heading);
    words.forEach(function (w, i) {
      if (motionEnabled) {
        w.style.transitionDelay = i * 70 + "ms";
        setTimeout(function () {
          w.classList.add("start-rotate");
        }, 40);
      } else {
        w.classList.add("start-rotate");
      }
    });
    setTimeout(function () {
      words.forEach(function (w) {
        w.style.transitionDelay = "";
      });
    }, words.length * 70 + 1900);
  }

  var revealIo =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              var el = entry.target;
              revealIo.unobserve(el);
              if (el.classList.contains("heading")) revealHeading(el);
              else el.classList.add("in");
            });
          },
          { threshold: 0.2 }
        )
      : null;

  function startReveals() {
    if (!revealIo) {
      $$(".reveal").forEach(function (el) {
        el.classList.add("in");
      });
      $$(".heading").forEach(revealHeading);
      return;
    }
    $$(".reveal, .heading").forEach(function (el) {
      revealIo.observe(el);
    });
  }

  var menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    document.body.classList.toggle("menu-open", open);
    if (!open) document.body.classList.add("menu-was-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", String(open));
    if (menuOverlay) menuOverlay.setAttribute("aria-hidden", String(!open));
    htmlEl.style.overflow = open || modal.classList.contains("show") ? "hidden" : "";
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!menuOpen);
    });
  }

  $$("#menu-overlay a").forEach(function (a) {
    a.addEventListener("click", function () {
      setMenu(false);
    });
  });

  var WORDS = ["friend", "Vriend", "Przyjaciel", "Mate", "Chom", "Kompis", "Kaveri", "Ami", "Amigo"];
  var wordIndex = 0;
  var wordTimer = 0;

  function swapWord() {
    wordIndex = (wordIndex + 1) % WORDS.length;
    if (G && motionEnabled && wordEl) {
      G.killTweensOf(wordEl);
      G.timeline()
        .to(wordEl, { yPercent: -125, duration: 0.55, ease: "expo.out" })
        .add(function () {
          wordEl.textContent = WORDS[wordIndex];
          G.set(wordEl, { yPercent: 125 });
        })
        .to(wordEl, { yPercent: 0, duration: 0.75, ease: "expo.out" });
    } else if (wordEl) {
      wordEl.textContent = WORDS[wordIndex];
    }
  }

  function startWords() {
    stopWords();
    wordTimer = setInterval(swapWord, 2400);
  }

  function stopWords() {
    if (wordTimer) clearInterval(wordTimer);
    wordTimer = 0;
  }

  var modalOpen = false;
  function openModal() {
    modalOpen = true;
    setMenu(false);
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    htmlEl.style.overflow = "hidden";
    try {
      history.replaceState(null, "", location.pathname + "?contact");
    } catch (err) {}
    startWords();
  }

  function closeModal() {
    modalOpen = false;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    htmlEl.style.overflow = "";
    try {
      history.replaceState(null, "", location.pathname);
    } catch (err) {}
    stopWords();
  }

  $$("[data-contact]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);

  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (modalOpen) closeModal();
    else if (menuOpen) setMenu(false);
  });

  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
    } catch (err) {}
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-999px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  $$(".heading-email").forEach(function (col) {
    var fire = function () {
      copyText(col.getAttribute("data-email") || "").catch(function () {});
      col.classList.add("copied");
      clearTimeout(col._copyTimer);
      col._copyTimer = setTimeout(function () {
        col.classList.remove("copied");
      }, 2200);
    };
    col.addEventListener("click", fire);
    col.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fire();
      }
    });
  });

  var newsCol = $("#newsletter-column");
  var newsForm = $("#newsletter-form");
  var newsInput = $("#newsletter-email");
  if (newsForm && newsCol && newsInput) {
    newsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!newsInput.value || !newsInput.checkValidity()) {
        newsInput.focus();
        return;
      }
      newsCol.classList.add("is-sending");
      setTimeout(function () {
        newsCol.classList.remove("is-sending");
        newsCol.classList.add("copied");
        newsInput.value = "";
        setTimeout(function () {
          newsCol.classList.remove("copied");
        }, 3200);
      }, 2400);
    });
  }

  var cards = $$(".work-card");
  var anchors = $$(".anchor[data-filter]");
  anchors.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      anchors.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      var visible = 0;
      cards.forEach(function (c) {
        var match = f === "all" || c.getAttribute("data-category") === f;
        c.classList.toggle("match", match);
        if (match) visible++;
      });
      if (grid) grid.classList.toggle("filtered", f !== "all");
      if (emptyNote) emptyNote.hidden = visible > 0;
    });
  });

  var cookieSeen = false;
  try {
    cookieSeen = localStorage.getItem("cookie-accept") === "true";
  } catch (err) {}
  if (!cookieSeen) {
    setTimeout(function () {
      if (banner) banner.classList.add("show");
    }, 1600);
  }
  if (acceptBtn) {
    acceptBtn.addEventListener("click", function () {
      try {
        localStorage.setItem("cookie-accept", "true");
      } catch (err) {}
      if (banner) banner.classList.remove("show");
    });
  }

  function applyMotion() {
    document.body.classList.toggle("no-animation", !motionEnabled);
    if (motionBtn) {
      motionBtn.textContent = motionEnabled ? "Motion: on" : "Motion: off";
      motionBtn.setAttribute("aria-pressed", String(motionEnabled));
    }
    Artwork.setMotion(motionEnabled);
  }

  if (motionBtn) {
    motionBtn.addEventListener("click", function () {
      motionEnabled = !motionEnabled;
      applyMotion();
    });
  }

  applyMotion();

  if (discoverBtn) {
    discoverBtn.addEventListener("click", function () {
      var target = document.getElementById("work");
      if (target) target.scrollIntoView({ behavior: motionEnabled ? "smooth" : "auto" });
    });
  }

  (function initFavicon() {
    try {
      var link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      document.head.appendChild(link);
      var fc = document.createElement("canvas");
      fc.width = fc.height = 64;
      var fx = fc.getContext("2d");
      var frame = 0;
      var drawFavicon = function () {
        fx.fillStyle = "#1A191B";
        fx.fillRect(0, 0, 64, 64);
        var a = (frame / 6) * Math.PI * 2;
        fx.fillStyle = "#EC6437";
        fx.beginPath();
        fx.arc(32 + Math.cos(a) * 13, 32 + Math.sin(a) * 13, 12, 0, Math.PI * 2);
        fx.fill();
        fx.fillStyle = "#DED6CB";
        fx.beginPath();
        fx.arc(32 - Math.cos(a) * 13, 32 - Math.sin(a) * 13, 6, 0, Math.PI * 2);
        fx.fill();
        link.href = fc.toDataURL("image/png");
      };
      drawFavicon();
      setInterval(function () {
        if (!motionEnabled) return;
        frame = (frame + 1) % 6;
        drawFavicon();
      }, 900);
    } catch (err) {}
  })();

  function finishLoad() {
    if (overlay) {
      overlay.classList.add("done");
      overlay.setAttribute("aria-hidden", "true");
    }
    if (nav) nav.classList.add("show");
    if (discoverBtn) discoverBtn.classList.add("show");
    revealHeading(heroHeading);
    startReveals();
    onScrollFrame();
  }

  if (!motionEnabled) {
    if (pct) pct.textContent = "100%";
    setTimeout(finishLoad, 200);
  } else {
    var counter = { v: 0 };
    if (G) {
      G.to(counter, {
        v: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: function () {
          if (pct) pct.textContent = Math.round(counter.v) + "%";
        },
        onComplete: finishLoad
      });
    } else {
      var t0 = performance.now();
      var step = function (now) {
        var k = Math.min(1, (now - t0) / 1600);
        if (pct) pct.textContent = Math.round(100 * (1 - Math.pow(1 - k, 3))) + "%";
        if (k < 1) requestAnimationFrame(step);
        else finishLoad();
      };
      requestAnimationFrame(step);
    }
  }

  var initialContact = false;
  try {
    initialContact = new URLSearchParams(location.search).has("contact");
  } catch (err) {}
  if (initialContact) {
    setTimeout(openModal, motionEnabled ? 2100 : 400);
  }
})();
