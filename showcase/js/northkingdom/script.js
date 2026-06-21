(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var qs = function (s, c) { return (c || doc).querySelector(s); };
  var qsa = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('js');

  var els = {
    loader: qs('#pageLoader'),
    header: qs('#siteHeader'),
    navToggle: qs('#navToggle'),
    menu: qs('#menuOverlay'),
    heroTitle: qs('#heroTitle'),
    hero: qs('#hero'),
    canvas: qs('#webglCanvas'),
    caseGrid: qs('#caseGrid'),
    frame: qs('#videoFrame'),
    reelCanvas: qs('#reelCanvas'),
    reelPlayBtn: qs('#reelPlayBtn'),
    reelToggleBtn: qs('#reelToggleBtn'),
    reelBar: qs('#reelBar'),
    reelFill: qs('#reelFill'),
    reelTime: qs('#reelTime'),
    reelMuteBtn: qs('#reelMuteBtn'),
    reelFullBtn: qs('#reelFullBtn'),
    heroPlay: qs('#heroPlay'),
    scrollTopBtn: qs('#scrollTopBtn'),
    year: qs('#year')
  };

  var REEL_DURATION = 131.4;
  var state = {
    menuOpen: false,
    playing: false,
    muted: true,
    reelT: 0,
    heroLoaded: false,
    prevHeaderY: window.pageYOffset,
    arrowVel: 0,
    arrowLastY: window.pageYOffset,
    mouseTX: 0,
    mouseTY: 0,
    mouseX: 0,
    mouseY: 0
  };

  function pad(n) {
    return (n < 10 ? '0' : '') + Math.floor(n);
  }

  function fmtTime(s) {
    return pad(s / 60) + ':' + pad(s % 60);
  }

  function splitText(el) {
    if (!el || el.dataset.splitDone) return;
    var text = el.textContent.trim().replace(/\s+/g, ' ');
    el.setAttribute('role', 'text');
    el.setAttribute('aria-label', text);
    el.textContent = '';
    var ci = 0;
    text.split(' ').forEach(function (word, wi) {
      if (wi > 0) el.appendChild(doc.createTextNode(' '));
      var w = doc.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(word, function (ch) {
        var c = doc.createElement('span');
        c.className = 'c';
        c.style.setProperty('--ci', ci);
        c.textContent = ch;
        ci += 1;
        w.appendChild(c);
      });
      el.appendChild(w);
    });
    el.dataset.splitDone = '1';
  }

  qsa('[data-split]').forEach(splitText);

  qsa('.case-card').forEach(function (card, i) {
    card.style.setProperty('--i', i % 4);
  });

  function observeReveals() {
    var targets = qsa('[data-reveal]').concat(qsa('.case-card'));
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('in-view'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }
  observeReveals();

  var lenis = null;
  if (!reducedMotion && typeof window.Lenis === 'function') {
    try {
      lenis = new window.Lenis({ duration: 1.15 });
    } catch (e) {
      lenis = null;
    }
  }

  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    qsa('.image-marquee').forEach(function (band) {
      window.gsap.fromTo(band,
        { yPercent: -3 },
        { yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
    });
    if (lenis) {
      lenis.on('scroll', window.ScrollTrigger.update);
    }
  }

  function scrollToEl(el) {
    if (lenis) {
      lenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  doc.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var id = link.getAttribute('href');
    if (!id || id === '#') return;
    var target = qs(id);
    if (!target) return;
    e.preventDefault();
    if (state.menuOpen) closeMenu();
    scrollToEl(target);
    history.replaceState(null, '', id);
  });

  function openMenu() {
    state.menuOpen = true;
    doc.body.setAttribute('data-menu-open', '');
    els.menu.setAttribute('aria-hidden', 'false');
    els.navToggle.setAttribute('aria-expanded', 'true');
    els.navToggle.setAttribute('aria-label', 'Close menu');
    var first = qs('.menu-list__item', els.menu);
    if (first) first.focus();
  }

  function closeMenu() {
    state.menuOpen = false;
    doc.body.removeAttribute('data-menu-open');
    els.menu.setAttribute('aria-hidden', 'true');
    els.navToggle.setAttribute('aria-expanded', 'false');
    els.navToggle.setAttribute('aria-label', 'Open menu');
    els.navToggle.focus();
  }

  els.navToggle.addEventListener('click', function () {
    if (state.menuOpen) closeMenu();
    else openMenu();
  });

  qsa('[data-menu-close]', els.menu).forEach(function (btn) {
    btn.addEventListener('click', closeMenu);
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.menuOpen) closeMenu();
  });

  function updateHeader() {
    if (!els.header) return;
    var y = window.pageYOffset;
    var dy = y - state.prevHeaderY;
    if (y > 140 && dy > 6) {
      els.header.setAttribute('data-is-visible', 'false');
    } else if (dy < -6 || y <= 140) {
      els.header.setAttribute('data-is-visible', 'true');
    }
    state.prevHeaderY = y;
  }

  var gl = null;

  var VERT = [
    'void main(){',
    '  gl_Position = vec4(position.xy, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'uniform float uTime;',
    'uniform vec2 uRes;',
    'uniform vec2 uMouse;',
    'uniform float uScroll;',
    'uniform float uIntro;',
    'float hash(vec2 p){',
    '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
    '}',
    'float noise(vec2 p){',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i);',
    '  float b = hash(i + vec2(1.0, 0.0));',
    '  float c = hash(i + vec2(0.0, 1.0));',
    '  float d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    'float roundedBox(vec2 p, vec2 b, float r){',
    '  vec2 d = abs(p) - b + r;',
    '  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;',
    '}',
    'void main(){',
    '  vec2 frag = gl_FragCoord.xy;',
    '  vec2 uv0 = (frag * 2.0 - uRes) / uRes.y;',
    '  float scale = mix(mix(1.35, 1.0, uIntro), 0.86, uScroll);',
    '  vec2 p = uv0 / scale - uMouse * 0.05;',
    '  vec3 base = vec3(0.020, 0.012, 0.067);',
    '  float n1 = noise(p * 1.4 + uTime * 0.05);',
    '  float n2 = noise(p * 3.1 - uTime * 0.04 + 7.3);',
    '  float neb = pow(n1 * n2, 2.0);',
    '  vec3 col = base + vec3(0.16, 0.10, 0.42) * neb;',
    '  col += vec3(0.03, 0.09, 0.30) * pow(noise(p * vec2(2.0, 6.0) + vec2(0.0, uTime * 0.25)), 3.0);',
    '  vec2 g = fract(p * 5.0) - 0.5;',
    '  col += vec3(0.05, 0.06, 0.12) * smoothstep(0.22, 0.02, length(g)) * 0.35;',
    '  float dB = roundedBox(p - vec2(0.0, 0.12), vec2(0.52, 0.42), 0.16);',
    '  float dT = max(-(p.y + 0.26), max(dot(p - vec2(0.52, -0.26), vec2(-0.662, 0.748)), dot(p - vec2(0.0, -0.72), vec2(0.662, 0.748))));',
    '  float d = min(dB, dT);',
    '  float inside = smoothstep(0.012, -0.012, d);',
    '  vec2 gp = p * 11.0 + vec2(0.0, -uTime * 1.2);',
    '  float dots = smoothstep(0.34, 0.20, length(fract(gp) - 0.5));',
    '  float wave = 0.5 + 0.5 * sin((p.y + p.x * 0.35) * 5.0 + uTime * 1.6 + noise(p * 2.0) * 2.0);',
    '  vec3 cA = vec3(0.12, 0.38, 1.00);',
    '  vec3 cB = vec3(0.62, 0.36, 1.00);',
    '  vec3 shieldCol = mix(cA, cB, wave) * (0.25 + 0.85 * wave);',
    '  float slot = roundedBox(p - vec2(0.0, 0.02), vec2(0.055, 0.24), 0.035);',
    '  float slotMask = smoothstep(-0.004, 0.012, slot);',
    '  float body = inside * dots * slotMask;',
    '  col = mix(col, shieldCol, body);',
    '  float rim = smoothstep(0.05, 0.0, abs(d));',
    '  col += mix(cA, vec3(1.0), 0.4) * rim * (0.35 + 0.4 * wave) * (1.0 - body * 0.6);',
    '  float halo = exp(-max(d, 0.0) * 5.0);',
    '  col += vec3(0.10, 0.16, 0.45) * halo * 0.35;',
    '  col *= 1.0 - 0.42 * length(uv0 * vec2(0.75, 1.0));',
    '  col += (hash(frag + fract(uTime) * 91.7) - 0.5) * 0.055;',
    '  col *= uIntro;',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function initWebGL() {
    if (!els.canvas || !els.hero) return false;
    if (typeof window.THREE === 'undefined') return false;
    try {
      var renderer = new window.THREE.WebGLRenderer({
        canvas: els.canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var scene = new window.THREE.Scene();
      var camera = new window.THREE.Camera();
      var uniforms = {
        uTime: { value: 0 },
        uRes: { value: new window.THREE.Vector2(1, 1) },
        uMouse: { value: new window.THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uIntro: { value: 0 }
      };
      var material = new window.THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: uniforms,
        depthTest: false,
        depthWrite: false
      });
      scene.add(new window.THREE.Mesh(new window.THREE.PlaneGeometry(2, 2), material));
      var sizeTarget = new window.THREE.Vector2();
      function resize() {
        var w = els.canvas.clientWidth || window.innerWidth;
        var h = els.canvas.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        renderer.getDrawingBufferSize(sizeTarget);
        uniforms.uRes.value.copy(sizeTarget);
      }
      window.addEventListener('resize', resize);
      resize();
      gl = { renderer: renderer, scene: scene, camera: camera, uniforms: uniforms };
      return true;
    } catch (err) {
      return false;
    }
  }

  function webglSupported() {
    try {
      var test = doc.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (test.getContext('webgl') || test.getContext('experimental-webgl')));
    } catch (err) {
      return false;
    }
  }

  if (!webglSupported() || !initWebGL()) {
    if (els.hero) els.hero.classList.add('no-webgl');
    if (els.canvas) els.canvas.style.display = 'none';
  }

  window.addEventListener('pointermove', function (e) {
    state.mouseTX = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouseTY = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  function updateHero(dt) {
    if (!gl) return;
    var vh = window.innerHeight || 1;
    var y = window.pageYOffset;
    if (y > vh * 1.25) return;
    var u = gl.uniforms;
    u.uTime.value += reducedMotion ? 0 : dt;
    u.uIntro.value = clamp(u.uIntro.value + (state.heroLoaded ? dt * 1.2 : -dt * 2), 0, 1);
    state.mouseX = lerp(state.mouseX, state.mouseTX, 0.05);
    state.mouseY = lerp(state.mouseY, state.mouseTY, 0.05);
    u.uMouse.value.set(state.mouseX, state.mouseY);
    u.uScroll.value = clamp(y / vh, 0, 1);
    gl.renderer.render(gl.scene, gl.camera);
  }

  var reelCtx = els.reelCanvas ? els.reelCanvas.getContext('2d') : null;

  function sizeReelCanvas() {
    if (!els.reelCanvas || !els.frame || !reelCtx) return;
    var rect = els.frame.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    els.reelCanvas.width = Math.max(2, Math.round(rect.width * dpr));
    els.reelCanvas.height = Math.max(2, Math.round(rect.height * dpr));
    drawReel(state.reelT);
  }

  function drawReel(t) {
    if (!reelCtx) return;
    var w = els.reelCanvas.width;
    var h = els.reelCanvas.height;
    if (w < 4 || h < 4) return;
    var grd = reelCtx.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#0b0730');
    grd.addColorStop(0.55, '#050311');
    grd.addColorStop(1, '#01010a');
    reelCtx.fillStyle = grd;
    reelCtx.fillRect(0, 0, w, h);

    var cx = w * (0.5 + Math.cos(t * 0.21) * 0.22);
    var cy = h * (0.44 + Math.sin(t * 0.17) * 0.16);
    var glow = reelCtx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.34);
    glow.addColorStop(0, 'rgba(88, 70, 220, 0.34)');
    glow.addColorStop(1, 'rgba(88, 70, 220, 0)');
    reelCtx.fillStyle = glow;
    reelCtx.fillRect(0, 0, w, h);

    var cx2 = w * (0.5 + Math.sin(t * 0.13 + 2.1) * 0.26);
    var cy2 = h * (0.56 + Math.cos(t * 0.11 + 1.2) * 0.18);
    var glow2 = reelCtx.createRadialGradient(cx2, cy2, 0, cx2, cy2, w * 0.28);
    glow2.addColorStop(0, 'rgba(30, 116, 255, 0.28)');
    glow2.addColorStop(1, 'rgba(30, 116, 255, 0)');
    reelCtx.fillStyle = glow2;
    reelCtx.fillRect(0, 0, w, h);

    var baseY = h * 0.78;
    var maxH = h * 0.34;
    var bw = w / 52;
    for (var i = 0; i < 52; i++) {
      var amp =
        Math.abs(Math.sin(i * 0.37 + t * 1.9)) * 0.55 +
        Math.abs(Math.sin(i * 0.113 - t * 0.83)) * 0.3 +
        Math.abs(Math.sin(i * 0.71 + t * 2.7)) * 0.15;
      var bh = Math.max(3, amp * maxH);
      var x = i * bw + bw * 0.18;
      var bgrd = reelCtx.createLinearGradient(0, baseY - bh, 0, baseY);
      bgrd.addColorStop(0, 'rgba(140, 110, 255, 0.85)');
      bgrd.addColorStop(1, 'rgba(24, 92, 255, 0.25)');
      reelCtx.fillStyle = bgrd;
      reelCtx.fillRect(x, baseY - bh, bw * 0.64, bh);
    }

    reelCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    reelCtx.lineWidth = 1;
    for (var sy = 0.5; sy < h; sy += 6) {
      reelCtx.beginPath();
      reelCtx.moveTo(0, sy);
      reelCtx.lineTo(w, sy);
      reelCtx.stroke();
    }

    var fs = Math.round(h * 0.038);
    reelCtx.font = '600 ' + fs + 'px "IBM Plex Mono", monospace';
    reelCtx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    reelCtx.fillText('NK SHOWREEL — LOOP', w * 0.04, h * 0.1);
    reelCtx.textAlign = 'right';
    reelCtx.fillText(fmtTime(t), w * 0.96, h * 0.1);
    reelCtx.textAlign = 'left';
  }

  function updateReelUI() {
    if (!els.reelFill || !els.reelBar || !els.reelTime) return;
    var pct = (state.reelT / REEL_DURATION) * 100;
    els.reelFill.style.width = pct.toFixed(2) + '%';
    els.reelBar.setAttribute('aria-valuenow', String(Math.round(pct)));
    els.reelTime.textContent = fmtTime(state.reelT) + ' / ' + fmtTime(REEL_DURATION);
  }

  function updateReel(dt) {
    if (!state.playing) return;
    state.reelT += dt;
    if (state.reelT >= REEL_DURATION) state.reelT -= REEL_DURATION;
    drawReel(state.reelT);
    updateReelUI();
  }

  function setPlaying(on) {
    state.playing = !!on;
    if (els.frame) els.frame.classList.toggle('is-playing', state.playing);
    if (els.reelToggleBtn) {
      els.reelToggleBtn.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
    }
    if (state.playing) sizeReelCanvas();
    if (!state.playing && reelCtx) drawReel(state.reelT);
  }

  function seekFromEvent(e) {
    if (!els.reelBar) return;
    var rect = els.reelBar.getBoundingClientRect();
    var ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    state.reelT = ratio * REEL_DURATION;
    drawReel(state.reelT);
    updateReelUI();
  }

  if (els.reelPlayBtn) {
    els.reelPlayBtn.addEventListener('click', function () { setPlaying(true); });
  }
  if (els.heroPlay) {
    els.heroPlay.addEventListener('click', function () {
      var section = qs('.featured-video');
      if (section) scrollToEl(section);
      window.setTimeout(function () { setPlaying(true); }, reducedMotion ? 100 : 800);
    });
  }
  if (els.reelToggleBtn) {
    els.reelToggleBtn.addEventListener('click', function () { setPlaying(!state.playing); });
  }
  if (els.reelMuteBtn) {
    els.reelMuteBtn.addEventListener('click', function () {
      state.muted = !state.muted;
      els.reelMuteBtn.setAttribute('aria-pressed', String(state.muted));
      els.reelMuteBtn.setAttribute('aria-label', state.muted ? 'Unmute' : 'Mute');
      if (els.frame) els.frame.classList.toggle('is-muted', state.muted);
    });
  }
  if (els.reelFullBtn) {
    els.reelFullBtn.addEventListener('click', function () {
      if (!doc.fullscreenElement) {
        if (els.frame.requestFullscreen) {
          var p = els.frame.requestFullscreen();
          if (p && p.catch) p.catch(function () {});
        }
      } else if (doc.exitFullscreen) {
        doc.exitFullscreen();
      }
    });
  }
  if (els.reelBar) {
    els.reelBar.addEventListener('pointerdown', function (e) {
      seekFromEvent(e);
      var move = function (ev) { seekFromEvent(ev); };
      var up = function () {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
    els.reelBar.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        state.reelT = clamp(state.reelT + 5, 0, REEL_DURATION);
        drawReel(state.reelT);
        updateReelUI();
      } else if (e.key === 'ArrowLeft') {
        state.reelT = clamp(state.reelT - 5, 0, REEL_DURATION);
        drawReel(state.reelT);
        updateReelUI();
      }
    });
  }

  doc.addEventListener('fullscreenchange', function () {
    window.setTimeout(sizeReelCanvas, 60);
  });

  if ('ResizeObserver' in window && els.frame) {
    new ResizeObserver(function () { sizeReelCanvas(); }).observe(els.frame);
  } else {
    window.addEventListener('resize', sizeReelCanvas);
  }

  sizeReelCanvas();
  updateReelUI();

  if (els.scrollTopBtn) {
    els.scrollTopBtn.addEventListener('click', function () {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  function updateArrow() {
    if (!els.scrollTopBtn) return;
    var y = window.pageYOffset;
    var delta = y - state.arrowLastY;
    state.arrowVel = lerp(state.arrowVel, delta, 0.14);
    state.arrowLastY = y;
    var angle = clamp(state.arrowVel * 0.45, -80, 80);
    var arrow = qs('.scroll-top__arrow', els.scrollTopBtn);
    if (arrow) arrow.style.setProperty('--angle', angle.toFixed(2) + 'deg');
  }

  function markLoaded() {
    if (state.heroLoaded) return;
    state.heroLoaded = true;
    root.classList.add('is-loaded');
    if (els.heroTitle) els.heroTitle.classList.add('in-view');
  }

  if (doc.readyState === 'complete') {
    window.setTimeout(markLoaded, 350);
  } else {
    window.addEventListener('load', function () {
      window.setTimeout(markLoaded, 350);
    });
  }
  window.setTimeout(markLoaded, 3200);

  if (els.year) els.year.textContent = String(new Date().getFullYear());

  var lastFrame = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (lenis) lenis.raf(now);
    updateHeader();
    updateHero(dt);
    updateReel(dt);
    updateArrow();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
