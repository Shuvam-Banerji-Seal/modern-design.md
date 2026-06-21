(function () {
  'use strict';

  var docEl = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HAS_GSAP = typeof window.gsap !== 'undefined';
  var HAS_THREE = typeof window.THREE !== 'undefined';
  var HAS_WEBGL = (function () {
    try {
      var testCanvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')));
    } catch (err) {
      return false;
    }
  })();

  var vhPx = window.innerHeight / 100;
  function setVH() {
    vhPx = window.innerHeight / 100;
    docEl.style.setProperty('--vh', vhPx + 'px');
  }
  setVH();
  window.addEventListener('resize', setVH);

  var pageLoaded = new Promise(function (resolve) {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  var preloaderEnterPromise = new Promise(function (resolve) {
    setTimeout(resolve, REDUCED ? 300 : 1200);
  });
  Promise.all([pageLoaded, preloaderEnterPromise]).then(function () {
    requestAnimationFrame(function () {
      docEl.classList.remove('is-first-loading');
      updateScrollState();
    });
  });

  var lenis = null;
  if (typeof window.Lenis === 'function' && !REDUCED) {
    try {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, touchMultiplier: 1, wheelMultiplier: 1 });
      var rafLoop = function (time) {
        lenis.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    } catch (err) {
      lenis = null;
    }
  }

  var scrollY = window.scrollY || 0;
  var scrollDir = 0;
  var thumb = $('.c-scrollbar_thumb');
  var trackedEls = $$('[data-scroll-css-progress]');
  var heroSection = $('.c-home-hero');
  var ticking = false;

  function updateScrollState() {
    var y = window.scrollY || window.pageYOffset || 0;
    var max = Math.max(1, docEl.scrollHeight - window.innerHeight);
    var delta = y - scrollY;
    if (Math.abs(delta) > 1) scrollDir = delta > 0 ? 1 : -1;
    docEl.classList.toggle('is-scrolling-down', scrollDir === 1);
    docEl.classList.toggle('is-scrolling-up', scrollDir === -1);
    if (thumb) thumb.style.transform = 'scaleY(' + clamp(y / max, 0, 1).toFixed(4) + ')';
    var winH = window.innerHeight;
    for (var i = 0; i < trackedEls.length; i++) {
      var el = trackedEls[i];
      var rect = el.getBoundingClientRect();
      var p = clamp((winH - rect.top) / (winH + rect.height), 0, 1);
      el.dataset.progress = p.toFixed(4);
      el.style.setProperty('--progress', p.toFixed(4));
      if (el.classList.contains('c-home-hero')) {
        var mapped = clamp((p - 0.5) / 0.5, 0, 1);
        el.style.setProperty('--mapped-progress', mapped.toFixed(4));
      }
    }
    scrollY = y;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        updateScrollState();
        ticking = false;
      });
    }
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);

  var heroVisible = true;
  if (heroSection && 'IntersectionObserver' in window) {
    var heroIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        heroVisible = entry.isIntersecting;
        docEl.classList.toggle('is-over-home-hero', entry.isIntersecting);
      });
    }, { rootMargin: '-5% 0px -5% 0px', threshold: 0 });
    heroIO.observe(heroSection);
  } else {
    docEl.classList.add('is-over-home-hero');
  }

  var heroFX = null;
  if (heroSection) {
    var canvas = $('#hero-canvas');
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext('2d');
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var t0 = performance.now();
      var blobs = [
        { color: '218,56,46', r: 0.55, sx: 0.00021, sy: 0.00017, ax: 0.32, ay: 0.26 },
        { color: '49,45,251', r: 0.62, sx: 0.00016, sy: 0.00024, ax: 0.36, ay: 0.3 },
        { color: '20,20,28', r: 0.75, sx: 0.00012, sy: 0.00014, ax: 0.28, ay: 0.34 }
      ];
      heroFX = {
        resize: function () {
          dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.max(2, Math.floor(canvas.clientWidth * dpr));
          canvas.height = Math.max(2, Math.floor(canvas.clientHeight * dpr));
        },
        draw: function (now) {
          if (!heroVisible || REDUCED) return;
          var w = canvas.width;
          var h = canvas.height;
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = '#050507';
          ctx.fillRect(0, 0, w, h);
          ctx.globalCompositeOperation = 'lighter';
          for (var i = 0; i < blobs.length; i++) {
            var b = blobs[i];
            var cx = w * (0.5 + b.ax * Math.sin(now * b.sx + i * 2.1));
            var cy = h * (0.5 + b.ay * Math.cos(now * b.sy + i * 1.7));
            var rad = Math.max(w, h) * b.r * (0.85 + 0.15 * Math.sin(now * 0.0003 + i));
            var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
            grad.addColorStop(0, 'rgba(' + b.color + ',0.85)');
            grad.addColorStop(0.55, 'rgba(' + b.color + ',0.25)');
            grad.addColorStop(1, 'rgba(' + b.color + ',0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
          }
          ctx.globalCompositeOperation = 'source-over';
          var vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
          vig.addColorStop(0, 'rgba(0,0,0,0)');
          vig.addColorStop(1, 'rgba(0,0,0,0.55)');
          ctx.fillStyle = vig;
          ctx.fillRect(0, 0, w, h);
        }
      };
      heroFX.resize();
      window.addEventListener('resize', function () { heroFX.resize(); });
    }
  }

  function attachShuffle(el) {
    if (!el || el.dataset.shuffleBound) return;
    el.dataset.shuffleBound = '1';
    var original = el.textContent;
    var timer = null;
    var steps = 0;
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function run(total) {
      if (REDUCED || original.trim().length < 2) return;
      stop();
      steps = 0;
      timer = setInterval(function () {
        steps += 1;
        var chars = original.split('');
        for (var i = 0; i < chars.length; i++) {
          var j = Math.floor(Math.random() * chars.length);
          var tmp = chars[i];
          chars[i] = chars[j];
          chars[j] = tmp;
        }
        el.textContent = chars.join('');
        if (steps >= total) {
          stop();
          el.textContent = original;
        }
      }, 60);
    }
    el.addEventListener('mouseenter', function () { run(4); });
    el.addEventListener('mouseleave', function () {
      stop();
      el.textContent = original;
      run(2);
    });
    el.addEventListener('focus', function () { run(4); });
    el.addEventListener('blur', function () {
      stop();
      el.textContent = original;
    });
  }
  $$('[data-hover-shuffle]').forEach(attachShuffle);

  $$('.c-featured-links_item').forEach(function (item) {
    var visual = item.querySelector('.c-featured-links_visual');
    if (!visual) return;
    item.addEventListener('mouseenter', function () {
      item.classList.add('is-hovered');
    });
    item.addEventListener('mouseleave', function () {
      item.classList.remove('is-hovered');
      visual.style.setProperty('--shift', '0px');
    });
    item.addEventListener('mousemove', function (event) {
      if (REDUCED) return;
      var rect = item.getBoundingClientRect();
      var nx = (event.clientX - rect.left) / rect.width - 0.5;
      visual.style.setProperty('--shift', (nx * 60).toFixed(1) + 'px');
    });
  });

  var ring = null;
  var ringWrap = $('[data-module-ring]');
  if (ringWrap && HAS_THREE && HAS_WEBGL) {
    try {
      var ringCanvas = ringWrap.querySelector('canvas');
      var ringRenderer = new THREE.WebGLRenderer({ canvas: ringCanvas, antialias: true, alpha: true });
      ringRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var ringScene = new THREE.Scene();
      var ringCamera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
      ringScene.add(new THREE.HemisphereLight(0xffffff, 0x202030, 0.9));
      var keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
      keyLight.position.set(2, 3, 4);
      ringScene.add(keyLight);
      var rimLight = new THREE.PointLight(0xDA382E, 1.3, 12);
      rimLight.position.set(-3, 1, -2);
      ringScene.add(rimLight);
      var ringGroup = new THREE.Group();
      var band = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.18, 32, 90),
        new THREE.MeshStandardMaterial({ color: 0xe8e8ee, metalness: 0.95, roughness: 0.22 })
      );
      band.rotation.x = Math.PI / 2;
      var gemMat = new THREE.MeshStandardMaterial({ color: 0xDA382E, metalness: 0.35, roughness: 0.15, flatShading: true });
      var gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), gemMat);
      gem.position.y = 0.95;
      gem.scale.set(1, 1.35, 1);
      ringGroup.add(band);
      ringGroup.add(gem);
      ringScene.add(ringGroup);
      var camObj = { radius: 3.4, phi: 1.05, theta: 0.6 };
      var setRingCam = function () {
        ringCamera.position.setFromSphericalCoords(camObj.radius, Math.max(0.05, camObj.phi), camObj.theta);
        ringCamera.lookAt(0, 0.25, 0);
      };
      setRingCam();
      if (HAS_GSAP) {
        gsap.from(camObj, {
          radius: 0.6,
          phi: -0.35,
          theta: 1.25,
          duration: 4,
          ease: 'power4.out',
          onUpdate: setRingCam
        });
      }
      var ringInView = false;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) { ringInView = entry.isIntersecting; });
        }, { threshold: 0.05 }).observe(ringWrap);
      } else {
        ringInView = true;
      }
      var fitRing = function () {
        var w = ringWrap.clientWidth || 1;
        var h = ringWrap.clientHeight || 1;
        ringRenderer.setSize(w, h, false);
        ringCamera.aspect = w / h;
        ringCamera.updateProjectionMatrix();
      };
      fitRing();
      window.addEventListener('resize', fitRing);
      ring = {
        tick: function (dt) {
          if (!ringInView) return;
          var p = parseFloat(ringWrap.dataset.progress || '0');
          var t = clamp((p - 0.4) / 0.6, 0, 1);
          var eased = t * t * (3 - 2 * t);
          var speed = lerp(2, 20, eased);
          ringGroup.rotation.y += speed * dt;
          gem.rotation.y -= dt * 2;
          ringRenderer.render(ringScene, ringCamera);
        }
      };
    } catch (err) {
      ring = null;
      docEl.classList.add('no-three');
    }
  } else {
    docEl.classList.add('no-three');
  }

  var team = null;
  var teamWrap = $('[data-module-team-canvas]');
  if (teamWrap && HAS_THREE && HAS_WEBGL) {
    try {
      var teamCanvas = teamWrap.querySelector('canvas');
      var teamRenderer = new THREE.WebGLRenderer({ canvas: teamCanvas, antialias: true, alpha: true });
      teamRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var teamScene = new THREE.Scene();
      var teamCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
      teamCamera.position.set(0, 1.4, 8);
      teamCamera.lookAt(0, 0.9, 0);
      teamScene.add(new THREE.HemisphereLight(0xffffff, 0x30303a, 0.95));
      var teamKey = new THREE.DirectionalLight(0xffffff, 0.9);
      teamKey.position.set(3, 5, 4);
      teamScene.add(teamKey);
      var grid = new THREE.GridHelper(14, 14, 0xcccccc, 0xe8e8e8);
      teamScene.add(grid);
      var wrapper = new THREE.Group();
      teamScene.add(wrapper);
      var palette = [0x111111, 0xDA382E, 0x312DFB, 0xd8d8d8];
      var figures = [];
      for (var fi = 0; fi < 8; fi++) {
        var figure = new THREE.Group();
        var color = palette[fi % palette.length];
        var bodyMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.6, metalness: 0.05 });
        var body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 1.05, 18), bodyMat);
        body.position.y = 0.75;
        var head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), bodyMat);
        head.position.y = 1.52;
        var shadow = new THREE.Mesh(
          new THREE.CircleGeometry(0.42, 24),
          new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.08 })
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.005;
        figure.add(body);
        figure.add(head);
        figure.add(shadow);
        figure.position.x = (fi - 3.5) * 0.95;
        figure.userData.baseY = 0;
        figures.push(figure);
        wrapper.add(figure);
      }
      var selectedIndex = -1;
      function selectFigure(index) {
        if (!HAS_GSAP) return;
        for (var i = 0; i < figures.length; i++) {
          figures[i].position.y = figures[i].userData.baseY;
          figures[i].scale.set(1, 1, 1);
        }
        selectedIndex = index;
        var sel = figures[index];
        sel.position.y = sel.userData.baseY + 0.22;
        gsap.from(sel.scale, { x: 0.55, y: 0.55, z: 0.55, duration: 0.6, ease: 'back.out(2)' });
      }
      function selectRandomFigure() {
        var next = Math.floor(figures.length * Math.random());
        if (next === selectedIndex) next = (next + 1) % figures.length;
        selectFigure(next);
      }
      var teamInView = false;
      var hasSelected = false;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            teamInView = entry.isIntersecting;
            if (entry.isIntersecting && !hasSelected) {
              hasSelected = true;
              if (HAS_GSAP) selectRandomFigure();
            }
          });
        }, { threshold: 0.15 }).observe(teamWrap);
      } else {
        teamInView = true;
      }
      var dragState = { active: false, x: 0, y: 0, t: 0, moved: 0 };
      teamCanvas.addEventListener('pointerdown', function (event) {
        dragState.active = true;
        dragState.x = event.clientX;
        dragState.y = event.clientY;
        dragState.t = performance.now();
        dragState.moved = 0;
        teamCanvas.style.cursor = 'grabbing';
      });
      window.addEventListener('pointermove', function (event) {
        if (!dragState.active) return;
        var dx = event.clientX - dragState.x;
        dragState.moved += Math.abs(dx) + Math.abs(event.clientY - dragState.y);
        wrapper.rotation.y += dx * 0.006;
        dragState.x = event.clientX;
        dragState.y = event.clientY;
      });
      window.addEventListener('pointerup', function () {
        if (!dragState.active) return;
        dragState.active = false;
        teamCanvas.style.cursor = 'grab';
        var elapsed = performance.now() - dragState.t;
        if (elapsed < 250 && dragState.moved < 10 && HAS_GSAP) selectRandomFigure();
      });
      var fitTeam = function () {
        var w = teamWrap.clientWidth || 1;
        var h = teamWrap.clientHeight || 1;
        teamRenderer.setSize(w, h, false);
        teamCamera.aspect = w / h;
        teamCamera.updateProjectionMatrix();
      };
      fitTeam();
      window.addEventListener('resize', fitTeam);
      team = {
        tick: function (dt) {
          if (!teamInView) return;
          wrapper.rotation.y += dt * 0.25;
          for (var i = 0; i < figures.length; i++) {
            var fig = figures[i];
            var lift = i === selectedIndex ? 0.22 : 0;
            fig.position.y = fig.userData.baseY + lift + Math.sin(performance.now() * 0.001 + i) * 0.02;
          }
          teamRenderer.render(teamScene, teamCamera);
        }
      };
    } catch (err) {
      team = null;
    }
  } else if (teamWrap && !HAS_THREE) {
    teamWrap.classList.add('-no-three');
  }

  var masterLast = performance.now();
  function masterFrame(now) {
    var dt = Math.min(0.05, (now - masterLast) / 1000);
    masterLast = now;
    if (heroFX) heroFX.draw(now);
    if (ring) ring.tick(dt);
    if (team) team.tick(dt);
    requestAnimationFrame(masterFrame);
  }
  requestAnimationFrame(masterFrame);

  var menuToggler = $('[data-menu-toggler]');
  var menuEl = $('#mobile-menu');
  function openMenu() {
    docEl.classList.add('has-menu-opened');
    menuToggler.setAttribute('aria-expanded', 'true');
    menuToggler.textContent = 'Close';
    if (lenis) lenis.stop();
  }
  function closeMenu() {
    docEl.classList.remove('has-menu-opened');
    menuToggler.setAttribute('aria-expanded', 'false');
    menuToggler.textContent = 'Menu';
    if (lenis) lenis.start();
    menuToggler.focus();
  }
  if (menuToggler && menuEl) {
    menuToggler.addEventListener('click', function () {
      if (docEl.classList.contains('has-menu-opened')) closeMenu();
      else openMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (!docEl.classList.contains('has-menu-opened')) return;
      if (event.key === 'Escape') {
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;
      var focusables = $$('a[href], button:not([disabled])').filter(function (el) {
        return el.closest('.c-header, #mobile-menu') && el.offsetParent !== null && !el.closest('.c-preloader');
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  var nlToggler = $('[data-newsletter-toggler]');
  var nlModal = $('[data-module-newsletter-modal]');
  function openNewsletter() {
    if (!nlModal) return;
    nlModal.classList.add('is-opened');
    if (nlToggler) nlToggler.setAttribute('aria-expanded', 'true');
    var input = nlModal.querySelector('input');
    if (input) input.focus();
  }
  function closeNewsletter() {
    if (!nlModal) return;
    nlModal.classList.remove('is-opened');
    if (nlToggler) {
      nlToggler.setAttribute('aria-expanded', 'false');
      nlToggler.focus();
    }
  }
  if (nlToggler && nlModal) {
    nlToggler.addEventListener('click', function () {
      if (nlModal.classList.contains('is-opened')) closeNewsletter();
      else openNewsletter();
    });
    var nlClose = $('[data-newsletter-close]', nlModal);
    if (nlClose) nlClose.addEventListener('click', closeNewsletter);
    var nlForm = $('.c-newsletter-modal_form', nlModal);
    var nlInput = $('#nl-email');
    var nlFeedback = $('[data-newsletter-feedback]', nlModal);
    if (nlForm) {
      nlForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!nlInput || !nlInput.value || nlInput.value.indexOf('@') < 1) {
          if (nlFeedback) nlFeedback.textContent = 'Please enter a valid email address.';
          if (nlInput) nlInput.focus();
          return;
        }
        nlForm.classList.add('is-loading');
        setTimeout(function () {
          nlForm.classList.remove('is-loading');
          if (nlFeedback) nlFeedback.textContent = 'Almost there — check your inbox to confirm your subscription. Thanks';
          if (nlInput) nlInput.value = '';
        }, 900);
      });
    }
  }

  var copyBtn = $('[data-copy-email]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.dataset.copyEmail || '';
      var done = function () {
        copyBtn.classList.add('is-copied');
        var feedback = $('[data-copy-feedback]');
        if (feedback) feedback.textContent = 'Copied to clipboard!';
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (feedback) feedback.textContent = '';
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () { done(); });
      } else {
        done();
      }
    });
  }

  $$('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var href = anchor.getAttribute('href');
      if (docEl.classList.contains('has-menu-opened')) closeMenu();
      if (href === '#') {
        event.preventDefault();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
        return;
      }
      var target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -70 });
      else target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    });
  });

  var gridOverlay = null;
  document.addEventListener('keydown', function (event) {
    if (!(event.ctrlKey && (event.key === 'g' || event.key === 'G'))) return;
    event.preventDefault();
    if (!gridOverlay) {
      gridOverlay = document.createElement('div');
      gridOverlay.style.cssText =
        'position:fixed;inset:0;z-index:9998;pointer-events:none;display:flex;' +
        'padding:0 var(--grid-margin);opacity:0.1;';
      for (var i = 0; i < 12; i++) {
        var col = document.createElement('span');
        col.style.cssText =
          'flex:1;border-left:1px solid #000;border-right:1px solid #000;background:#312DFB;margin-right:var(--grid-gutter);';
        col.style.marginRight = i === 11 ? '0' : col.style.marginRight;
        gridOverlay.appendChild(col);
      }
      document.body.appendChild(gridOverlay);
    }
    gridOverlay.style.display = gridOverlay.style.display === 'none' ? 'flex' : 'none';
  });

  updateScrollState();
})();
