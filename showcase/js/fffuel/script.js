(function () {
  "use strict";

  var THEME_KEY = "theme";
  var grid = document.getElementById("toolGrid");
  var gridEmpty = document.getElementById("gridEmpty");
  var toolCount = document.getElementById("toolCount");
  var searchInput = document.getElementById("toolSearch");
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll(".filter-pill")
  );
  var toast = document.getElementById("toast");
  var footerYear = document.getElementById("footerYear");

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* storage unavailable */
    }
  }

  function storageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      /* storage unavailable */
    }
  }

  function applyStoredTheme() {
    var themeSwitch = document.getElementById("themeSwitch");
    if (!themeSwitch) return;
    if (storageGet(THEME_KEY) === "dark-theme") {
      document.body.classList.add("dark-theme");
      themeSwitch.checked = false;
    }
    themeSwitch.addEventListener("change", function (event) {
      var checked = event.target.checked;
      document.body.classList.toggle("dark-theme", !checked);
      if (checked) {
        storageRemove(THEME_KEY);
      } else {
        storageSet(THEME_KEY, "dark-theme");
      }
    });
  }

  var TOOLS = [
    { slug: "sssvg", name: "sssvg", desc: "inline SVG playground", category: "shapes", fg: "#fff",
      bg: "repeating-linear-gradient(0deg, rgba(238,201,107,.18) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(125,238,107,.16) 0 1px, transparent 1px 24px), #06083d" },
    { slug: "bbburst", name: "bbburst", desc: "confetti burst fields", category: "shapes", blend: "screen", fg: "#fff",
      bg: "radial-gradient(circle at 28% 32%, #46B9AF 0 6%, transparent 7%), radial-gradient(circle at 72% 62%, #D579BE 0 5%, transparent 6%), radial-gradient(circle at 55% 85%, #FEBE58 0 4%, transparent 5%), #111A4C" },
    { slug: "bbblurry", name: "bbblurry", desc: "soft blurred gradients", category: "gradients", fg: "#7646B9",
      bg: "radial-gradient(circle at 25% 30%, #D579BE 0 34%, transparent 58%), radial-gradient(circle at 78% 72%, #7DEE6B 0 30%, transparent 56%), #F6F4EC" },
    { slug: "ccchaos", name: "ccchaos", desc: "scattered confetti grids", category: "patterns", wash: true,
      bg: "conic-gradient(from 90deg at 50% 50%, #FEBE58, #D579BE, #46B9AF, #FEBE58)" },
    { slug: "cccircular", name: "cccircular", desc: "circular gradient wheels", category: "gradients", blend: "difference", fg: "#fff",
      bg: "conic-gradient(aqua, fuchsia, yellow, aqua)" },
    { slug: "ccclaymoji", name: "ccclaymoji", desc: "emoji-style clay avatars", category: "shapes", fg: "#7646B9",
      bg: "radial-gradient(circle at 38% 42%, #FFE7E6 0 12%, transparent 13%), radial-gradient(circle at 62% 42%, #FFE7E6 0 12%, transparent 13%), radial-gradient(circle at 50% 66%, transparent 0 8%, #ECF6FF 8% 12%, transparent 13%), #FFF0B7" },
    { slug: "cccloud", name: "cccloud", desc: "fluffy layered clouds", category: "patterns", xl: true, fg: "#7646B9",
      bg: "radial-gradient(circle at 30% 70%, #FFFFFF 0 22%, transparent 40%), radial-gradient(circle at 68% 78%, #FFFFFF 0 26%, transparent 44%), #F4F6F9" },
    { slug: "cccolor", name: "cccolor", desc: "HEX ⇄ RGB ⇄ HSL converter", category: "colors", wash: true,
      bg: "linear-gradient(135deg, #FEBE58, #D579BE)" },
    { slug: "cccoil", name: "cccoil", desc: "spiral coil rings", category: "shapes", blend: "hard-light", fg: "#fff",
      bg: "linear-gradient(45deg, #7d59b8 20%, #46B9AF 80%)" },
    { slug: "dddepth", name: "dddepth", desc: "layered depth illusions", category: "patterns", blend: "lighten", fg: "#C2B3D8",
      bg: "radial-gradient(hsl(270, 45%, 10%) 50%, hsl(270, 45%, 24%) 100%)" },
    { slug: "dddivided", name: "dddivided", desc: "striped segment dividers", category: "patterns", fg: "#2E7D4F",
      bg: "repeating-linear-gradient(90deg, rgba(53,219,25,.35) 0 2px, transparent 2px 26px), #CCF8CD" },
    { slug: "dddoodle", name: "dddoodle", desc: "freehand doodle boards", category: "shapes", fg: "#7646B9",
      bg: "repeating-linear-gradient(45deg, rgba(213,121,190,.22) 0 10px, transparent 10px 20px), #FFE7E6" },
    { slug: "dddynamite", name: "dddynamite", desc: "explosive particle splashes", category: "shapes", fg: "#7646B9",
      bg: "radial-gradient(circle at 52% 48%, #DBA519 0 9%, transparent 11%), radial-gradient(circle at 30% 70%, #EEC96B 0 5%, transparent 7%), #F8DDCC" },
    { slug: "ffflurry", name: "ffflurry", desc: "snow flurry scenes", category: "patterns", blend: "screen", fg: "#fff",
      bg: "radial-gradient(circle at 22% 28%, #fff 0 2.5%, transparent 4%), radial-gradient(circle at 64% 18%, #fff 0 2%, transparent 3.5%), radial-gradient(circle at 80% 64%, #fff 0 3%, transparent 5%), radial-gradient(circle at 42% 74%, #fff 0 2%, transparent 3.5%), #06083d" },
    { slug: "ffflux", name: "ffflux", desc: "flowing color flux", category: "gradients", wash: true,
      bg: "radial-gradient(circle at 20% 25%, #46B9AF, transparent 55%), radial-gradient(circle at 80% 30%, #7646B9, transparent 55%), radial-gradient(circle at 50% 90%, #FEBE58, transparent 50%), #15063d" },
    { slug: "gggrain", name: "gggrain", desc: "film grain overlays", category: "textures", wash: true,
      bg: "repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.08) 0 1px, transparent 1px 3px), #53558A" },
    { slug: "hhhue", name: "hhhue", desc: "hue wheel explorer", category: "colors", wash: true,
      bg: "linear-gradient(90deg, #FF5F6D, #FEBE58, #CCF8CD, #46B9AF, #5F72BD, #D579BE)" },
    { slug: "hhhorizon", name: "hhhorizon", desc: "retro horizon sunsets", category: "gradients", fg: "#fff",
      bg: "linear-gradient(#06083d 52%, #FEBE58 52% 60%, #D579BE 60%)" },
    { slug: "iiisometric", name: "iiisometric", desc: "isometric cube fields", category: "patterns", fg: "#2E7D4F",
      bg: "repeating-linear-gradient(60deg, rgba(53,219,25,.3) 0 1px, transparent 1px 22px), repeating-linear-gradient(-60deg, rgba(53,219,25,.3) 0 1px, transparent 1px 22px), #E5FFC9" },
    { slug: "llline", name: "llline", desc: "wavy line bundles", category: "patterns", blend: "dodge", fg: "#fff",
      bg: "repeating-linear-gradient(0deg, rgba(204,248,205,.25) 0 2px, transparent 2px 18px), #002148" },
    { slug: "lllove", name: "lllove", desc: "interlocking heart knots", category: "shapes", xl: true, fg: "#7646B9",
      bg: "radial-gradient(circle at 50% 44%, #D579BE 0 15%, transparent 17%), radial-gradient(circle at 38% 36%, #D579BE 0 9%, transparent 11%), radial-gradient(circle at 62% 36%, #D579BE 0 9%, transparent 11%), #FFE9F0" },
    { slug: "mmmotif", name: "mmmotif", desc: "seamless geometric motifs", category: "patterns", fg: "#fff",
      bg: "repeating-linear-gradient(45deg, rgba(70,185,175,.25) 0 2px, transparent 2px 20px), repeating-linear-gradient(-45deg, rgba(70,185,175,.25) 0 2px, transparent 2px 20px), #002148" },
    { slug: "nnneon", name: "nnneon", desc: "glowing neon outlines", category: "patterns", wash: true,
      bg: "radial-gradient(circle at 50% 50%, transparent 52%, #5DCAC0 54% 57%, transparent 59%), #15063d" },
    { slug: "nnnoise", name: "nnnoise", desc: "procedural noise static", category: "textures", blend: "overlay", fg: "#fff",
      bg: "radial-gradient(circle at 30% 30%, rgba(255,255,255,.5) 0 2%, transparent 4%), radial-gradient(circle at 70% 60%, rgba(0,0,0,.3) 0 2%, transparent 4%), #D579BE" },
    { slug: "oooscillate", name: "oooscillate", desc: "oscilloscope waveforms", category: "gradients", fg: "#15063d",
      bg: "repeating-radial-gradient(circle at 50% 120%, #FEBE58 0 12px, #FFF3D3 12px 24px)" },
    { slug: "pppixelate", name: "pppixelate", desc: "mosaic pixelation", category: "patterns", blend: "exclusion", fg: "#fff",
      bg: "repeating-linear-gradient(0deg, rgba(255,255,255,.14) 0 12px, transparent 12px 24px), repeating-linear-gradient(90deg, rgba(255,255,255,.14) 0 12px, transparent 12px 24px), #53558A" },
    { slug: "rrrainbow", name: "rrrainbow", desc: "smooth rainbow bands", category: "gradients", blend: "burn", fg: "#fff",
      bg: "linear-gradient(180deg, #FF5F6D, #FEBE58 35%, #47E5BC 65%, #5F72BD)" },
    { slug: "rrready?", name: "rrready?", desc: "platform support chart", category: "colors", fg: "#06083d",
      bg: "#2EDA84" },
    { slug: "ssscales", name: "ssscales", desc: "fish-scale shingles", category: "patterns", fg: "#C2B3D8",
      bg: "repeating-radial-gradient(circle at 50% 130%, hsl(270,45%,14%) 0 14px, hsl(270,45%,22%) 14px 28px), #15063d" },
    { slug: "ssshape", name: "ssshape", desc: "organic blob silhouettes", category: "shapes", fg: "#fff",
      bg: "radial-gradient(circle at 50% 46%, #46B9AF 0 16%, transparent 19%), #002148" },
    { slug: "ssspill", name: "ssspill", desc: "melting paint drips", category: "shapes", blend: "hard-light", fg: "#fff",
      bg: "radial-gradient(circle at 34% 30%, #CCF8CD 0 7%, transparent 9%), radial-gradient(circle at 66% 58%, #FEBE58 0 6%, transparent 8%), #610070" },
    { slug: "ssstar", name: "ssstar", desc: "twinkling star clusters", category: "shapes", xl: true, fg: "#7646B9",
      bg: "radial-gradient(circle at 30% 30%, #EEC96B 0 4%, transparent 6%), radial-gradient(circle at 70% 46%, #DBA519 0 5%, transparent 7%), radial-gradient(circle at 48% 74%, #EEC96B 0 3%, transparent 5%), #FFF3D3" },
    { slug: "sssurface", name: "sssurface", desc: "tactile material swatches", category: "textures", fg: "#7646B9",
      bg: "repeating-linear-gradient(-45deg, rgba(213,121,190,.18) 0 6px, transparent 6px 12px), #FFE7E6" },
    { slug: "sssurf", name: "sssurf", desc: "rolling ocean surfaces", category: "patterns", fg: "#7646B9",
      bg: "repeating-radial-gradient(circle at -20% -40%, #ECF6FF 0 16px, #CFE4F7 16px 32px)" },
    { slug: "tttexture", name: "tttexture", desc: "gritty texture fills", category: "textures", wash: true,
      bg: "repeating-linear-gradient(45deg, #EEC96B 0 8px, #DBA519 8px 16px)" },
    { slug: "uuundulate", name: "uuundulate", desc: "flowing wavy ribbons", category: "gradients", wash: true,
      bg: "linear-gradient(180deg, #46B9AF, #7646B9)" },
    { slug: "wwwatercolor", name: "wwwatercolor", desc: "watery paint blooms", category: "textures", fg: "#7646B9",
      bg: "radial-gradient(circle at 30% 30%, rgba(87,146,255,.5), transparent 55%), radial-gradient(circle at 70% 65%, rgba(213,121,190,.45), transparent 55%), #ECF6FF" }
  ];

  var activeFilter = "all";
  var searchQuery = "";

  function starburstPath(spikes, outerRadius, innerRadius) {
    var center = 99.5;
    var points = [];
    for (var i = 0; i < spikes * 2; i++) {
      var angle = (Math.PI * i) / spikes;
      var radius = i % 2 === 0 ? outerRadius : innerRadius;
      var x = center + Math.cos(angle) * radius;
      var y = center + Math.sin(angle) * radius;
      points.push(x.toFixed(1) + "," + y.toFixed(1));
    }
    return "M" + points.join(" L") + " Z";
  }

  function starburstSvg(className) {
    return (
      '<svg class="spin ' +
      className +
      '" viewBox="0 0 199 199" aria-hidden="true" focusable="false"><path d="' +
      starburstPath(12, 92, 36) +
      '"/></svg>'
    );
  }

  function createTile(tool, index) {
    var link = document.createElement("a");
    var classes = ["tile"];
    if (tool.wash) classes.push("tile--wash");
    if (tool.xl) classes.push("tile--xl");
    if (tool.blend) classes.push("blend-" + tool.blend);
    classes.push("reveal-tile");
    link.className = classes.join(" ");
    link.href = "#" + tool.slug.toLowerCase();
    link.title = tool.desc;
    link.setAttribute("aria-label", tool.name + " — " + tool.desc);
    link.dataset.category = tool.category;
    link.dataset.search = (tool.name + " " + tool.desc + " " + tool.category).toLowerCase();
    link.style.background = tool.bg;
    if (tool.fg) link.style.color = tool.fg;

    var heading = document.createElement("h3");
    heading.className = "tile__name";
    heading.textContent = tool.name;
    var sub = document.createElement("span");
    sub.className = "tile__sub";
    sub.textContent = tool.desc;
    heading.appendChild(sub);
    link.appendChild(heading);

    if (tool.slug === "sssvg") {
      link.insertAdjacentHTML("beforeend", starburstSvg("spin--a"));
      link.insertAdjacentHTML("beforeend", starburstSvg("spin--b"));
    }

    link.style.setProperty("--stagger", (index % 12) * 40 + "ms");
    return link;
  }

  function renderTools() {
    if (!grid) return;
    var fragment = document.createDocumentFragment();
    TOOLS.forEach(function (tool, index) {
      fragment.appendChild(createTile(tool, index));
    });
    grid.appendChild(fragment);
  }

  function applyFilters() {
    if (!grid) return;
    var tiles = Array.prototype.slice.call(grid.querySelectorAll(".tile"));
    var shown = 0;
    tiles.forEach(function (tile) {
      var matchesCategory =
        activeFilter === "all" || tile.dataset.category === activeFilter;
      var haystack = tile.dataset.search || "";
      var matchesQuery = !searchQuery || haystack.indexOf(searchQuery) !== -1;
      var visible = matchesCategory && matchesQuery;
      tile.classList.toggle("is-hidden", !visible);
      if (visible) shown += 1;
    });
    if (gridEmpty) gridEmpty.hidden = shown !== 0;
    if (toolCount) {
      toolCount.textContent = "Showing " + shown + " of " + tiles.length + " tools";
    }
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments;
      var self = this;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        fn.apply(self, args);
      }, wait);
    };
  }

  function bindToolbar() {
    if (searchInput) {
      searchInput.addEventListener(
        "input",
        debounce(function () {
          searchQuery = searchInput.value.trim().toLowerCase();
          applyFilters();
        }, 120)
      );
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          searchInput.value = "";
          searchQuery = "";
          applyFilters();
          searchInput.blur();
        }
      });
    }
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.dataset.filter || "all";
        filterButtons.forEach(function (other) {
          other.classList.toggle("is-active", other === button);
        });
        applyFilters();
      });
    });
    document.addEventListener("keydown", function (event) {
      var target = event.target;
      var typing =
        target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        if (searchInput) searchInput.focus();
      }
    });
  }

  function bindTileClicks() {
    if (!grid) return;
    grid.addEventListener("click", function (event) {
      var tile = event.target.closest("a.tile");
      if (!tile) return;
      event.preventDefault();
      showToast(tile.querySelector(".tile__name").childNodes[0].textContent +
        " opens its own generator page on the real site");
    });
  }

  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  function setupObserver(selector, className) {
    var targets = Array.prototype.slice.call(document.querySelectorAll(selector));
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add(className);
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add(className);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  var blobState = { points: 6, wobble: 35, blur: 0, colorA: "#7646B9", colorB: "#46B9AF" };
  var blobCanvas = document.getElementById("blobCanvas");
  var codeOut = document.getElementById("codeOut");

  function randomBlobPath(size, points, wobble) {
    var cx = size / 2;
    var cy = size / 2;
    var baseRadius = size * 0.36;
    var pts = [];
    for (var i = 0; i < points; i++) {
      var angle = ((Math.PI * 2 * i) / points) - Math.PI / 2;
      var jitter = 1 + ((Math.random() * 2 - 1) * wobble) / 100;
      var radius = Math.max(baseRadius * jitter, size * 0.12);
      pts.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
    }
    var d = "M " + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var j = 0; j < points; j++) {
      var p0 = pts[(j - 1 + points) % points];
      var p1 = pts[j];
      var p2 = pts[(j + 1) % points];
      var p3 = pts[(j + 2) % points];
      var c1x = p1[0] + (p2[0] - p0[0]) / 6;
      var c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6;
      var c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d +=
        " C " +
        c1x.toFixed(1) + " " + c1y.toFixed(1) + ", " +
        c2x.toFixed(1) + " " + c2y.toFixed(1) + ", " +
        p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d + " Z";
  }

  function randomPaletteColor() {
    var palette = ["#7646B9", "#46B9AF", "#D579BE", "#FEBE58", "#2EDA84", "#5F72BD", "#DBA519", "#FF5F6D"];
    return palette[Math.floor(Math.random() * palette.length)];
  }

  function renderBlob() {
    if (!blobCanvas) return;
    var size = 400;
    var path = randomBlobPath(size, blobState.points, blobState.wobble);
    var defs =
      '<defs>' +
      '<linearGradient id="blobGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + blobState.colorA + '"/>' +
      '<stop offset="100%" stop-color="' + blobState.colorB + '"/>' +
      "</linearGradient>" +
      '<filter id="blobBlur" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feGaussianBlur stdDeviation="' + blobState.blur + '"/>' +
      "</filter>" +
      "</defs>";
    var filterAttr = blobState.blur > 0 ? ' filter="url(#blobBlur)"' : "";
    blobCanvas.innerHTML =
      defs +
      '<path class="blob-path" d="' + path + '" fill="url(#blobGrad)"' + filterAttr + "/>";
    if (codeOut) codeOut.value = serializeBlob();
  }

  function serializeBlob() {
    if (!blobCanvas) return "";
    var clone = blobCanvas.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
  }

  function bindPlayground() {
    var ctlPoints = document.getElementById("ctlPoints");
    var ctlWobble = document.getElementById("ctlWobble");
    var ctlBlur = document.getElementById("ctlBlur");
    var outPoints = document.getElementById("outPoints");
    var outWobble = document.getElementById("outWobble");
    var outBlur = document.getElementById("outBlur");
    var ctlColorA = document.getElementById("ctlColorA");
    var ctlColorB = document.getElementById("ctlColorB");
    var btnGenerate = document.getElementById("btnGenerate");
    var btnSurprise = document.getElementById("btnSurprise");
    var btnCopy = document.getElementById("btnCopy");

    function syncOutputs() {
      if (outPoints) outPoints.textContent = String(blobState.points);
      if (outWobble) outWobble.textContent = blobState.wobble + "%";
      if (outBlur) outBlur.textContent = String(blobState.blur);
    }

    if (ctlPoints) {
      ctlPoints.addEventListener("input", function () {
        blobState.points = parseInt(ctlPoints.value, 10);
        syncOutputs();
        renderBlob();
      });
    }
    if (ctlWobble) {
      ctlWobble.addEventListener("input", function () {
        blobState.wobble = parseInt(ctlWobble.value, 10);
        syncOutputs();
        renderBlob();
      });
    }
    if (ctlBlur) {
      ctlBlur.addEventListener("input", function () {
        blobState.blur = parseInt(ctlBlur.value, 10);
        syncOutputs();
        renderBlob();
      });
    }
    if (ctlColorA) {
      ctlColorA.addEventListener("input", function () {
        blobState.colorA = ctlColorA.value;
        renderBlob();
      });
    }
    if (ctlColorB) {
      ctlColorB.addEventListener("input", function () {
        blobState.colorB = ctlColorB.value;
        renderBlob();
      });
    }
    if (btnGenerate) {
      btnGenerate.addEventListener("click", function () {
        renderBlob();
      });
    }
    if (btnSurprise) {
      btnSurprise.addEventListener("click", function () {
        blobState.points = 3 + Math.floor(Math.random() * 10);
        blobState.wobble = 5 + Math.floor(Math.random() * 75);
        blobState.blur = Math.floor(Math.random() * 12);
        blobState.colorA = randomPaletteColor();
        do {
          blobState.colorB = randomPaletteColor();
        } while (blobState.colorB === blobState.colorA);
        if (ctlPoints) ctlPoints.value = String(blobState.points);
        if (ctlWobble) ctlWobble.value = String(blobState.wobble);
        if (ctlBlur) ctlBlur.value = String(blobState.blur);
        if (ctlColorA) ctlColorA.value = blobState.colorA;
        if (ctlColorB) ctlColorB.value = blobState.colorB;
        syncOutputs();
        renderBlob();
      });
    }
    if (btnCopy) {
      btnCopy.addEventListener("click", function () {
        var source = serializeBlob();
        function copied() {
          showToast("SVG source copied to your clipboard");
        }
        function failed() {
          showToast("Copy blocked — grab the source from the panel below");
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(source).then(copied, failed);
        } else {
          failed();
        }
      });
    }

    if (blobCanvas) {
      var preview = blobCanvas.closest(".playground__preview");
      if (preview && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        preview.addEventListener("mousemove", function (event) {
          var rect = preview.getBoundingClientRect();
          var px = (event.clientX - rect.left) / rect.width - 0.5;
          var py = (event.clientY - rect.top) / rect.height - 0.5;
          blobCanvas.style.transform =
            "rotate(" + (px * 6).toFixed(2) + "deg) scale(" + (1 + py * 0.06).toFixed(3) + ")";
        });
        preview.addEventListener("mouseleave", function () {
          blobCanvas.style.transform = "";
        });
      }
    }
    syncOutputs();
    renderBlob();
  }

  applyStoredTheme();
  renderTools();
  bindToolbar();
  bindTileClicks();
  setupObserver(".reveal", "in-view");
  setupObserver(".reveal-tile", "in-view");
  bindPlayground();
  applyFilters();

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  window.setTimeout(function () {
    var generateButton = document.getElementById("btnGenerate");
    if (generateButton) {
      generateButton.style.animation = "wiggle 1s linear 1 backwards";
    }
  }, 2000);
})();
