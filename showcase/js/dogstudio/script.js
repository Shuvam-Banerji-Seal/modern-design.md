(function () {
  'use strict';

  var doc = document;
  var win = window;
  var root = doc.documentElement;
  var body = doc.body;

  root.classList.add('js');

  var reducedMotion = false;
  if (win.matchMedia) {
    reducedMotion = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  var hasGsap = typeof win.gsap !== 'undefined';
  var mouseTX = 0;
  var mouseTY = 0;
  var mouseX = 0;
  var mouseY = 0;
  var scrollP = 0;
  var lastScrollY = 0;
  var ticking = false;

  function $(sel, ctx) {
    return (ctx || doc).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  var splitTargets = $$('.fx-parent[data-split]');
  splitTargets.forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    var frag = doc.createDocumentFragment();
    var index = 0;
    words.forEach(function (word) {
      var wrap = doc.createElement('span');
      wrap.className = 'fx-word';
      Array.prototype.forEach.call(word, function (ch) {
        var letter = doc.createElement('span');
        letter.className = 'fx-letter';
        letter.textContent = ch;
        letter.style.setProperty('--i', index);
        index += 1;
        wrap.appendChild(letter);
      });
      frag.appendChild(wrap);
    });
    el.appendChild(frag);
  });

  var grain = doc.createElement('div');
  grain.className = 'grain-overlay';
  grain.setAttribute('aria-hidden', 'true');
  body.appendChild(grain);

  var loader = $('#siteLoader');
  var loaderRing = $('#loaderRing');
  var loaderCount = $('#loaderCount');
  var RING_LEN = 339.292;

  function animateLoader(duration, onDone) {
    if (!loader) {
      if (onDone) onDone();
      return;
    }
    if (!animOK()) {
      finishLoader(onDone);
      return;
    }
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var p = clamp((ts - start) / duration, 0, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      setLoaderProgress(eased);
      if (p < 1) {
        win.requestAnimationFrame(frame);
      } else {
        finishLoader(onDone);
      }
    }
    win.requestAnimationFrame(frame);
  }

  function setLoaderProgress(p) {
    if (loaderRing) {
      loaderRing.style.strokeDashoffset = String(RING_LEN * (1 - p));
    }
    if (loaderCount) {
      loaderCount.textContent = String(Math.round(p * 100)).padStart(2, '0');
    }
  }

  function finishLoader(onDone) {
    setLoaderProgress(1);
    if (!loader) {
      if (onDone) onDone();
      return;
    }
    loader.classList.add('is-hidden');
    win.setTimeout(function () {
      if (onDone) onDone();
    }, 350);
  }

  function animOK() {
    return !reducedMotion;
  }

  var heroCenter = $('.home-hero-center');
  var revealTargets = [];
  var heroTargets = [];

  function collectRevealTargets() {
    revealTargets = $$('.js-in-view').filter(function (el) {
      if (heroCenter && heroCenter.contains(el)) {
        heroTargets.push(el);
        return false;
      }
      return true;
    });
    $$('.line').forEach(function (line) {
      if (!(heroCenter && heroCenter.contains(line))) {
        revealTargets.push(line);
      }
    });
  }

  var io = null;

  function setupObserver() {
    if (!('IntersectionObserver' in win)) {
      revealTargets.concat(heroTargets).forEach(function (el) {
        el.classList.add('in-view');
      });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  }

  function releaseHero() {
    if (heroCenter) {
      heroCenter.classList.add('hero-in');
    }
    if (io) {
      heroTargets.forEach(function (el) {
        io.observe(el);
      });
    } else {
      heroTargets.forEach(function (el) {
        el.classList.add('in-view');
      });
    }
  }

  var header = $('.site-header');
  var parallaxEls = $$('[data-parallax]').filter(function (el) {
    return !el.hasAttribute('data-mouse');
  });

  function updateScroll() {
    ticking = false;
    var sy = win.scrollY || win.pageYOffset || 0;
    var vh = win.innerHeight || 1;
    scrollP = clamp(sy / vh, 0, 1);

    if (header) {
      if (sy > lastScrollY && sy > 160 && !root.classList.contains('menu-open')) {
        header.classList.add('is-dimmed');
      } else {
        header.classList.remove('is-dimmed');
      }
    }
    lastScrollY = sy;

    if (!animOK()) {
      return;
    }
    parallaxEls.forEach(function (el) {
      var host = el.parentElement;
      if (!host) return;
      var rect = host.getBoundingClientRect();
      if (rect.bottom < -240 || rect.top > vh + 240) return;
      var rate = parseFloat(el.getAttribute('data-parallax')) || -0.08;
      var offset = clamp(rect.top * rate, -120, 160);
      el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
    });

    var canvas = $('#dogScene');
    if (canvas && !root.classList.contains('no-webgl')) {
      canvas.classList.toggle('is-faded', sy > vh * 1.15);
    }
  }

  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      win.requestAnimationFrame(updateScroll);
    }
  }

  var heroBgInner = $('.home-background .bg-inner[data-mouse]');

  function updatePointer(e) {
    var nx = (e.clientX / (win.innerWidth || 1)) * 2 - 1;
    var ny = (e.clientY / (win.innerHeight || 1)) * 2 - 1;
    mouseTX = nx;
    mouseTY = ny;
    if (heroBgInner && animOK()) {
      heroBgInner.style.transform =
        'translate3d(' + (nx * 16).toFixed(1) + 'px,' + (ny * 12).toFixed(1) + 'px,0)';
    }
  }

  var menuButton = $('#menuButton');
  var menuEl = $('#siteMenu');
  var menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    root.classList.toggle('menu-open', open);
    body.classList.toggle('no-scroll', open);
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (menuEl) {
      menuEl.setAttribute('aria-hidden', String(!open));
    }
  }

  if (menuButton) {
    menuButton.addEventListener('click', function () {
      setMenu(!menuOpen);
    });
  }

  if (menuEl) {
    $$('.menu-link', menuEl).forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });
  }

  var modal = $('#showreelModal');
  var modalWrapper = $('.showreel-wrapper', modal);
  var modalClose = $('.showreel-close', modal);
  var lastFocused = null;

  function openShowreel(trigger) {
    if (!modal) return;
    lastFocused = trigger || doc.activeElement;
    modal.hidden = false;
    requestAnimationFrame(function () {
      modal.classList.add('is-open');
    });
    body.classList.add('no-scroll');
    if (hasGsap && animOK() && modalWrapper) {
      win.gsap.fromTo(
        modalWrapper,
        { y: 40, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
      );
    }
    if (modalClose) {
      win.setTimeout(function () {
        modalClose.focus();
      }, 60);
    }
  }

  function closeShowreel() {
    if (!modal || modal.hidden) return;
    setPlaying(false, true);
    modal.classList.remove('is-open');
    body.classList.remove('no-scroll');
    win.setTimeout(function () {
      modal.hidden = true;
    }, 420);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  $$('.js-show-showreel').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openShowreel(trigger);
    });
  });

  if (modal) {
    $$('[data-close-showreel]', modal).forEach(function (el) {
      el.addEventListener('click', closeShowreel);
    });
  }

  var player = $('#mockPlayer');
  var playerToggle = $('#playerToggle');
  var playerProgress = $('#playerProgress');
  var playerTime = $('#playerTime');
  var DURATION = 95;
  var elapsed = 0;
  var playing = false;
  var playTimer = null;

  function fmtTime(s) {
    var m = Math.floor(s / 60);
    var ss = Math.floor(s % 60);
    return m + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function renderPlayerUI() {
    if (playerProgress) {
      playerProgress.style.width = ((elapsed / DURATION) * 100).toFixed(2) + '%';
    }
    if (playerTime) {
      playerTime.textContent = fmtTime(elapsed) + ' / ' + fmtTime(DURATION);
    }
  }

  function tickPlayer() {
    elapsed += 0.1;
    if (elapsed >= DURATION) {
      elapsed = 0;
    }
    renderPlayerUI();
  }

  function setPlaying(state, reset) {
    playing = state;
    if (player) {
      player.classList.toggle('is-playing', state);
    }
    if (playerToggle) {
      playerToggle.setAttribute('aria-label', state ? 'Pause showreel' : 'Play showreel');
    }
    if (playTimer) {
      win.clearInterval(playTimer);
      playTimer = null;
    }
    if (state) {
      playTimer = win.setInterval(tickPlayer, 100);
    }
    if (reset) {
      elapsed = 0;
      renderPlayerUI();
    }
  }

  if (playerToggle) {
    playerToggle.addEventListener('click', function () {
      setPlaying(!playing, false);
    });
  }

  var casesSection = $('.js-cases-section');
  var caseLinks = $$('.cases-link');
  var caseScenes = $$('.case-scene');
  var activeCase = -1;

  function activateCase(index) {
    if (index === activeCase) return;
    activeCase = index;
    caseLinks.forEach(function (link, i) {
      link.classList.toggle('is-active', i === index);
    });
    caseScenes.forEach(function (scene, i) {
      scene.classList.toggle('is-active', i === index);
    });
    var scene = caseScenes[index];
    if (scene && casesSection) {
      var accent = getComputedStyle(scene).getPropertyValue('--scene').trim();
      if (accent) {
        casesSection.style.setProperty('--case-accent', accent);
      }
    }
  }

  caseLinks.forEach(function (link) {
    var idx = parseInt(link.getAttribute('data-index'), 10);
    link.addEventListener('mouseenter', function () {
      activateCase(idx);
    });
    link.addEventListener('focus', function () {
      activateCase(idx);
    });
    link.addEventListener('click', function (e) {
      e.preventDefault();
      activateCase(idx);
    });
  });

  if (caseScenes.length) {
    activateCase(0);
  }

  var volumeButton = $('#volumeButton');
  var audioCtx = null;
  var ambGain = null;
  var audioReady = false;

  function ensureAmbience() {
    if (audioReady) return true;
    var Ctx = win.AudioContext || win.webkitAudioContext;
    if (!Ctx) return false;
    try {
      audioCtx = new Ctx();
      var size = audioCtx.sampleRate * 3;
      var buffer = audioCtx.createBuffer(1, size, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      var lastOut = 0;
      for (var i = 0; i < size; i++) {
        var white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 3.2;
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      var filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 240;
      filter.Q.value = 0.7;
      ambGain = audioCtx.createGain();
      ambGain.gain.value = 0;
      src.connect(filter);
      filter.connect(ambGain);
      ambGain.connect(audioCtx.destination);
      var lfo = audioCtx.createOscillator();
      lfo.frequency.value = 0.07;
      var lfoAmp = audioCtx.createGain();
      lfoAmp.gain.value = 90;
      lfo.connect(lfoAmp);
      lfoAmp.connect(filter.frequency);
      src.start(0);
      lfo.start(0);
      audioReady = true;
      return true;
    } catch (err) {
      audioReady = false;
      return false;
    }
  }

  function rampVolume(target) {
    if (!audioCtx || !ambGain) return;
    var now = audioCtx.currentTime;
    ambGain.gain.cancelScheduledValues(now);
    ambGain.gain.setValueAtTime(ambGain.gain.value, now);
    ambGain.gain.linearRampToValueAtTime(target, now + 0.8);
  }

  if (volumeButton) {
    volumeButton.addEventListener('click', function () {
      var pressed = volumeButton.getAttribute('aria-pressed') === 'true';
      volumeButton.setAttribute('aria-pressed', String(!pressed));
      volumeButton.classList.toggle('is-playing', !pressed);
      if (!pressed) {
        if (!ensureAmbience()) return;
        if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
          audioCtx.resume();
        }
        rampVolume(0.055);
      } else {
        rampVolume(0.0001);
      }
      if (hasGsap && animOK()) {
        win.gsap.fromTo(
          volumeButton,
          { scale: 0.88 },
          { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' }
        );
      }
    });
  }

  var cookieEl = $('#siteCookie');

  function dismissCookie(choice) {
    try {
      win.localStorage.setItem('dogstudio-cookie-choice', choice);
    } catch (err) {
      /* storage unavailable */
    }
    if (cookieEl) {
      cookieEl.classList.add('is-hidden');
    }
  }

  if (cookieEl) {
    var savedChoice = null;
    try {
      savedChoice = win.localStorage.getItem('dogstudio-cookie-choice');
    } catch (err) {
      savedChoice = null;
    }
    if (savedChoice) {
      cookieEl.classList.add('is-hidden');
    }
    $$('.cookie-btn', cookieEl).forEach(function (btn) {
      btn.addEventListener('click', function () {
        dismissCookie(btn.getAttribute('data-consent') || 'accept');
      });
    });
  }

  var langChips = $$('.lang-chip');
  langChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      langChips.forEach(function (other) {
        var isActive = other === chip;
        other.classList.toggle('is-active', isActive);
        other.setAttribute('aria-pressed', String(isActive));
      });
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && !modal.hidden) {
      closeShowreel();
    } else if (menuOpen) {
      setMenu(false);
    }
  });

  win.addEventListener('scroll', requestScrollUpdate, { passive: true });

  if (!reducedMotion) {
    doc.addEventListener('mousemove', updatePointer);
  }

  function supportsWebGL() {
    var probe = doc.createElement('canvas');
    try {
      return !!(win.WebGLRenderingContext &&
        (probe.getContext('webgl') || probe.getContext('experimental-webgl')));
    } catch (err) {
      return false;
    }
  }

  function initDogScene() {
    var canvas = $('#dogScene');
    var isCoarse = false;
    if (win.matchMedia) {
      isCoarse = win.matchMedia('(pointer: coarse)').matches;
    }
    var tooSmall = (win.innerWidth || 1024) < 815;
    if (!canvas || reducedMotion || isCoarse || tooSmall ||
        typeof win.THREE === 'undefined' || !supportsWebGL()) {
      root.classList.add('no-webgl');
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (err) {
      root.classList.add('no-webgl');
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(win.devicePixelRatio || 1, 2));

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0e101a, 0.048);

    var camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0.6, 0.9, 8.8);

    scene.add(new THREE.HemisphereLight(0xcbd2f0, 0x11131f, 0.6));

    var keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(5, 8, 4);
    scene.add(keyLight);

    var rimRed = new THREE.PointLight(0xff4940, 1.35, 22);
    rimRed.position.set(-5, 2.5, -3.5);
    scene.add(rimRed);

    var fillBlue = new THREE.PointLight(0x58a5c4, 0.55, 20);
    fillBlue.position.set(3, -2, -4);
    scene.add(fillBlue);

    var furMat = new THREE.MeshStandardMaterial({
      color: 0xe3e7f6,
      roughness: 0.5,
      metalness: 0.08,
      flatShading: true
    });
    var darkMat = new THREE.MeshStandardMaterial({
      color: 0x23283f,
      roughness: 0.62,
      metalness: 0.05,
      flatShading: true
    });
    var redMat = new THREE.MeshBasicMaterial({ color: 0xff4940 });

    function addPart(geometry, material, x, y, z, sx, sy, sz) {
      var mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      if (sx !== undefined) mesh.scale.set(sx, sy || sx, sz || sx);
      dog.add(mesh);
      return mesh;
    }

    var rig = new THREE.Group();
    var dog = new THREE.Group();
    scene.add(rig);
    rig.add(dog);

    addPart(new THREE.SphereGeometry(0.95, 10, 8), furMat, 0, 0, 0, 1.55, 0.95, 0.85);
    addPart(new THREE.SphereGeometry(0.62, 8, 6), furMat, 1.05, 0.18, 0, 1, 0.95, 0.9);
    addPart(new THREE.SphereGeometry(0.58, 8, 6), furMat, -1.18, 0.02, 0, 1, 0.92, 0.88);
    addPart(new THREE.SphereGeometry(0.5, 10, 8), furMat, 1.85, 0.85, 0, 1.08, 1, 0.95);
    addPart(new THREE.BoxGeometry(0.52, 0.34, 0.44), furMat, 2.42, 0.72, 0);
    addPart(new THREE.BoxGeometry(0.16, 0.13, 0.18), darkMat, 2.7, 0.78, 0);

    var earL = addPart(new THREE.ConeGeometry(0.17, 0.44, 4), furMat, 1.68, 1.38, 0.27);
    earL.rotation.z = -0.18;
    var earR = addPart(new THREE.ConeGeometry(0.17, 0.44, 4), furMat, 1.68, 1.38, -0.27);
    earR.rotation.z = -0.18;

    addPart(new THREE.SphereGeometry(0.055, 8, 8), redMat, 2.14, 0.98, 0.31);
    addPart(new THREE.SphereGeometry(0.055, 8, 8), redMat, 2.14, 0.98, -0.31);

    var legFL = addPart(new THREE.CylinderGeometry(0.09, 0.07, 0.95, 5), furMat, 0.95, -1.02, 0.36);
    var legFR = addPart(new THREE.CylinderGeometry(0.09, 0.07, 0.95, 5), furMat, 0.95, -1.02, -0.36);
    var legBL = addPart(new THREE.CylinderGeometry(0.09, 0.07, 0.95, 5), furMat, -1.02, -1.02, 0.38);
    var legBR = addPart(new THREE.CylinderGeometry(0.09, 0.07, 0.95, 5), furMat, -1.02, -1.02, -0.38);
    [legFL, legFR, legBL, legBR].forEach(function (leg) {
      leg.rotation.y = Math.PI / 5;
    });

    var tail = addPart(new THREE.BoxGeometry(0.75, 0.14, 0.14), darkMat, -1.72, 0.56, 0);
    tail.rotation.z = 0.7;
    var tailTip = addPart(new THREE.BoxGeometry(0.36, 0.11, 0.11), darkMat, -2.1, 0.84, 0);
    tailTip.rotation.z = 1.15;

    var collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.05, 6, 16),
      new THREE.MeshStandardMaterial({
        color: 0xff4940,
        roughness: 0.4,
        metalness: 0.25,
        emissive: 0x661210
      })
    );
    collar.position.set(1.46, 0.52, 0);
    collar.rotation.y = Math.PI / 2;
    dog.add(collar);

    var glowCanvas = doc.createElement('canvas');
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    var gctx = glowCanvas.getContext('2d');
    var grad = gctx.createRadialGradient(128, 128, 10, 128, 128, 122);
    grad.addColorStop(0, 'rgba(160, 168, 220, 0.32)');
    grad.addColorStop(1, 'rgba(160, 168, 220, 0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    var glowTex = new THREE.CanvasTexture(glowCanvas);
    var ground = new THREE.Mesh(
      new THREE.CircleGeometry(2.9, 28),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.06;
    rig.add(ground);

    function resizeRenderer() {
      var w = win.innerWidth;
      var h = win.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resizeRenderer();
    win.addEventListener('resize', resizeRenderer);

    var clock = new THREE.Clock();
    var t = 0;

    function loop() {
      win.requestAnimationFrame(loop);
      var dt = Math.min(clock.getDelta(), 0.05);
      t += dt;

      mouseX = lerp(mouseX, mouseTX, 0.055);
      mouseY = lerp(mouseY, mouseTY, 0.055);

      dog.rotation.y = Math.sin(t * 0.35) * 0.3 + mouseX * 0.55;
      dog.rotation.x = mouseY * 0.12;
      dog.position.y = 0.55 + Math.sin(t * 1.15) * 0.06;

      earL.rotation.z = -0.18 + Math.sin(t * 2.1) * 0.07;
      earR.rotation.z = -0.18 - Math.sin(t * 2.4) * 0.07;
      tail.rotation.z = 0.7 + Math.sin(t * 1.8) * 0.14;
      collar.rotation.x = Math.sin(t * 0.9) * 0.12;

      rig.position.y = -scrollP * 2.4;
      var s = Math.max(0.55, 1 - scrollP * 0.32);
      rig.scale.set(s, s, s);
      rig.rotation.y = mouseY * 0.05;

      camera.position.x = lerp(camera.position.x, 0.6 + mouseX * 0.7, 0.04);
      camera.position.y = lerp(camera.position.y, 0.9 - mouseY * 0.45, 0.04);
      camera.lookAt(0.35, 0.25 - scrollP * 0.7, 0);

      renderer.render(scene, camera);
    }

    loop();
  }

  collectRevealTargets();

  if (!animOK()) {
    revealTargets.concat(heroTargets).forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  renderPlayerUI();
  updateScroll();
  initDogScene();

  animateLoader(reducedMotion ? 400 : 1500, function () {
    setupObserver();
    releaseHero();
    requestScrollUpdate();
  });
})();
