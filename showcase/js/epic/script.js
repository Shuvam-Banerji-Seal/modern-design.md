/* ============================================================================
   Branding & Web Studio — sample reconstruction
   Faithful JS rebuild of the EPIC Agency homepage behaviour
   (spec: websites/epic/design.md · Vue/GSAP/Three.js stack re-interpreted
   as vanilla ES modules-free script).

   Modules:
     01 tokens & helpers          06 slogan scatter (pinned scrub)
     02 viewport (--vh, header)   07 Three.js castle world
     03 mega menu + language      08 configurator ring
     04 case carousel             09 showreel canvas player
     05 split-text lite           10 cookie bar / misc
   ============================================================================ */

(function () {
  "use strict";

  /* ── 01 · Tokens & helpers ──────────────────────────────────────────── */

  const doc = document;
  const root = doc.documentElement;
  const $ = (sel, ctx) => (ctx || doc).querySelector(sel);
  const $$ = (sel, ctx) => Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));

  const REDUCED = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HAS_GSAP = typeof window.gsap !== "undefined";
  const HAS_ST = HAS_GSAP && typeof window.ScrollTrigger !== "undefined";
  const HAS_THREE = typeof window.THREE !== "undefined";

  if (HAS_GSAP && HAS_ST) window.gsap.registerPlugin(window.ScrollTrigger);
  const gsap = HAS_GSAP ? window.gsap : null;

  /** hex "#RRGGBB" → "r,g,b" for rgba(var(--c-foreground-rgb), a) borders */
  function hexToRgbStr(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "");
    return m ? parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) : "219,201,255";
  }

  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ── 02 · Viewport unit, sticky header, loader ──────────────────────── */

  function setVhVar() {
    root.style.setProperty("--vh", (window.innerHeight * 0.01).toFixed(2) + "px");
  }
  setVhVar();

  const header = $("#siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-sticky", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const loader = $("#loader");
  function dismissLoader() {
    if (!loader || loader.classList.contains("is-done")) return;
    loader.classList.add("is-done");
    setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 1200);
  }
  window.addEventListener("load", dismissLoader);
  setTimeout(dismissLoader, 3000); // CDN/network safety net

  /* ── 03 · Mega menu + language switcher ─────────────────────────────── */

  const menu = $("#megaMenu");
  const menuOpenBtn = $("#menuOpen");
  const menuCloseBtn = $("#menuClose");

  function setMenu(open) {
    if (!menu || !menuOpenBtn) return;
    menu.hidden = !open;
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    menuOpenBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      if (menuCloseBtn) menuCloseBtn.focus({ preventScroll: true });
      if (gsap && !REDUCED) {
        gsap.fromTo(".mega-menu__primary li", { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "power3.out", clearProps: "all" });
      }
    } else if (menuOpenBtn) {
      menuOpenBtn.focus();
    }
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener("click", function () {
    setMenu(menu.hidden);
  });
  if (menuCloseBtn) menuCloseBtn.addEventListener("click", function () { setMenu(false); });

  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeLang();
    }
  });
  if (menu) $$("a[href^='#']", menu).forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  /* Language listbox */
  const langTrigger = $("#langTrigger");
  const langList = $("#langList");

  function closeLang() {
    if (!langList || langList.hidden) return;
    langList.hidden = true;
    if (langTrigger) langTrigger.setAttribute("aria-expanded", "false");
  }

  if (langTrigger && langList) {
    langTrigger.addEventListener("click", function () {
      const open = langList.hidden;
      langList.hidden = !open;
      langTrigger.setAttribute("aria-expanded", String(open));
    });
    $$("button[data-lang]", langList).forEach(function (btn) {
      btn.addEventListener("click", function () {
        langTrigger.textContent = btn.dataset.lang;
        $$("[role='option']", langList).forEach(function (li) {
          li.setAttribute("aria-selected", String(li.contains(btn)));
        });
        closeLang();
        langTrigger.focus();
      });
    });
    doc.addEventListener("click", function (e) {
      if (!langTrigger.contains(e.target) && !langList.contains(e.target)) closeLang();
    });
  }

  /* ── 04 · Case carousel (auto-rotate 8s + palette bus) ──────────────── */

  /* Fictional projects written for this reconstruction — palettes reuse the
     token pairs observed in the dump (violet/lilac default, jet/ecru,
     jet/warm-tan overrides). */
  const CASES = [
    {
      client: "Selected work",
      title: "Aurora Finance",
      services: ["Branding", "Webdesign", "Development"],
      description: "A calm identity system and marketing site for a European payments platform.",
      palette: { fg: "#DBC9FF", bg: "#271A47" }
    },
    {
      client: "Editorial archive",
      title: "Paper Fold",
      services: ["Art Direction", "WebGL", "Development"],
      description: "A folded-paper reading experience built for an independent magazine archive.",
      palette: { fg: "#C0AE7F", bg: "#000000" }
    },
    {
      client: "Advergame launch",
      title: "Redline Racers",
      services: ["Advergaming", "3D", "Motion"],
      description: "A browser racing mini-game that launched a motorsport product line.",
      palette: { fg: "#BC994E", bg: "#000000" }
    }
  ];

  const heroSection = $(".home-case");
  const caseCard = $("#caseCard");
  const elClient = $("#caseClient");
  const elTitle = $("#caseTitle");
  const elServices = $("#caseServices");
  const elDesc = $("#caseDesc");
  const shaker = $("#shaker");

  let caseIndex = 0;
  let caseTimer = null;

  function applyPalette(palette) {
    root.style.setProperty("--c-foreground", palette.fg);
    root.style.setProperty("--c-background", palette.bg);
    root.style.setProperty("--c-foreground-rgb", hexToRgbStr(palette.fg));
    if (window.__castleWorld && window.__castleWorld.applyPalette) {
      window.__castleWorld.applyPalette(palette.fg, palette.bg);
    }
  }

  function paintCase(index) {
    const data = CASES[index];
    elClient.textContent = data.client;
    elTitle.textContent = data.title;
    elDesc.textContent = data.description;
    elServices.innerHTML = "";
    data.services.forEach(function (s) {
      const li = doc.createElement("li");
      li.textContent = s;
      elServices.appendChild(li);
    });
    applyPalette(data.palette);
  }

  /* splitTitle-style entrance: chars rise out of an overflow mask */
  function introTitle() {
    const text = elTitle.textContent;
    elTitle.innerHTML = "";
    text.split("").forEach(function (ch) {
      const holder = doc.createElement("span");
      holder.className = "split-char-container";
      const charSpan = doc.createElement("span");
      charSpan.className = "split-char";
      charSpan.textContent = ch === " " ? "\u00A0" : ch;
      holder.appendChild(charSpan);
      elTitle.appendChild(holder);
    });
    if (gsap && !REDUCED) {
      gsap.fromTo($$(".split-char", elTitle),
        { yPercent: 115 },
        { yPercent: 0, duration: 0.55, ease: "power3.out", stagger: 0.02 });
    }
  }

  function showCase(index) {
    const next = (index + CASES.length) % CASES.length;
    if (!gsap || REDUCED) {
      caseIndex = next;
      paintCase(caseIndex);
      introTitle();
      return;
    }
    const tl = gsap.timeline();
    tl.fromTo([elClient, elDesc],
      { x: 0, opacity: 1 },
      { duration: 0.35, ease: "power3.out", x: 20, opacity: 0, stagger: 0.1 })
      .fromTo(elServices,
        { y: 0, opacity: 1 },
        { duration: 0.35, ease: "power3.out", y: -20, opacity: 0 }, "start+=0.25")
      .add(function () {
        caseIndex = next;
        paintCase(caseIndex);
      })
      .fromTo(elServices,
        { y: -20, opacity: 0 },
        { duration: 0.35, ease: "power3.out", y: 0, opacity: 1, clearProps: "all" })
      .fromTo([elClient, elDesc],
        { x: -20, opacity: 0 },
        { duration: 0.35, ease: "power3.out", x: 0, opacity: 1, stagger: 0.1, clearProps: "all" }, "+=0.1")
      .add(introTitle, "-=0.2");
  }

  function scheduleRotation() {
    if (caseTimer) window.clearTimeout(caseTimer);
    caseTimer = window.setTimeout(function () { showCase(caseIndex + 1); }, 8000);
  }

  if (shaker) {
    shaker.classList.add("is-visible");
    shaker.addEventListener("click", function () {
      let next = caseIndex;
      while (next === caseIndex) next = Math.floor(Math.random() * CASES.length);
      showCase(next);
      scheduleRotation();
    });
  }

  /* Auto-advance only while the hero is actually on screen */
  if ("IntersectionObserver" in window && heroSection) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) scheduleRotation();
        else if (caseTimer) window.clearTimeout(caseTimer);
      });
    }, { threshold: 0.25 }).observe(heroSection);
  } else {
    scheduleRotation();
  }

  doc.addEventListener("visibilitychange", function () {
    if (doc.hidden && caseTimer) window.clearTimeout(caseTimer);
    else if (heroSection) scheduleRotation();
  });

  paintCase(0);

  /* ── 05 · Split-text lite for the slogan words ──────────────────────── */

  const aboutSection = $("#about");
  const slogan = $("#slogan");
  const sloganWords = $$(".word", slogan || doc);
  const sloganSeps = $$(".sep", slogan || doc);

  /** Desktop offsets from the spec, scaled by breakpoint factor --k */
  function sloganScale() {
    const w = window.innerWidth;
    if (w <= 480) return 0.3;
    if (w <= 768) return 0.38;
    if (w <= 1024) return 0.55;
    return 1;
  }

  function placeWords(instant) {
    const k = sloganScale();
    sloganWords.forEach(function (word) {
      const x = parseFloat(word.dataset.ox) * k;
      const y = parseFloat(word.dataset.oy) * k;
      word.dataset.cx = x;
      word.dataset.cy = y;
      if (instant) {
        word.style.transform = "translate(" + x + "px," + y + "px)";
      }
    });
  }
  placeWords(true);

  /* ── 06 · Slogan scatter — pinned ScrollTrigger scrub (+=300%) ──────── */

  if (HAS_ST && !REDUCED && aboutSection && sloganWords.length) {
    const stage = $("#castleStage");
    const uiRing = $("#aboutUi");
    const world = window.__castleWorldRef;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutSection,
        start: "top top",
        end: "+=300%",
        scrub: true,
        pin: true,
        onUpdate: function (self) {
          if (window.__castleWorld) window.__castleWorld.setProgress(self.progress);
        }
      }
    });

    /* Phase 1 — source words scatter away (spec: Homepage.vue g()) */
    sloganWords.forEach(function (word, i) {
      tl.to(word, {
        duration: 2,
        opacity: 0,
        y: -(300 + rand(0, 50)),
        x: 100 + rand(0, 50),
        rotationZ: 15 + rand(0, 75),
        rotationX: 15 + rand(0, 25),
        z: 50 + rand(0, 50),
        ease: "power3.in"
      }, i * 0.08);
    });

    /* Ambient — stage breathes while pinned */
    tl.to(stage, { scale: 0.95, duration: 4, ease: "none" }, 0);

    /* Phase 2 — slogan words fly back home */
    sloganWords.forEach(function (word, i) {
      tl.to(word, {
        duration: 2,
        opacity: 1,
        x: parseFloat(word.dataset.cx),
        y: parseFloat(word.dataset.cy),
        rotationZ: 0,
        rotationX: 0,
        z: 0,
        ease: "power3.inOut"
      }, 2.1 + i * 0.1);
    });

    /* Phase 3 — punctuation fades in */
    tl.to(sloganSeps, {
      duration: 0.25,
      opacity: 1,
      stagger: 0.3,
      ease: "power3.out"
    }, ">-0.2");

    /* The customize ring rises beneath the castle (spec T(): yPercent lift) */
    if (uiRing) {
      tl.fromTo($("#castleRing"), { y: 70, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }, ">-0.4");
      gsap.set($("#castleRing"), { y: 70, opacity: 0 });
    }
    void world;
  } else {
    sloganSeps.forEach(function (sep) { sep.style.opacity = "1"; });
  }

  /* ── 07 · Three.js castle world (procedural, GLSL-free primitives) ─── */

  function createCastleWorld(canvas) {
    const renderer = new window.THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new window.THREE.Scene();

    const bgColor = new window.THREE.Color("#271A47");
    const fgColor = new window.THREE.Color("#DBC9FF");
    scene.fog = new window.THREE.Fog(bgColor.getHex(), 16, 52);

    const camera = new window.THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(0, 4.6, 15.5);
    camera.lookAt(0, 2, 0);

    scene.add(new window.THREE.AmbientLight(0xdbc9ff, 0.45));
    const sun = new window.THREE.DirectionalLight(0xffe9c4, 1.05);
    sun.position.set(6, 10, 7);
    scene.add(sun);
    const rim = new window.THREE.PointLight(0xc0ae7f, 0.9, 48);
    rim.position.set(-9, 6, -7);
    scene.add(rim);

    const wallMat = new window.THREE.MeshStandardMaterial({ color: 0xC0AE7F, roughness: 0.55, metalness: 0.1 });
    const roofMat = new window.THREE.MeshStandardMaterial({ color: 0xBC994E, roughness: 0.45, metalness: 0.15 });
    const baseMat = new window.THREE.MeshStandardMaterial({ color: 0x3A2B63, roughness: 0.9 });

    const castle = new window.THREE.Group();
    const flags = [];

    function box(w, h, d, mat, x, y, z) {
      const mesh = new window.THREE.Mesh(new window.THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      castle.add(mesh);
      return mesh;
    }

    /* Keep + corner towers + curtain walls + crenellations */
    box(2.7, 3.6, 2.7, wallMat, 0, 1.8, 0);
    [[-2.7, -2.7], [2.7, -2.7], [-2.7, 2.7], [2.7, 2.7]].forEach(function (p) {
      box(1.15, 4.8, 1.15, wallMat, p[0], 2.4, p[1]);
      const roof = new window.THREE.Mesh(new window.THREE.ConeGeometry(0.98, 1.8, 6), roofMat);
      roof.position.set(p[0], 5.7, p[1]);
      castle.add(roof);
    });
    box(4.35, 2.1, 0.5, wallMat, 0, 1.05, -2.7);
    box(4.35, 2.1, 0.5, wallMat, 0, 1.05, 2.7);
    box(0.5, 2.1, 4.35, wallMat, -2.7, 1.05, 0);
    box(0.5, 2.1, 4.35, wallMat, 2.7, 1.05, 0);
    for (let i = -1; i <= 1; i++) {
      box(0.34, 0.34, 0.34, roofMat, i * 1.35, 2.38, -2.7);
      box(0.34, 0.34, 0.34, roofMat, i * 1.35, 2.38, 2.7);
      box(0.34, 0.34, 0.34, roofMat, -2.7, 2.38, i * 1.35);
      box(0.34, 0.34, 0.34, roofMat, 2.7, 2.38, i * 1.35);
    }
    /* Gate */
    box(1.3, 1.7, 0.24, baseMat, 0, 0.85, 2.96);
    /* Plinth */
    const plinth = new window.THREE.Mesh(new window.THREE.CylinderGeometry(6.4, 7.2, 0.6, 36), baseMat);
    plinth.position.y = -0.3;
    castle.add(plinth);
    /* Banners on the front towers */
    [[-2.7, 1], [2.7, 1]].forEach(function (p, idx) {
      const flag = new window.THREE.Mesh(
        new window.THREE.PlaneGeometry(0.9, 0.5),
        new window.THREE.MeshStandardMaterial({ color: idx ? 0xBC994E : 0xDBC9FF, side: window.THREE.DoubleSide }));
      flag.position.set(p[0] + (idx ? -0.65 : 0.65), 5.1, p[1]);
      castle.add(flag);
      flags.push(flag);
    });
    castle.position.y = -1.4;
    scene.add(castle);

    /* Starfield */
    const starGeo = new window.THREE.BufferGeometry();
    const starCount = 650;
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 26 + Math.random() * 22;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) * 0.7 + 1;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeo.setAttribute("position", new window.THREE.BufferAttribute(pos, 3));
    const starMat = new window.THREE.PointsMaterial({
      color: fgColor.getHex(), size: 0.14, transparent: true, opacity: 0.8, fog: false
    });
    scene.add(new window.THREE.Points(starGeo, starMat));

    const state = {
      progress: 0,
      mode: 0,
      mouseX: 0, mouseY: 0,
      tMouseX: 0, tMouseY: 0
    };

    function resize() {
      const parent = canvas.parentNode;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resize();

    function render(dt, t) {
      state.tMouseX += (state.mouseX - state.tMouseX) * 0.04;
      state.tMouseY += (state.mouseY - state.tMouseY) * 0.04;
      castle.rotation.y += dt * 0.12 + state.progress * 0.004;
      castle.rotation.x = state.tMouseY * 0.12 + Math.sin(t * 0.3) * 0.02;
      camera.position.x = state.tMouseX * 1.6;
      camera.lookAt(0, 2, 0);
      flags.forEach(function (flag, i) {
        flag.rotation.y = Math.sin(t * (1.6 + i * 0.4)) * 0.5;
      });
      renderer.render(scene, camera);
    }

    function applyPalette(fgHex, bgHex) {
      fgColor.set(fgHex);
      bgColor.set(bgHex);
      scene.fog.color.copy(bgColor);
      starMat.color.copy(fgColor);
      baseMat.color.copy(bgColor).multiplyScalar(1.9);
    }

    /* Configurator modes: solid ecru → lilac wireframe → emissive tan */
    function switchConfig() {
      state.mode = (state.mode + 1) % 3;
      if (state.mode === 0) {
        wallMat.wireframe = false; roofMat.wireframe = false; baseMat.wireframe = false;
        wallMat.color.set(0xC0AE7F); wallMat.emissive && wallMat.emissive.set(0x000000);
        roofMat.color.set(0xBC994E);
      } else if (state.mode === 1) {
        wallMat.wireframe = true; roofMat.wireframe = true; baseMat.wireframe = true;
        wallMat.color.copy(fgColor);
        roofMat.color.copy(fgColor);
      } else {
        wallMat.wireframe = false; roofMat.wireframe = false; baseMat.wireframe = false;
        wallMat.emissive && wallMat.emissive.set(0xBC994E);
        wallMat.emissiveIntensity = 0.35;
        roofMat.color.set(0xDBC9FF);
      }
    }

    return {
      resize: resize,
      render: render,
      applyPalette: applyPalette,
      switchConfig: switchConfig,
      setProgress: function (p) { state.progress = p; },
      pointer: function (nx, ny) { state.mouseX = nx; state.mouseY = ny; }
    };
  }

  const castleCanvas = $("#castle");

  /** Probe WebGL support first so THREE never logs its own context error */
  function webglAvailable() {
    try {
      const probe = doc.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
        (probe.getContext("webgl") || probe.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }

  if (HAS_THREE && castleCanvas && webglAvailable()) {
    try {
      const world = createCastleWorld(castleCanvas);
      window.__castleWorld = world;
      window.addEventListener("mousemove", function (e) {
        world.pointer(
          (e.clientX / window.innerWidth) * 2 - 1,
          (e.clientY / window.innerHeight) * 2 - 1
        );
      }, { passive: true });
    } catch (err) {
      /* WebGL unavailable — fall back to the CSS gradient stage */
      const stageEl = $("#castleStage");
      if (stageEl) stageEl.classList.add("is-fallback");
      if (castleCanvas) castleCanvas.style.display = "none";
    }
  } else {
    const stageEl = $("#castleStage");
    if (stageEl) stageEl.classList.add("is-fallback");
    if (castleCanvas) castleCanvas.style.display = "none";
  }

  /* ── 08 · Configurator ring — flash + switch (spec V()/q()) ────────── */

  const castleRing = $("#castleRing");
  if (castleRing) {
    castleRing.addEventListener("click", function () {
      const world = window.__castleWorld;
      if (!world) return;
      if (!gsap || REDUCED) { world.switchConfig(); return; }
      gsap.to(aboutSection, {
        duration: 0.3, opacity: 0, yoyo: true, repeat: 1,
        onRepeat: function () { world.switchConfig(); },
        onComplete: function () { aboutSection.style.opacity = ""; }
      });
      if (header) {
        header.classList.add("is-hidden");
        window.setTimeout(function () { header.classList.remove("is-hidden"); }, 750);
      }
    });
  }

  /* ── 09 · Showreel canvas player (Plyr-style controls) ──────────────── */

  const reelCanvas = $("#showreelCanvas");
  const reelShell = $("#videoShell");
  const playBtn = $("#showreelPlay");
  const fillBar = $("#showreelFill");
  const timeLabel = $("#showreelTime");
  const REEL_DURATION = 42;

  const reel = (function () {
    if (!reelCanvas || !reelCanvas.getContext) return null;
    const ctx = reelCanvas.getContext("2d");
    const W = reelCanvas.width;
    const H = reelCanvas.height;
    let t = 0;
    let playing = false;

    function draw() {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#160b31");
      g.addColorStop(1, "#010101");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      const bands = [
        { color: "192,174,127", amp: 60, speed: 0.9, yBase: H * 0.62 },
        { color: "219,201,255", amp: 90, speed: 1.4, yBase: H * 0.5 },
        { color: "188,153,78", amp: 46, speed: 2.1, yBase: H * 0.72 }
      ];
      bands.forEach(function (band, bi) {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 12) {
          const y = band.yBase +
            Math.sin(x * 0.008 + t * band.speed + bi * 2) * band.amp +
            Math.sin(x * 0.02 - t * band.speed * 0.6) * (band.amp * 0.3);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = "rgba(" + band.color + ",0.14)";
        ctx.fill();
      });

      ctx.fillStyle = "rgba(219,201,255,0.9)";
      ctx.font = "600 26px Inter, sans-serif";
      ctx.fillText("REEL — ABSTRACT PLACEHOLDER", 40, 64);
      ctx.fillStyle = "rgba(219,201,255,0.5)";
      ctx.font = "400 13px Inter, sans-serif";
      ctx.fillText("CANVAS-DRAWN MOTION STAND-IN", 40, 92);

      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = "rgba(219,201,255," + (Math.random() * 0.05).toFixed(3) + ")";
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
      }

      const vignette = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(0,0,0,0.5)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);
    }

    function frame(dt) {
      if (!playing) return;
      t = (t + dt) % REEL_DURATION;
      draw();
      if (fillBar) fillBar.style.width = ((t / REEL_DURATION) * 100).toFixed(2) + "%";
      if (timeLabel) {
        const cur = Math.floor(t);
        timeLabel.textContent =
          "0" + Math.floor(cur / 60) + ":" + ("0" + (cur % 60)).slice(-2) +
          " / 00:42";
      }
    }

    draw();

    return {
      frame: frame,
      draw: draw,
      toggle: function () {
        playing = !playing;
        if (playBtn) {
          playBtn.setAttribute("aria-pressed", String(playing));
          playBtn.setAttribute("aria-label", playing ? "Pause showreel" : "Play showreel");
        }
        if (reelShell) reelShell.classList.toggle("is-playing", playing);
        const playIcon = playBtn && $(".plyr__play-icon", playBtn);
        const pauseIcon = playBtn && $(".plyr__pause-icon", playBtn);
        if (playIcon) playIcon.hidden = playing;
        if (pauseIcon) pauseIcon.hidden = !playing;
      },
      get playing() { return playing; },
      seekHome: function () { t = 0; }
    };
  })();

  if (playBtn && reel) {
    playBtn.addEventListener("click", function () { reel.toggle(); });
    if (reelCanvas) {
      reelCanvas.addEventListener("click", function () { reel.toggle(); });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !reel.playing && !REDUCED) reel.toggle();
          else if (!entry.isIntersecting && reel.playing) reel.toggle();
        });
      }, { threshold: 0.5 }).observe(reelShell || reelCanvas);
    }
  }

  /* ── 10 · Global RAF loop, resize, page-transition pulse, cookiebar ── */

  let lastFrame = performance.now();
  function tick(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    if (window.__castleWorld) window.__castleWorld.render(dt, now / 1000);
    if (reel) reel.frame(dt);
    window.requestAnimationFrame(tick);
  }
  if (!REDUCED) {
    window.requestAnimationFrame(tick);
  } else if (window.__castleWorld) {
    window.__castleWorld.render(0, 0); // single static frame
  }

  let resizeRaf = null;
  window.addEventListener("resize", function () {
    setVhVar();
    placeWords(false);
    if (window.__castleWorld) window.__castleWorld.resize();
    if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
    resizeRaf = window.requestAnimationFrame(function () {
      if (HAS_ST) window.ScrollTrigger.refresh();
    });
  });

  /* Gentle veil pulse on in-page navigation (§Page transitions) */
  const veilPulse = $("#pageTransition");
  $$("a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function () {
      const id = a.getAttribute("href");
      if (id.length < 2 || !doc.querySelector(id)) return;
      if (!gsap || REDUCED || !veilPulse) return;
      gsap.fromTo(veilPulse,
        { opacity: 0 },
        { opacity: 0.5, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.inOut" });
    });
  });

  /* Cookie bar — session-scoped choice, no tracking */
  const cookiebar = $("#cookiebar");
  const CONSENT_KEY = "epic-demo-consent";
  function storedConsent() {
    try { return window.sessionStorage.getItem(CONSENT_KEY); } catch (e) { return "seen"; }
  }
  if (cookiebar && !storedConsent()) {
    cookiebar.hidden = false;
    $$("[data-consent]", cookiebar).forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { window.sessionStorage.setItem(CONSENT_KEY, btn.dataset.consent); } catch (e) { /* private mode */ }
        cookiebar.hidden = true;
      });
    });
  }

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
