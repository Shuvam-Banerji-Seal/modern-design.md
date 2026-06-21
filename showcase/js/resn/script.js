/* ============================================================
   Resn — design study recreation · script
   Stage: THREE.js shard field + gem drop · GSAP choreography ·
   WebAudio procedural ambience · scene cycling interactive bar
   ============================================================ */

(function () {
  'use strict';

  /* ---------------- helpers ---------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var REDUCED = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var HAS_GSAP = typeof window.gsap !== 'undefined';
  var HAS_THREE = typeof window.THREE !== 'undefined';

  function D(sec) { return REDUCED ? 0.01 : sec; }

  /* ---------------- gsap fallback shim (offline safety) ---------------- */
  if (!HAS_GSAP) {
    var normalize = function (t) {
      if (typeof t === 'string') return Array.prototype.slice.call(document.querySelectorAll(t));
      if (t && t.nodeType) return [t];
      if (t && typeof t.length === 'number') return Array.prototype.slice.call(t);
      return [t];
    };
    var SKIP = { duration: 1, delay: 1, ease: 1, stagger: 1, onComplete: 1, onUpdate: 1, repeat: 1, yoyo: 1 };
    var applyCss = function (el, v) {
      var tr = '';
      if (typeof v.opacity === 'number') el.style.opacity = v.opacity;
      if (v.x !== undefined || v.y !== undefined) {
        tr = 'translate3d(' + (v.x || 0) + 'px,' + (v.y || 0) + 'px,0)';
      }
      if (typeof v.scale === 'number') tr += ' scale(' + v.scale + ')';
      if (tr) el.style.transform = tr;
      if (v.width !== undefined) el.style.width = v.width;
    };
    var tween = function (targets, vars) {
      normalize(targets).forEach(function (el) {
        if (!el) return;
        if (!el.nodeType) {
          for (var k in vars) {
            if (!SKIP[k] && typeof vars[k] !== 'function') { try { el[k] = vars[k]; } catch (e) {} }
          }
          return;
        }
        applyCss(el, vars);
      });
      if (vars.onUpdate) vars.onUpdate();
      if (vars.onComplete) setTimeout(vars.onComplete, 0);
      return { kill: function () {} };
    };
    window.gsap = {
      to: tween,
      set: tween,
      fromTo: function (targets, fromVars, toVars) {
        normalize(targets).forEach(function (el) {
          if (el && el.nodeType === 1) applyCss(el, fromVars);
        });
        return tween(targets, toVars);
      },
      delayedCall: function (sec, fn) { setTimeout(fn, sec * 1000); },
      timeline: function () {
        var tl = {
          to: function (t, v) { tween(t, v); return tl; },
          fromTo: function (t, f, v) { window.gsap.fromTo(t, f, v); return tl; },
          set: function (t, v) { tween(t, v); return tl; },
          call: function (fn) { fn && fn(); return tl; },
          kill: function () {}
        };
        return tl;
      }
    };
  }
  var gsap = window.gsap;

  /* ---------------- state ---------------- */
  var state = {
    scene: 0,
    sceneCount: 5,
    menuOpen: false,
    reelOpen: false,
    projectOpen: false,
    audioOn: false,
    playing: false,
    busy: false
  };

  /* ---------------- procedural audio ---------------- */
  var AudioEngine = {
    ctx: null,
    master: null,

    ready: function () {
      if (this.ctx) return true;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0;
        this.master.connect(this.ctx.destination);

        var self = this;
        [[55, 0.5], [82.41, 0.3], [110, 0.16], [164.81, 0.09]].forEach(function (pair) {
          var osc = self.ctx.createOscillator();
          var g = self.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = pair[0];
          g.gain.value = pair[1];
          osc.connect(g);
          g.connect(self.master);
          osc.start();
        });

        var lfo = this.ctx.createOscillator();
        var lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = 0.11;
        lfoGain.gain.value = 0.05;
        lfo.connect(lfoGain);
        lfoGain.connect(this.master.gain);
        lfo.start();
        return true;
      } catch (err) {
        this.ctx = null;
        return false;
      }
    },

    start: function () {
      if (!this.ready()) return false;
      try {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.master.gain.setTargetAtTime(0.09, this.ctx.currentTime, 0.6);
      } catch (err) { /* noop */ }
      return true;
    },

    stop: function () {
      if (!this.ctx) return;
      try {
        this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
      } catch (err) { /* noop */ }
    },

    blip: function (freq, dur, vol) {
      if (!state.audioOn || !this.ctx) return;
      try {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        var t = this.ctx.currentTime;
        var o = this.ctx.createOscillator();
        var g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(this.ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.05);
      } catch (err) { /* noop */ }
    }
  };

  /* ---------------- THREE.js shard stage ---------------- */
  var SHARD_PALETTES = [
    [0x171719, 0x1A191B, 0x1C1A1C, 0x1E1C20],
    [0x161A1E, 0x181D21, 0x1A2024, 0x1D2328],
    [0x1D1817, 0x201B19, 0x231D1B, 0x261F1D],
    [0x18171D, 0x1B191F, 0x1E1B22, 0x211E25],
    [0x1A1A17, 0x1E1D1A, 0x21201C, 0x24231E]
  ];
  var SCENE_SPEEDS = [1, 0.7, 1.35, 0.55, 1.1];

  function webglSupported() {
    try {
      var probe = document.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (probe.getContext('webgl') || probe.getContext('experimental-webgl')));
    } catch (err) {
      return false;
    }
  }

  function initThree() {
    if (!HAS_THREE || !webglSupported()) return null;
    var canvas = document.getElementById('webgl-canvas');
    if (!canvas) return null;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    } catch (err) {
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0x141214);
    scene.fog = new THREE.FogExp2(0x141214, 0.05);

    var camera = new THREE.PerspectiveCamera(
      55, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 9);

    var world = new THREE.Group();
    scene.add(world);

    /* --- shard field --- */
    var shardGeo = new THREE.PlaneGeometry(1, 1);
    var shards = [];
    var COUNT = REDUCED ? 42 : 112;

    for (var i = 0; i < COUNT; i++) {
      var palIdx = i % 4;
      var mat = new THREE.MeshBasicMaterial({
        color: SHARD_PALETTES[0][palIdx],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.94
      });
      var m = new THREE.Mesh(shardGeo, mat);
      var w = 0.5 + Math.random() * 2.3;
      m.scale.set(w, w * (0.55 + Math.random()), 1);
      m.position.set(
        (Math.random() - 0.5) * 36,
        (Math.random() - 0.5) * 20,
        -2 - Math.random() * 20);
      m.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI);
      m.userData = {
        rx: (Math.random() - 0.5) * 0.28,
        ry: (Math.random() - 0.5) * 0.28,
        rz: (Math.random() - 0.5) * 0.2,
        phase: Math.random() * Math.PI * 2,
        amp: 0.12 + Math.random() * 0.4,
        baseY: m.position.y,
        target: new THREE.Color(SHARD_PALETTES[0][palIdx])
      };
      world.add(m);
      shards.push(m);
    }

    /* --- signature drop gem --- */
    var gem = new THREE.Group();
    var wire = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.7, 0),
      new THREE.MeshBasicMaterial({
        color: 0xffffff, wireframe: true, transparent: true, opacity: 0.36
      }));
    var core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.6, 0),
      new THREE.MeshBasicMaterial({
        color: 0xFFDA93, transparent: true, opacity: 0.85
      }));
    gem.add(wire);
    gem.add(core);
    scene.add(gem);
    var gemGone = false;

    /* --- faint particle dust --- */
    var dustGeo = new THREE.BufferGeometry();
    var dustPos = new Float32Array(320 * 3);
    for (var d = 0; d < dustPos.length; d += 3) {
      dustPos[d] = (Math.random() - 0.5) * 44;
      dustPos[d + 1] = (Math.random() - 0.5) * 26;
      dustPos[d + 2] = -1 - Math.random() * 26;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    var dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      color: 0xffffff, size: 0.05, transparent: true, opacity: 0.3,
      depthWrite: false
    }));
    scene.add(dust);

    /* --- ripple pool --- */
    var ripples = [];
    for (var r = 0; r < 3; r++) {
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(0.96, 1.0, 72),
        new THREE.MeshBasicMaterial({
          color: 0xffffff, transparent: true, opacity: 0,
          side: THREE.DoubleSide, depthWrite: false
        }));
      ring.visible = false;
      scene.add(ring);
      ripples.push(ring);
    }

    function fireRipple(delaySec) {
      var mesh = null;
      for (var k = 0; k < ripples.length; k++) {
        if (!ripples[k].visible) { mesh = ripples[k]; break; }
      }
      if (!mesh || REDUCED) return;
      mesh.position.copy(gem.position);
      mesh.visible = true;
      mesh.scale.set(1, 1, 1);
      mesh.material.opacity = 0.85;
      var sTarget = { x: 30, y: 30 };
      gsap.to(mesh.scale, {
        x: sTarget.x, y: sTarget.y,
        duration: D(1.5), delay: D(delaySec || 0), ease: 'power2.out'
      });
      gsap.to(mesh.material, {
        opacity: 0,
        duration: D(1.5), delay: D(delaySec || 0), ease: 'power2.out',
        onComplete: function () { mesh.visible = false; }
      });
    }

    /* --- public controls --- */
    var speedFactor = SCENE_SPEEDS[0] * (REDUCED ? 0.2 : 1);

    function setScene(idx) {
      var pal = SHARD_PALETTES[idx % SHARD_PALETTES.length];
      shards.forEach(function (s, n) {
        s.userData.target.setHex(pal[n % pal.length]);
      });
      speedFactor = SCENE_SPEEDS[idx % SCENE_SPEEDS.length] * (REDUCED ? 0.2 : 1);
    }

    function dropGem(done) {
      gemGone = true;
      fireRipple(0.05);
      fireRipple(0.4);
      var rotY = gem.rotation.y;
      gsap.to(gem.rotation, {
        y: rotY + 6, duration: D(1.05), ease: 'power1.in'
      });
      gsap.to(gem.position, {
        y: -17, duration: D(1.0), delay: D(0.14),
        ease: 'power2.in',
        onComplete: function () { if (done) done(); }
      });
    }

    function restoreGem() {
      gsap.to(gem.position, {
        y: 0, duration: D(0.9), ease: 'power2.out',
        onComplete: function () { gemGone = false; }
      });
      gsap.to(gem.rotation, { y: gem.rotation.y - 6, duration: D(0.9) });
    }

    /* --- pointer parallax --- */
    var mx = 0, my = 0;
    window.addEventListener('pointermove', function (ev) {
      mx = (ev.clientX / window.innerWidth) * 2 - 1;
      my = (ev.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    /* --- render loop --- */
    var clock = new THREE.Clock();

    function tick() {
      requestAnimationFrame(tick);
      var dt = Math.min(clock.getDelta(), 0.05);
      var t = clock.elapsedTime;

      world.rotation.y += dt * 0.02 * speedFactor;
      dust.rotation.y -= dt * 0.012 * speedFactor;

      for (var i = 0; i < shards.length; i++) {
        var s = shards[i], ud = s.userData;
        s.rotation.x += ud.rx * dt * speedFactor;
        s.rotation.y += ud.ry * dt * speedFactor;
        s.rotation.z += ud.rz * dt * speedFactor;
        s.position.y = ud.baseY + Math.sin(t * 0.5 + ud.phase) * ud.amp;
        s.material.color.lerp(ud.target, Math.min(1, dt * 2.2));
      }

      if (!gemGone) {
        gem.rotation.y += dt * 0.45;
        wire.rotation.z -= dt * 0.18;
        gem.position.y = Math.sin(t * 0.8) * 0.22;
      }

      camera.position.x += (mx * 1.15 - camera.position.x) * Math.min(1, dt * 2.4);
      camera.position.y += (-my * 0.85 - camera.position.y) * Math.min(1, dt * 2.4);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    tick();

    window.addEventListener('resize', function () {
      var w = window.innerWidth;
      var h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });

    return {
      setScene: setScene,
      dropGem: dropGem,
      restoreGem: restoreGem,
      rippleBurst: function () { fireRipple(0); }
    };
  }

  var three = initThree();

  /* ---------------- preloader ---------------- */
  function pad2(n) { return ('0' + n).slice(-2); }
  function pctText(n) { return n >= 100 ? '100' : pad2(n); }

  function countUpAwards() {
    $$('.awards-ticker__count').forEach(function (el, i) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var o = { v: 0 };
      gsap.to(o, {
        v: target,
        duration: D(1.3),
        delay: D(0.1 + i * 0.08),
        ease: 'power2.out',
        onUpdate: function () { el.textContent = pad2(Math.round(o.v)); }
      });
    });
  }

  function runLoader() {
    var loader = $('#loader');
    var pct = $('#loaderPercent');
    var bar = $('#barProgress');
    if (!loader || !pct || !bar) return;
    loader.classList.add('is-on');

    var o = { v: 0 };
    gsap.to(o, {
      v: 100,
      duration: D(2.1),
      ease: 'power1.inOut',
      onUpdate: function () {
        bar.style.width = o.v + '%';
        pct.textContent = pctText(Math.floor(o.v)) + '%';
      },
      onComplete: finishLoading
    });
  }

  function finishLoading() {
    var loader = $('#loader');
    if (loader) loader.classList.add('is-done');
    /* removing .is-loading lets the CSS transitions wake the home UI */
    document.body.classList.remove('is-loading');
    countUpAwards();
  }

  /* ---------------- interactive bar / scene cycling ---------------- */
  var SLOTS = [-100, -50, 0, 50, 100];

  function paintBarIndex() {
    var el = $('#barIndex');
    if (!el) return;
    el.textContent = pad2(state.scene + 1);
    gsap.fromTo(el,
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: D(0.5), ease: 'power3.out' });
  }

  function placeCircle(instant) {
    var el = $('#barCircle');
    if (!el) return;
    if (instant || REDUCED) {
      gsap.set(el, { x: SLOTS[state.scene] });
    } else {
      gsap.to(el, { x: SLOTS[state.scene], duration: 0.55, ease: 'power3.inOut' });
    }
  }

  function cycleScene() {
    state.scene = (state.scene + 1) % state.sceneCount;
    placeCircle(false);
    paintBarIndex();
    if (three) three.setScene(state.scene);
    AudioEngine.blip(660, 0.07, 0.05);
    var hit = $('#barHit');
    if (hit) {
      hit.setAttribute('aria-label',
        'Cycle background scene — showing scene ' + (state.scene + 1) +
        ' of ' + state.sceneCount);
    }
  }

  function bindBar() {
    var hit = $('#barHit');
    if (!hit) return;
    hit.addEventListener('click', cycleScene);
    hit.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        cycleScene();
      }
    });
  }

  /* ---------------- discover menu ---------------- */
  function setMenuAria(open) {
    var overlay = $('#work-menu');
    var btn = $('.shell__button--menu');
    if (overlay) overlay.setAttribute('aria-hidden', String(!open));
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  function openMenu() {
    if (state.menuOpen) return;
    if (state.reelOpen) closeReel();
    if (state.projectOpen) closeProject();
    state.menuOpen = true;
    var overlay = $('#work-menu');
    if (!overlay) return;
    overlay.classList.add('is-open');
    document.body.classList.add('overlay-open');
    setMenuAria(true);
    gsap.fromTo('#work-menu .work__menu-list-btn',
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: D(0.45), ease: 'power2.out', stagger: 0.04 });
    var first = $('#work-menu .work__menu-list-btn');
    if (first) first.focus({ preventScroll: true });
    AudioEngine.blip(880, 0.06, 0.04);
  }

  function closeMenu(refocus) {
    if (!state.menuOpen) return;
    state.menuOpen = false;
    var overlay = $('#work-menu');
    if (overlay) overlay.classList.remove('is-open');
    document.body.classList.remove('overlay-open');
    setMenuAria(false);
    if (refocus) {
      var btn = $('.shell__button--menu');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function bindMenu() {
    $$('#work-menu .work__menu-list-btn').forEach(function (btn) {
      btn.addEventListener('mouseenter', function () {
        AudioEngine.blip(1240, 0.045, 0.035);
      });
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-menu-action');
        closeMenu(false);
        if (action === 'all') {
          /* let the menu exit before the project fades in */
          setTimeout(openProject, REDUCED ? 40 : 380);
        }
      });
    });
    var closer = $('[data-menu-close]');
    if (closer) {
      closer.addEventListener('click', function () { closeMenu(true); });
    }
    /* click on the backdrop (not a menu item) also dismisses the menu */
    var overlay = $('#work-menu');
    if (overlay) {
      overlay.addEventListener('click', function (ev) {
        if (ev.target === overlay) closeMenu(true);
      });
    }
  }

  /* ---------------- showreel ---------------- */
  var REEL_LENGTH = 72; /* seconds of simulated runtime */
  var reelTimer = null;
  var reelT = 0;

  function fmtTime(s) {
    var m = Math.floor(s / 60);
    var r = Math.floor(s % 60);
    return pad2(m) + ':' + pad2(r);
  }

  function paintReel() {
    var barEl = $('#reelProgressBar');
    var tc = $('#reelTimecode');
    if (barEl) barEl.style.width = ((reelT / REEL_LENGTH) * 100) + '%';
    if (tc) tc.textContent = fmtTime(reelT) + ' / ' + fmtTime(REEL_LENGTH);
  }

  function stopPlayback(resetHead) {
    if (reelTimer) { clearInterval(reelTimer); reelTimer = null; }
    state.playing = false;
    var playBtn = $('#reelPlay');
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', 'false');
      var label = playBtn.querySelector('.reel-play__label');
      if (label) label.textContent = 'Play Reel';
    }
    if (resetHead) { reelT = 0; paintReel(); }
  }

  function togglePlay() {
    if (state.playing) {
      stopPlayback(false);
      AudioEngine.blip(420, 0.06, 0.04);
      return;
    }
    state.playing = true;
    var playBtn = $('#reelPlay');
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', 'true');
      var label = playBtn.querySelector('.reel-play__label');
      if (label) label.textContent = 'Pause Reel';
    }
    AudioEngine.blip(720, 0.07, 0.05);
    reelTimer = setInterval(function () {
      reelT += 0.25;
      if (reelT >= REEL_LENGTH) {
        reelT = REEL_LENGTH;
        paintReel();
        stopPlayback(true);
        return;
      }
      paintReel();
    }, 250);
  }

  function openReel() {
    if (state.reelOpen) return;
    if (state.menuOpen) closeMenu(false);
    if (state.projectOpen) closeProject();
    state.reelOpen = true;
    var page = $('#showreel');
    if (!page) return;
    page.classList.add('is-open');
    page.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');
    stopPlayback(true);
    var closer = page.querySelector('.close-control');
    if (closer) closer.focus({ preventScroll: true });
    AudioEngine.blip(980, 0.06, 0.04);
  }

  function closeReel(refocus) {
    if (!state.reelOpen) return;
    state.reelOpen = false;
    stopPlayback(true);
    var page = $('#showreel');
    if (page) {
      page.classList.remove('is-open');
      page.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('overlay-open');
    if (refocus) {
      var btn = $('.shell__button--reel');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function bindReel() {
    var play = $('#reelPlay');
    if (play) play.addEventListener('click', togglePlay);
    $$('[data-close="showreel"]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeReel(true); });
    });
  }

  /* ---------------- drop → project sequence ---------------- */
  function doDrop() {
    if (state.busy) return;
    state.busy = true;
    if (state.menuOpen) closeMenu(false);
    if (state.reelOpen) closeReel(false);

    var icon = $('.shell__button--drop .button__icon');
    if (icon) {
      gsap.fromTo(icon,
        { scale: 1 },
        { scale: 0.55, duration: D(0.16), yoyo: true, repeat: 1, ease: 'power2.out' });
    }
    AudioEngine.blip(240, 0.3, 0.06);

    if (three) {
      three.dropGem(function () {
        openProject();
      });
      /* safety net in case a tween never resolves */
      setTimeout(function () { openProject(); }, 2200);
    } else {
      setTimeout(openProject, REDUCED ? 80 : 700);
    }
  }

  function openProject() {
    if (state.projectOpen) { state.busy = false; return; }
    state.projectOpen = true;
    state.busy = false;
    var page = $('#project-page');
    if (!page) return;
    page.classList.add('is-open');
    page.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overlay-open');
    var scroller = page.querySelector('.project-scroll');
    if (scroller) scroller.scrollTop = 0;
    gsap.fromTo('.project-inner',
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: D(0.7), delay: D(0.12), ease: 'power2.out' });
    var closer = page.querySelector('.close-control');
    if (closer) closer.focus({ preventScroll: true });
    AudioEngine.blip(560, 0.09, 0.05);
  }

  function closeProject(refocus) {
    if (!state.projectOpen) return;
    state.projectOpen = false;
    var page = $('#project-page');
    if (page) {
      page.classList.remove('is-open');
      page.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('overlay-open');
    if (three) three.restoreGem();
    if (refocus) {
      var btn = $('.shell__button--drop');
      if (btn) btn.focus({ preventScroll: true });
    }
    AudioEngine.blip(360, 0.08, 0.04);
  }

  function bindProject() {
    $$('[data-close="project"]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeProject(true); });
    });
  }

  /* ---------------- shell buttons + audio toggle ---------------- */
  function toggleSound(btn) {
    state.audioOn = !state.audioOn;
    if (state.audioOn && !AudioEngine.start()) {
      state.audioOn = false;
    }
    if (!state.audioOn) AudioEngine.stop();
    btn.classList.toggle('is-muted', !state.audioOn);
    btn.classList.toggle('is-playing', state.audioOn);
    btn.setAttribute('aria-pressed', String(state.audioOn));
    if (state.audioOn) AudioEngine.blip(1040, 0.08, 0.05);
  }

  function bindShell() {
    $$('.js-shell-btn').forEach(function (btn) {
      btn.addEventListener('mouseenter', function () {
        AudioEngine.blip(1400, 0.035, 0.03);
      });
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-action');
        if (action === 'audio') { toggleSound(btn); return; }
        if (action === 'discover') {
          if (state.menuOpen) { closeMenu(true); } else { openMenu(); }
          return;
        }
        if (action === 'reel') { openReel(); return; }
        if (action === 'drop') { doDrop(); }
      });
    });
  }

  /* ---------------- global wiring ---------------- */
  function bindGlobals() {
    /* dead demo links never navigate away */
    document.addEventListener('click', function (ev) {
      var dead = ev.target.closest ? ev.target.closest('[data-dead]') : null;
      if (dead) {
        ev.preventDefault();
        AudioEngine.blip(500, 0.05, 0.04);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (state.projectOpen) { closeProject(true); return; }
      if (state.reelOpen) { closeReel(true); return; }
      if (state.menuOpen) { closeMenu(true); }
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    bindShell();
    bindBar();
    bindMenu();
    bindReel();
    bindProject();
    bindGlobals();
    placeCircle(true);
    paintReel();
    runLoader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
