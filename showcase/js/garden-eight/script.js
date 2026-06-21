(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const root = document.documentElement;
  const body = document.body;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;

  if (reduced) root.classList.add('is-reduced');
  if (coarse) body.classList.add('is-touch');

  const setVh = () => {
    root.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
  };
  setVh();
  window.addEventListener('resize', setVh);

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    body.classList.remove('is-loading-a');
    body.classList.add('is-loaded');
  };

  if (document.readyState === 'complete') {
    window.setTimeout(reveal, 320);
  } else {
    window.addEventListener('load', () => window.setTimeout(reveal, 320));
  }
  window.setTimeout(reveal, 2600);

  const ivEls = $$('.js-iv');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-shown', '1');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    ivEls.forEach((el) => {
      if (!el.hasAttribute('data-shown')) el.setAttribute('data-shown', '0');
      io.observe(el);
    });
  } else {
    ivEls.forEach((el) => el.setAttribute('data-shown', '1'));
  }

  const menuBtn = $('.ui-menu');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = body.classList.toggle('is-menu-opened');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  $$('.ui-navi a').forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('is-menu-opened');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const cursor = $('.ui-cursor');
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;
  let ty = cy;
  let cursorOn = false;

  if (!coarse && cursor) {
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!cursorOn) {
        cx = tx;
        cy = ty;
        cursorOn = true;
        cursor.classList.add('is-on');
      }
    }, { passive: true });

    $$('[data-cursor-type]').forEach((el) => {
      el.addEventListener('mouseenter', () => body.setAttribute('data-cursor-view', '1'));
      el.addEventListener('mouseleave', () => body.removeAttribute('data-cursor-view'));
    });
    document.addEventListener('mouseleave', () => {
      cursorOn = false;
      cursor.classList.remove('is-on');
    });
  }

  const ring = $('.ui-scroll .path');
  const scrollBtn = $('.ui-scroll');
  const RING_LEN = 100;

  if (ring) {
    ring.style.strokeDasharray = String(RING_LEN);
    ring.style.strokeDashoffset = String(RING_LEN);
  }

  const lightZones = $$('[data-bg="white"]');
  let theme = 'dark';
  let footerNear = false;

  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    if (ring) ring.style.strokeDashoffset = String(RING_LEN * (1 - p));

    const near = p > 0.9;
    if (near !== footerNear) {
      footerNear = near;
      body.setAttribute('data-ov-ft', near ? '1' : '0');
    }

    let t = 'dark';
    for (const zone of lightZones) {
      const r = zone.getBoundingClientRect();
      if (r.top <= 48 && r.bottom >= 0) {
        t = 'light';
        break;
      }
    }
    if (t !== theme) {
      theme = t;
      body.dataset.theme = t;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  const hourHand = $('#clock-h');
  const minHand = $('#clock-m');
  const secHand = $('#clock-s');
  const tickClock = () => {
    const now = new Date();
    const tokyo = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    const s = tokyo.getSeconds();
    const m = tokyo.getMinutes() + s * 0.0167;
    const h = (tokyo.getHours() % 12) + m / 60;
    if (secHand) secHand.style.transform = `rotate(${s * 6}deg)`;
    if (minHand) minHand.style.transform = `rotate(${m * 6}deg)`;
    if (hourHand) hourHand.style.transform = `rotate(${h * 30}deg)`;
  };
  tickClock();
  window.setInterval(tickClock, 1000);

  const mailBtn = $('.ui-btn-mail');
  if (mailBtn) {
    mailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('hello@garden-eight.com');
      } catch (err) {
        void err;
      }
      mailBtn.classList.add('copied');
      window.clearTimeout(mailBtn._copiedTimer);
      mailBtn._copiedTimer = window.setTimeout(() => {
        mailBtn.classList.remove('copied');
      }, 1800);
    });
  }

  const driftRows = $$('.mq-anim').map((el) => ({
    el,
    amp: parseFloat((getComputedStyle(el).getPropertyValue('--amp') || '2').trim()) || 2
  }));
  let driftT = Math.random() * 100;
  const driftMarquee = () => {
    driftT += 0.016;
    for (let i = 0; i < driftRows.length; i++) {
      const row = driftRows[i];
      const dir = i % 2 === 0 ? 1 : -1;
      const x = Math.sin(driftT * 0.35 + i * 1.7) * dir * row.amp;
      row.el.style.transform = `translate3d(${x.toFixed(3)}vw,0,0)`;
    }
  };

  let renderer = null;
  let scene = null;
  let camera = null;
  let group = null;
  let points = null;
  let mouseLight = null;
  let mascots = [];
  let threeOK = false;
  let mx = 0;
  let my = 0;

  const initThree = () => {
    if (!window.THREE) return;
    const canvas = $('#js-back');
    if (!canvas) return;
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!gl) return;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.5;
      renderer.setClearColor(0x1e1f1f, 1);

      scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x1e1f1f, 6, 17);

      camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 40);
      camera.position.set(0, 0, 7);

      scene.add(new THREE.AmbientLight(0xdbd6d0, 0.35));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.55);
      dirLight.position.set(3, 4, 5);
      scene.add(dirLight);
      mouseLight = new THREE.PointLight(0xdc5648, 1.7, 7.5);
      mouseLight.position.set(0, 0, 2.6);
      scene.add(mouseLight);

      group = new THREE.Group();
      scene.add(group);

      const count = reduced ? 260 : 1100;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: 0xdbd6d0,
        size: 0.055,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
        depthWrite: false
      });
      points = new THREE.Points(geo, mat);
      group.add(points);

      const foxMat = new THREE.MeshStandardMaterial({ color: 0xdc5648, roughness: 0.55, metalness: 0.15 });
      const fox = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 0), foxMat);
      fox.position.set(-3.4, 0.7, -1);
      group.add(fox);
      mascots.push(fox);

      const lizardMat = new THREE.MeshStandardMaterial({ color: 0x3c3c3c, roughness: 0.4, metalness: 0.35 });
      const lizard = new THREE.Mesh(new THREE.TorusKnotGeometry(0.55, 0.17, 96, 12), lizardMat);
      lizard.position.set(3.5, -0.9, -1.6);
      group.add(lizard);
      mascots.push(lizard);

      const pebbleMat = new THREE.MeshStandardMaterial({ color: 0xdbd6d0, roughness: 0.72, metalness: 0.05 });
      const pebble = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18), pebbleMat);
      pebble.position.set(1.3, 1.7, -2.2);
      group.add(pebble);
      mascots.push(pebble);

      threeOK = true;
    } catch (err) {
      threeOK = false;
    }
  };
  if (window.THREE) {
    initThree();
  } else {
    const fallback = document.createElement('script');
    fallback.src = 'https://unpkg.com/three@0.133.0/build/three.min.js';
    fallback.onload = initThree;
    fallback.onerror = () => {};
    document.head.appendChild(fallback);
  }

  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = -(e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!threeOK || !renderer || !camera) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const renderLoop = (t) => {
    if (cursorOn && cursor && !coarse) {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    }

    if (!reduced && driftRows.length) driftMarquee();

    if (threeOK && !reduced) {
      const s = t * 0.001;
      if (group) group.rotation.y = s * 0.05;
      if (points) points.rotation.y = -s * 0.02;
      if (camera) {
        camera.position.x += (mx * 0.9 - camera.position.x) * 0.04;
        camera.position.y += (my * 0.6 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }
      if (mouseLight) {
        mouseLight.position.x += (mx * 4.6 - mouseLight.position.x) * 0.08;
        mouseLight.position.y += (my * 2.7 - mouseLight.position.y) * 0.08;
      }
      for (let i = 0; i < mascots.length; i++) {
        const mesh = mascots[i];
        mesh.rotation.x = s * (0.2 + i * 0.07);
        mesh.rotation.y = s * (0.3 + i * 0.05);
        mesh.position.y += Math.sin(s * 0.8 + i * 2.1) * 0.0012;
      }
      if (renderer && scene) renderer.render(scene, camera);
    }

    window.requestAnimationFrame(renderLoop);
  };
  window.requestAnimationFrame(renderLoop);

  if (reduced && threeOK && renderer && scene && camera) {
    renderer.render(scene, camera);
  }
})();
