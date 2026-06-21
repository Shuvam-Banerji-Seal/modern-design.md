/* =========================================================================
   Bruno Simon — design.md recreation script
   Builds a Three.js miniature night-world with a small white vehicle
   idling on a wooden platform, plus all the UI interactions described in
   websites/bruno-simon/design.md (menu, modals, notifications, tabs,
   whisper form, touch HUD, day/night cycle).
   ========================================================================= */

(function () {
  'use strict';

  /* -----------------------------------------------------------------------
     0. Boot / environment detection
     ----------------------------------------------------------------------- */
  var html = document.documentElement;
  var isTouch = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
  if (isTouch) { html.classList.add('is-mode-touch'); }

  // Detect WebGPU availability (the Options panel exposes a toggle).
  var hasWebGPU = !!(navigator.gpu);

  /* -----------------------------------------------------------------------
     1. Three.js scene — the dark low-poly night world
     ----------------------------------------------------------------------- */
  var scene, camera, renderer, clock;
  var car, carBody, platform, directionalLight, hemiLight;
  var lanterns = [], trees = [], particles;
  var dayNightPhase = 0; // 0..1, advances each frame

  function initScene() {
    var canvas = document.querySelector('.js-canvas');
    if (!canvas || typeof THREE === 'undefined') { return false; }

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x251F2B); // dark plum (page base)
    scene.fog = new THREE.FogExp2(0x1D1721, 0.018); // near-black violet

    camera = new THREE.PerspectiveCamera(
      55, window.innerWidth / window.innerHeight, 0.1, 500
    );
    camera.position.set(8, 6, 12);
    camera.lookAt(0, 0.5, 0);

    renderer = new THREE.WebGLRenderer({
      canvas: canvas, antialias: true, alpha: false
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    clock = new THREE.Clock();

    buildLights();
    buildGround();
    buildPlatform();
    buildCar();
    buildRoad();
    buildTrees();
    buildLanterns();
    buildSkyDome();
    buildParticles();

    return true;
  }

  /* ---- Lights: ambient hemi + a directional sun/moon that cycles ---- */
  function buildLights() {
    hemiLight = new THREE.HemisphereLight(0x6a5a8a, 0x1D1721, 0.6);
    scene.add(hemiLight);

    directionalLight = new THREE.DirectionalLight(0xffe8d0, 1.2);
    directionalLight.position.set(12, 18, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.set(2048, 2048);
    directionalLight.shadow.camera.left = -25;
    directionalLight.shadow.camera.right = 25;
    directionalLight.shadow.camera.top = 25;
    directionalLight.shadow.camera.bottom = -25;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 60;
    directionalLight.shadow.bias = -0.0005;
    scene.add(directionalLight);

    // a soft fill from the opposite side
    var fill = new THREE.DirectionalLight(0x6a4a8a, 0.3);
    fill.position.set(-10, 8, -6);
    scene.add(fill);
  }

  /* ---- Ground: a big dark disc with a subtle grid ---- */
  function buildGround() {
    var groundGeo = new THREE.CircleGeometry(60, 64);
    var groundMat = new THREE.MeshStandardMaterial({
      color: 0x2a2233, roughness: 0.95, metalness: 0.0
    });
    var ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.01;
    ground.receiveShadow = true;
    scene.add(ground);

    // a faint grid to read as "world floor"
    var grid = new THREE.GridHelper(80, 40, 0x4a3a5a, 0x3a2a40);
    grid.material.transparent = true;
    grid.material.opacity = 0.25;
    grid.position.y = 0.001;
    scene.add(grid);
  }

  /* ---- The wooden platform the car idles on ---- */
  function buildPlatform() {
    platform = new THREE.Group();

    // top plank surface
    var topGeo = new THREE.BoxGeometry(6, 0.3, 4);
    var topMat = new THREE.MeshStandardMaterial({
      color: 0x3d2b1a, roughness: 0.9, metalness: 0.0
    });
    var top = new THREE.Mesh(topGeo, topMat);
    top.position.y = 0.15;
    top.castShadow = true;
    top.receiveShadow = true;
    platform.add(top);

    // plank seams (dark lines)
    for (var i = -2; i <= 2; i++) {
      var seamGeo = new THREE.BoxGeometry(0.04, 0.02, 4);
      var seamMat = new THREE.MeshBasicMaterial({ color: 0x1a1208 });
      var seam = new THREE.Mesh(seamGeo, seamMat);
      seam.position.set(i * 1.2, 0.31, 0);
      platform.add(seam);
    }

    // four corner posts
    var postGeo = new THREE.BoxGeometry(0.3, 0.4, 0.3);
    var postMat = new THREE.MeshStandardMaterial({
      color: 0x2a1d10, roughness: 0.95
    });
    var corners = [[-2.7, -1.7], [2.7, -1.7], [-2.7, 1.7], [2.7, 1.7]];
    corners.forEach(function (c) {
      var post = new THREE.Mesh(postGeo, postMat);
      post.position.set(c[0], -0.05, c[1]);
      post.castShadow = true;
      platform.add(post);
    });

    scene.add(platform);
  }

  /* ---- The small white vehicle (built from primitives) ---- */
  function buildCar() {
    car = new THREE.Group();

    // lower body
    var bodyGeo = new THREE.BoxGeometry(1.6, 0.5, 0.9);
    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.35, metalness: 0.3
    });
    carBody = new THREE.Mesh(bodyGeo, bodyMat);
    carBody.position.y = 0.55;
    carBody.castShadow = true;
    car.add(carBody);

    // cabin (smaller box on top)
    var cabinGeo = new THREE.BoxGeometry(1.0, 0.4, 0.8);
    var cabinMat = new THREE.MeshStandardMaterial({
      color: 0xf0f0f5, roughness: 0.2, metalness: 0.4
    });
    var cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(-0.1, 0.95, 0);
    cabin.castShadow = true;
    car.add(cabin);

    // windshield strip (dark)
    var glassGeo = new THREE.BoxGeometry(1.02, 0.3, 0.82);
    var glassMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a25, roughness: 0.1, metalness: 0.8
    });
    var glass = new THREE.Mesh(glassGeo, glassMat);
    glass.position.set(-0.1, 0.95, 0);
    glass.scale.set(1, 0.3, 1);
    car.add(glass);

    // headlights (warm rose-tinted, per the accent palette)
    var lightGeo = new THREE.SphereGeometry(0.08, 12, 8);
    var lightMat = new THREE.MeshBasicMaterial({ color: 0xFFCECA });
    var headL = new THREE.Mesh(lightGeo, lightMat);
    headL.position.set(0.82, 0.55, 0.3);
    car.add(headL);
    var headR = new THREE.Mesh(lightGeo, lightMat);
    headR.position.set(0.82, 0.55, -0.3);
    car.add(headR);

    // tail lights (red → magenta accent)
    var tailMat = new THREE.MeshBasicMaterial({ color: 0xC21515 });
    var tailGeo = new THREE.BoxGeometry(0.04, 0.1, 0.2);
    var tailL = new THREE.Mesh(tailGeo, tailMat);
    tailL.position.set(-0.82, 0.55, 0.3);
    car.add(tailL);
    var tailR = new THREE.Mesh(tailGeo, tailMat);
    tailR.position.set(-0.82, 0.55, -0.3);
    car.add(tailR);

    // four wheels
    var wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.18, 16);
    var wheelMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a, roughness: 0.8, metalness: 0.1
    });
    var hubMat = new THREE.MeshStandardMaterial({
      color: 0x999999, roughness: 0.3, metalness: 0.8
    });
    var hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.2, 12);
    var wheelPos = [
      [0.55, 0.22, 0.45], [0.55, 0.22, -0.45],
      [-0.55, 0.22, 0.45], [-0.55, 0.22, -0.45]
    ];
    wheelPos.forEach(function (p) {
      var wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(p[0], p[1], p[2]);
      wheel.castShadow = true;
      car.add(wheel);
      var hub = new THREE.Mesh(hubGeo, hubMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(p[0], p[1], p[2]);
      car.add(hub);
    });

    // idle the car on top of the platform
    car.position.set(0, 0.3, 0);
    scene.add(car);
  }

  /* ---- A winding road that recedes into the violet fog ---- */
  function buildRoad() {
    var roadMat = new THREE.MeshStandardMaterial({
      color: 0x1a1520, roughness: 0.9, metalness: 0.0
    });

    // build a curved road from several segments
    var segments = 24;
    var roadGroup = new THREE.Group();
    for (var i = 0; i < segments; i++) {
      var t = i / segments;
      var segGeo = new THREE.BoxGeometry(2.2, 0.02, 2.0);
      var seg = new THREE.Mesh(segGeo, roadMat);
      // curve: a gentle S receding into -z
      var angle = Math.sin(t * Math.PI * 1.5) * 0.5;
      var dist = 6 + t * 40;
      seg.position.set(
        Math.sin(t * Math.PI) * 6 + angle * dist * 0.1,
        0.01,
        -dist
      );
      seg.rotation.y = angle * 0.4;
      seg.receiveShadow = true;
      roadGroup.add(seg);
    }
    scene.add(roadGroup);
  }

  /* ---- Low-poly trees (cone foliage + cylinder trunk) ---- */
  function buildTrees() {
    var trunkGeo = new THREE.CylinderGeometry(0.12, 0.18, 1.2, 6);
    var trunkMat = new THREE.MeshStandardMaterial({
      color: 0x2a1a0e, roughness: 0.95
    });

    var positions = [
      [-8, 0, -4], [-10, 0, -10], [-6, 0, -16],
      [9, 0, -6], [12, 0, -14], [7, 0, -22],
      [-12, 0, -22], [14, 0, -28], [-4, 0, -28],
      [16, 0, -8], [-16, 0, -8]
    ];

    positions.forEach(function (p, idx) {
      var tree = new THREE.Group();
      var trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.6;
      trunk.castShadow = true;
      tree.add(trunk);

      // 2-3 stacked cones for low-poly foliage, alternating tints
      var layers = 2 + (idx % 2);
      for (var l = 0; l < layers; l++) {
        var coneGeo = new THREE.ConeGeometry(0.9 - l * 0.25, 1.2, 7);
        // vary foliage between dark plum and a slightly lighter violet
        var tint = (idx % 3 === 0) ? 0x3a2a4a : (idx % 3 === 1) ? 0x2a3540 : 0x4a3a2a;
        var coneMat = new THREE.MeshStandardMaterial({
          color: tint, roughness: 0.85, flatShading: true
        });
        var cone = new THREE.Mesh(coneGeo, coneMat);
        cone.position.y = 1.4 + l * 0.7;
        cone.castShadow = true;
        tree.add(cone);
      }

      tree.position.set(p[0], p[1], p[2]);
      tree.rotation.y = (idx * 0.7);
      tree.userData.swayPhase = idx * 0.5;
      scene.add(tree);
      trees.push(tree);
    });
  }

  /* ---- Lanterns: a glowing sphere atop a pole, scattered along the road ---- */
  function buildLanterns() {
    var poleGeo = new THREE.CylinderGeometry(0.05, 0.07, 1.8, 6);
    var poleMat = new THREE.MeshStandardMaterial({
      color: 0x2a2030, roughness: 0.8, metalness: 0.4
    });
    var bulbGeo = new THREE.SphereGeometry(0.18, 16, 12);
    var bulbMat = new THREE.MeshBasicMaterial({ color: 0xFFCECA });

    var positions = [
      [-3, 0, -8], [3, 0, -14], [-3, 0, -20], [3, 0, -26],
      [-3, 0, -32], [3, 0, -38]
    ];

    positions.forEach(function (p, idx) {
      var lantern = new THREE.Group();
      var pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 0.9;
      pole.castShadow = true;
      lantern.add(pole);

      var bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.y = 1.9;
      lantern.add(bulb);

      // a point light for the warm glow (cheap — limited range)
      var pLight = new THREE.PointLight(0xFFCECA, 0.8, 6, 2);
      pLight.position.y = 1.9;
      lantern.add(pLight);

      lantern.position.set(p[0], p[1], p[2]);
      lantern.userData.bulb = bulb;
      lantern.userData.light = pLight;
      lantern.userData.phase = idx * 0.8;
      scene.add(lantern);
      lanterns.push(lantern);
    });
  }

  /* ---- Sky dome: a violet radial gradient sphere around the scene ---- */
  function buildSkyDome() {
    var skyGeo = new THREE.SphereGeometry(200, 32, 16);
    var skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        topColor:    { value: new THREE.Color(0x1D1721) },
        bottomColor: { value: new THREE.Color(0x251F2B) },
        offset:      { value: 33 },
        exponent:    { value: 0.6 }
      },
      vertexShader: [
        'varying vec3 vWorldPosition;',
        'void main() {',
        '  vec4 worldPosition = modelMatrix * vec4(position, 1.0);',
        '  vWorldPosition = worldPosition.xyz;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 topColor;',
        'uniform vec3 bottomColor;',
        'uniform float offset;',
        'uniform float exponent;',
        'varying vec3 vWorldPosition;',
        'void main() {',
        '  float h = normalize(vWorldPosition + offset).y;',
        '  float t = max(pow(max(h, 0.0), exponent), 0.0);',
        '  gl_FragColor = vec4(mix(bottomColor, topColor, t), 1.0);',
        '}'
      ].join('\n')
    });
    var sky = new THREE.Mesh(skyGeo, skyMat);
    scene.add(sky);
  }

  /* ---- Floating particles (atmospheric dust / fireflies) ---- */
  function buildParticles() {
    var count = 220;
    var geo = new THREE.BufferGeometry();
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = Math.random() * 20 + 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var mat = new THREE.PointsMaterial({
      color: 0xFFCECA, size: 0.12, transparent: true,
      opacity: 0.6, sizeAttenuation: true, depthWrite: false
    });
    particles = new THREE.Points(geo, mat);
    scene.add(particles);
  }

  /* -----------------------------------------------------------------------
     2. Animation loop — render, idle bob, day/night cycle, sway
     ----------------------------------------------------------------------- */
  function animate() {
    requestAnimationFrame(animate);
    if (!renderer || !clock) { return; }

    var t = clock.getElapsedTime();
    var dt = clock.getDelta();

    // car idle bob (subtle, 2px scale per design.md CSS keyframe intent)
    if (car) {
      car.position.y = 0.3 + Math.sin(t * 1.6) * 0.03;
      car.rotation.y = Math.sin(t * 0.3) * 0.05;
    }

    // tree sway
    for (var i = 0; i < trees.length; i++) {
      var tr = trees[i];
      tr.rotation.z = Math.sin(t * 0.6 + tr.userData.swayPhase) * 0.02;
    }

    // lantern pulse
    for (var j = 0; j < lanterns.length; j++) {
      var ln = lanterns[j];
      var pulse = 0.7 + Math.sin(t * 2.0 + ln.userData.phase) * 0.3;
      if (ln.userData.light) { ln.userData.light.intensity = pulse; }
      if (ln.userData.bulb) {
        ln.userData.bulb.material.color.setRGB(
          1.0, 0.8 + pulse * 0.1, 0.79
        );
      }
    }

    // particle drift
    if (particles) {
      particles.rotation.y = t * 0.01;
      var pos = particles.geometry.attributes.position;
      for (var k = 0; k < pos.count; k++) {
        var y = pos.getY(k) + Math.sin(t + k) * 0.005;
        pos.setY(k, y);
      }
      pos.needsUpdate = true;
    }

    // day / night cycle — slow shift of the directional light color
    dayNightPhase = (dayNightPhase + dt * 0.02) % 1.0;
    var cycle = Math.sin(dayNightPhase * Math.PI * 2);
    if (directionalLight) {
      // night → magenta dawn → day → dusk
      var r = 1.0;
      var g = 0.85 + cycle * 0.15;
      var b = 0.8 + cycle * 0.2;
      directionalLight.color.setRGB(r, g, b);
      directionalLight.intensity = 0.8 + (cycle + 1) * 0.4;
      directionalLight.position.x = Math.cos(dayNightPhase * Math.PI * 2) * 14;
      directionalLight.position.z = Math.sin(dayNightPhase * Math.PI * 2) * 14;
    }
    if (hemiLight) {
      hemiLight.intensity = 0.5 + (cycle + 1) * 0.15;
    }

    // gentle camera orbit when in intro state
    if (html.classList.contains('input-filter-intro')) {
      var orbitR = 13;
      camera.position.x = Math.sin(t * 0.08) * orbitR;
      camera.position.z = Math.cos(t * 0.08) * orbitR;
      camera.position.y = 5 + Math.sin(t * 0.12) * 0.5;
      camera.lookAt(0, 0.8, 0);
    }

    renderer.render(scene, camera);
  }

  /* -----------------------------------------------------------------------
     3. Resize handling
     ----------------------------------------------------------------------- */
  function onResize() {
    if (!renderer || !camera) { return; }
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
  window.addEventListener('resize', onResize);

  /* -----------------------------------------------------------------------
     4. Boot sequence — fade out loader, mark html.is-started
     ----------------------------------------------------------------------- */
  function boot() {
    var ok = false;
    try {
      ok = initScene();
    } catch (err) {
      // WebGL context creation can THROW (headless / no-GPU). Treat as unavailable.
      ok = false;
    }
    var loader = document.querySelector('.js-loader');

    if (!ok) {
      // WebGL unavailable — still reveal the UI so the page isn't blank
      if (loader) { loader.classList.add('is-hidden'); }
      html.classList.add('is-started');
      html.classList.remove('input-filter-intro');
      html.classList.add('input-filter-wandering');
      pushNotification('Renderer', 'WebGL is unavailable — showing UI only.', 'danger');
      // Visible fallback panel so GL-less browsers get real content
      var fallback = document.createElement('section');
      fallback.className = 'webgl-fallback';
      fallback.innerHTML =
        '<h1>Bruno Simon — Portfolio Game</h1>' +
        '<p>This recreation renders an explorable 3D world via WebGL. ' +
        'Your browser or environment could not create a WebGL context, ' +
        'so the interactive scene is hidden.</p>' +
        '<p>Use the menu (top right) to browse sections, achievements, ' +
        'and settings — everything except the 3D view works.</p>';
      document.querySelector('.game').appendChild(fallback);
      return;
    }

    animate();

    // brief loader, then reveal
    setTimeout(function () {
      if (loader) { loader.classList.add('is-hidden'); }
      html.classList.add('is-started');
      pushNotification('Welcome!', 'Drive around to explore the world.', 'success');
    }, 1800);

    // after a moment, switch from intro orbit to wandering
    setTimeout(function () {
      if (html.classList.contains('input-filter-intro')) {
        html.classList.remove('input-filter-intro');
        html.classList.add('input-filter-wandering');
        // settle camera to a default wandering position
        if (camera) {
          gsap.to(camera.position, {
            x: 8, y: 5, z: 10, duration: 1.2,
            ease: 'power2.inOut',
            onUpdate: function () { camera.lookAt(0, 0.8, 0); }
          });
        }
      }
    }, 4500);
  }

  /* -----------------------------------------------------------------------
     5. Menu open/close + navigation switching
     ----------------------------------------------------------------------- */
  var menuTrigger = document.querySelector('.js-menu-trigger');
  var menuEl = document.querySelector('.js-menu');
  var navItems = document.querySelectorAll('.nav-item');
  var previews = document.querySelectorAll('.preview');
  var contents = document.querySelectorAll('.content');

  function setMenuOpen(open) {
    if (open) {
      html.classList.remove('input-filter-wandering', 'input-filter-modal', 'input-filter-cinematic');
      html.classList.add('input-filter-menu');
      if (menuEl) { menuEl.setAttribute('aria-hidden', 'false'); }
      // gsap fade-in of the menu panel
      if (window.gsap && menuEl) {
        gsap.fromTo(menuEl.querySelector('.inner'),
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }
        );
      }
    } else {
      html.classList.remove('input-filter-menu');
      html.classList.add('input-filter-wandering');
      if (menuEl) { menuEl.setAttribute('aria-hidden', 'true'); }
    }
  }

  if (menuTrigger) {
    menuTrigger.addEventListener('click', function () {
      var isOpen = html.classList.contains('input-filter-menu');
      setMenuOpen(!isOpen);
    });
  }

  navItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var name = item.getAttribute('data-name');
      switchSection(name);
    });
  });

  function switchSection(name) {
    navItems.forEach(function (n) {
      n.classList.toggle('is-active', n.getAttribute('data-name') === name);
    });
    previews.forEach(function (p) {
      p.classList.toggle('is-visible', p.getAttribute('data-name') === name);
    });
    contents.forEach(function (c) {
      c.classList.toggle('is-visible', c.getAttribute('data-name') === name);
    });
  }

  /* -----------------------------------------------------------------------
     6. Map trigger + modals
     ----------------------------------------------------------------------- */
  var mapTrigger = document.querySelector('.js-map-trigger');
  var modalsRoot = document.querySelector('.js-modals');
  var modalEls = document.querySelectorAll('.modal');
  var closeBtns = document.querySelectorAll('.js-close');

  function openModal(name) {
    html.classList.remove('input-filter-menu', 'input-filter-wandering');
    html.classList.add('input-filter-modal');
    if (modalsRoot) { modalsRoot.classList.add('is-displayed'); }
    modalEls.forEach(function (m) {
      var match = (m.getAttribute('data-name') === name);
      m.classList.toggle('is-visible', match);
      m.setAttribute('aria-hidden', match ? 'false' : 'true');
    });

    // animate the modal in with GSAP
    if (window.gsap) {
      var target = document.querySelector('.modal.is-visible .container, .modal.is-visible .map-container');
      if (target) {
        gsap.fromTo(target,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
        );
      }
    }
  }

  function closeModal() {
    modalEls.forEach(function (m) {
      m.classList.remove('is-visible');
      m.setAttribute('aria-hidden', 'true');
    });
    if (modalsRoot) { modalsRoot.classList.remove('is-displayed'); }
    html.classList.remove('input-filter-modal');
    html.classList.add('input-filter-wandering');
  }

  if (mapTrigger) {
    mapTrigger.addEventListener('click', function () {
      openModal('map');
      // trigger a player bounce
      var player = document.querySelector('.js-player');
      if (player) {
        player.classList.remove('is-bouncing');
        // reflow to restart the keyframe animation
        void player.offsetWidth;
        player.classList.add('is-bouncing');
      }
    });
  }

  closeBtns.forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  // close on backdrop click
  if (modalsRoot) {
    modalsRoot.addEventListener('click', function (e) {
      if (e.target === modalsRoot) { closeModal(); }
    });
  }

  // discord + circuit-end openers (wired to buttons that don't exist as
  // dedicated triggers in this recreation — expose a helper)
  window.brunoOpenModal = openModal;

  /* -----------------------------------------------------------------------
     7. Notifications stack
     ----------------------------------------------------------------------- */
  var notifRoot = document.querySelector('.js-notifications');

  function pushNotification(title, body, kind) {
    if (!notifRoot) { return; }
    var el = document.createElement('div');
    el.className = 'notification' + (kind === 'success' ? ' is-success' : (kind === 'danger' ? ' is-danger' : ''));
    el.innerHTML =
      '<div class="notif-title"></div>' +
      '<div class="notif-body"></div>';
    el.querySelector('.notif-title').textContent = title;
    el.querySelector('.notif-body').textContent = body;

    if (kind === 'success') {
      el.querySelector('.notif-title').style.color = '#D5FF95';
    } else if (kind === 'danger') {
      el.querySelector('.notif-title').style.color = '#FF6A7C';
    }

    notifRoot.appendChild(el);

    // enter (next frame so the transition runs)
    requestAnimationFrame(function () {
      el.classList.add('is-visible');
    });

    // leave after 4.2s
    setTimeout(function () {
      el.classList.add('is-leaving');
      setTimeout(function () {
        if (el.parentNode) { el.parentNode.removeChild(el); }
      }, 500);
    }, 4200);
  }

  window.brunoNotify = pushNotification;

  /* -----------------------------------------------------------------------
     8. Tabs (controls panel)
     ----------------------------------------------------------------------- */
  var tabBtns = document.querySelectorAll('.tab');
  var tabItems = document.querySelectorAll('.tabs-content-item');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-tabs-name');
      tabBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      tabItems.forEach(function (it) {
        it.classList.toggle('is-active', it.getAttribute('data-tabs-name') === name);
      });
    });
  });

  /* -----------------------------------------------------------------------
     9. Options toggles (audio / quality / renderer)
     ----------------------------------------------------------------------- */
  var audioToggle = document.querySelector('.js-audio-toggle');
  var qualityToggle = document.querySelector('.js-quality-toggle');
  var rendererToggle = document.querySelector('.js-renderer-toggle');

  function bindToggle(el, onLabel, offLabel, onChange) {
    if (!el) { return; }
    el.addEventListener('click', function () {
      var pressed = el.getAttribute('aria-pressed') === 'true';
      el.setAttribute('aria-pressed', String(!pressed));
      if (onChange) { onChange(!pressed); }
    });
  }

  bindToggle(audioToggle, 'On', 'Off', function (isOn) {
    if (typeof Howler !== 'undefined') {
      try { Howler.mute(!isOn); } catch (e) {}
    }
    pushNotification('Audio', isOn ? 'Sound on.' : 'Sound muted.', isOn ? 'success' : 'danger');
  });

  bindToggle(qualityToggle, 'High', 'Low', function (isHigh) {
    if (renderer) { renderer.setPixelRatio(isHigh ? Math.min(window.devicePixelRatio, 2) : 1); }
    pushNotification('Quality', isHigh ? 'High quality.' : 'Low quality.', 'success');
  });

  if (rendererToggle) {
    // initialise the renderer toggle based on WebGPU availability
    if (hasWebGPU) { rendererToggle.setAttribute('aria-pressed', 'true'); }
    rendererToggle.addEventListener('click', function () {
      var pressed = rendererToggle.getAttribute('aria-pressed') === 'true';
      rendererToggle.setAttribute('aria-pressed', String(!pressed));
      pushNotification('Renderer',
        !pressed ? 'WebGPU selected (not active in this recreation).' : 'WebGL selected.',
        'success');
    });
  }

  /* -----------------------------------------------------------------------
     10. Whisper form + name-tag form
     ----------------------------------------------------------------------- */
  var whisperForm = document.querySelector('.input-group.is-message');
  if (whisperForm) {
    var whisperInput = whisperForm.querySelector('.js-whisper-input');
    whisperInput.addEventListener('input', function () {
      var val = whisperInput.value.trim();
      whisperForm.classList.toggle('is-valid', val.length > 0);
    });
    whisperForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = whisperInput.value.trim();
      if (val.length === 0) {
        pushNotification('Whisper', 'Type a message first.', 'danger');
        return;
      }
      pushNotification('Whisper sent', '"' + val + '" is now floating in the world.', 'success');
      whisperInput.value = '';
      whisperForm.classList.remove('is-valid');
    });
  }

  var nameTagForm = document.querySelector('.input-group.is-name-tag');
  if (nameTagForm) {
    var nameInput = nameTagForm.querySelector('.js-name-tag');
    nameTagForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = nameInput.value.trim().toUpperCase();
      if (val.length < 1) {
        pushNotification('Name tag', 'Enter at least one letter.', 'danger');
        return;
      }
      pushNotification('Saved', 'Your time was recorded as "' + val + '".', 'success');
      closeModal();
    });
  }

  /* -----------------------------------------------------------------------
     11. Achievements reset + reward clicks
     ----------------------------------------------------------------------- */
  var resetBtn = document.querySelector('.js-reset-achievements');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      pushNotification('Achievements', 'Progress has been reset.', 'danger');
    });
  }

  var rewardBtns = document.querySelectorAll('.reward');
  rewardBtns.forEach(function (r) {
    r.addEventListener('click', function () {
      if (r.classList.contains('is-locked')) {
        var tip = r.querySelector('.tooltip');
        if (tip) { tip.style.opacity = '1'; setTimeout(function () { tip.style.opacity = ''; }, 1500); }
        return;
      }
      var name = r.getAttribute('data-reward');
      pushNotification('Paint applied', 'Vehicle paint: ' + name + '.', 'success');
      // actually recolour the 3D car body
      if (carBody) {
        var colors = { red: 0xC21515, orange: 0xFFC67B, white: 0xffffff };
        if (colors[name] !== undefined) {
          gsap.to(carBody.material.color, {
            r: ((colors[name] >> 16) & 0xff) / 255,
            g: ((colors[name] >> 8) & 0xff) / 255,
            b: (colors[name] & 0xff) / 255,
            duration: 0.4
          });
        }
      }
    });
  });

  /* -----------------------------------------------------------------------
     12. Circuit actions
     ----------------------------------------------------------------------- */
  var restartBtns = document.querySelectorAll('.js-circuit-restart');
  restartBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      pushNotification('Circuit', 'Lap restarted. Good luck!', 'success');
    });
  });
  var endBtns = document.querySelectorAll('.js-circuit-end');
  endBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      openModal('circuit-end');
    });
  });
  var controlsBtn = document.querySelector('.js-circuit-controls');
  if (controlsBtn) {
    controlsBtn.addEventListener('click', function () {
      setMenuOpen(true);
      switchSection('controls');
    });
  }

  /* -----------------------------------------------------------------------
     13. Touch HUD (mobile) — show after first interaction on touch devices
     ----------------------------------------------------------------------- */
  var touchButtons = document.querySelector('.touch-buttons');
  if (isTouch && touchButtons) {
    setTimeout(function () {
      touchButtons.classList.add('is-active');
    }, 3000);

    var left = document.querySelector('.js-touch-left');
    var right = document.querySelector('.js-touch-right');
    var fwd = document.querySelector('.js-touch-forward');
    var back = document.querySelector('.js-touch-back');
    var interact = document.querySelector('.js-touch-interact');
    var menuTouch = document.querySelector('.js-touch-menu');

    if (menuTouch) { menuTouch.addEventListener('click', function () {
      setMenuOpen(!html.classList.contains('input-filter-menu'));
    }); }
    if (interact) { interact.addEventListener('click', function () {
      pushNotification('Interact', 'Nothing to interact with here.', 'danger');
    }); }

    // nudge the car with the touch buttons (purely cosmetic)
    function nudge(dx, dz) {
      if (!car) { return; }
      gsap.to(car.position, { x: car.position.x + dx, z: car.position.z + dz, duration: 0.3 });
    }
    if (left) { left.addEventListener('click', function () { nudge(-0.5, 0); }); }
    if (right) { right.addEventListener('click', function () { nudge(0.5, 0); }); }
    if (fwd) { fwd.addEventListener('click', function () { nudge(0, -0.5); }); }
    if (back) { back.addEventListener('click', function () { nudge(0, 0.5); }); }
  }

  /* -----------------------------------------------------------------------
     14. Keyboard shortcuts (per design.md Controls table)
     ----------------------------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    // ignore when typing in an input
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') { return; }

    switch (e.key.toLowerCase()) {
      case 'm':
        openModal('map');
        break;
      case 'escape':
        if (html.classList.contains('input-filter-modal')) { closeModal(); }
        else if (html.classList.contains('input-filter-menu')) { setMenuOpen(false); }
        break;
      case 'l':
        if (audioToggle) { audioToggle.click(); }
        break;
      case 'r':
        pushNotification('Respawn', 'Vehicle respawned at the platform.', 'success');
        if (car) { gsap.to(car.position, { x: 0, y: 0.3, z: 0, duration: 0.4 }); }
        break;
      case 'enter':
        if (!html.classList.contains('input-filter-menu') &&
            !html.classList.contains('input-filter-modal')) {
          setMenuOpen(true);
        }
        break;
    }
  });

  /* -----------------------------------------------------------------------
     15. Progress timer (achievements panel) — counts up like a stopwatch
     ----------------------------------------------------------------------- */
  var progressEl = document.querySelector('.js-progress-time');
  if (progressEl) {
    var startTs = Date.now();
    setInterval(function () {
      var elapsed = Math.floor((Date.now() - startTs) / 1000);
      var h = Math.floor(elapsed / 3600);
      var m = Math.floor((elapsed % 3600) / 60);
      var s = elapsed % 60;
      progressEl.textContent =
        h + 'h ' + String(m).padStart(2, '0') + 'min ' + String(s).padStart(2, '0') + 's';
    }, 1000);
  }

  /* -----------------------------------------------------------------------
     16. Go
     ----------------------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
