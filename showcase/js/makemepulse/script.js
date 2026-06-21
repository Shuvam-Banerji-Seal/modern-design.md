(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  const animate = hasGsap && !reduceMotion;

  if (hasST) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }
  if (animate) {
    root.classList.add('js-anim');
  }

  const $ = (sel, ctx = doc) => ctx.querySelector(sel);
  const $$ = (sel, ctx = doc) => Array.from(ctx.querySelectorAll(sel));

  const loader = $('#page-loader');
  let loaderDone = false;
  let heroIntro = null;
  const dismissLoader = () => {
    if (loaderDone || !loader) return;
    loaderDone = true;
    loader.classList.add('is-done');
    if (heroIntro) heroIntro.play();
    window.setTimeout(() => loader.remove(), 900);
  };
  window.addEventListener('load', () => window.setTimeout(dismissLoader, reduceMotion ? 0 : 250));
  window.setTimeout(dismissLoader, 3500);

  const header = $('#app-header');
  const hero = $('#top');
  let scrollTicking = false;
  const updateHeader = () => {
    const threshold = hero ? Math.max(hero.offsetHeight * 0.35, 80) : 80;
    header.classList.toggle('is-sticky', window.scrollY > threshold);
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
  updateHeader();

  const burger = $('#nav-burger');
  const nav = $('#primary-nav');
  const setMenu = open => {
    root.classList.toggle('menu-open', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
  };
  if (burger && nav) {
    burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) setMenu(false);
    });
  }
  doc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.classList.contains('menu-open')) {
      setMenu(false);
      if (burger) burger.focus();
    }
  });

  const cursor = $('#cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cursor && finePointer) {
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;
    let visible = false;
    let cursorRaf = 0;
    const loopCursor = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      cursorRaf = window.requestAnimationFrame(loopCursor);
    };
    window.addEventListener('pointermove', event => {
      tx = event.clientX;
      ty = event.clientY;
      if (!visible) {
        visible = true;
        cx = tx;
        cy = ty;
        cursor.classList.add('is-visible');
        loopCursor();
      }
    }, { passive: true });
    doc.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      visible = false;
      if (cursorRaf) window.cancelAnimationFrame(cursorRaf);
      cursorRaf = 0;
    });
    doc.addEventListener('mouseover', event => {
      const target = event.target.closest('a, button, [data-cursor]');
      cursor.classList.toggle('is-hover', Boolean(target));
      cursor.classList.toggle('cursor-type--video', Boolean(target && target.dataset.cursor === 'video'));
    });
  }

  const initHeroWebGL = () => {
    const canvas = $('#hero-webgl');
    if (!canvas || typeof window.THREE === 'undefined') return;
    const testGl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!testGl) {
      canvas.style.display = 'none';
      return;
    }
    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch (error) {
      canvas.style.display = 'none';
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 120);
    camera.position.set(0, 0, 18);

    const count = window.innerWidth < 768 ? 450 : 900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const violet = new THREE.Color('#896FFF');
    const white = new THREE.Color('#FFFFFF');
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() * 2 - 1) * 26;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 15;
      positions[i * 3 + 2] = (Math.random() * 2 - 1) * 10;
      const tint = Math.random() < 0.14 ? violet : white;
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let mx = 0;
    let my = 0;
    window.addEventListener('pointermove', event => {
      mx = (event.clientX / window.innerWidth - 0.5) * 2;
      my = (event.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    const resize = () => {
      const parent = canvas.parentElement || hero || doc.body;
      const w = parent.clientWidth || window.innerWidth;
      const h = parent.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();

    let rafId = 0;
    const clock = new THREE.Clock();
    const renderLoop = () => {
      const t = clock.getElapsedTime();
      points.rotation.y = t * 0.02;
      points.rotation.z = Math.sin(t * 0.05) * 0.05;
      camera.position.x += (mx * 0.9 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.6 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    if (reduceMotion) {
      renderer.render(scene, camera);
      return;
    }
    const visibilityObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!rafId) rafId = window.requestAnimationFrame(renderLoop);
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      });
    }, { threshold: 0 });
    visibilityObserver.observe(canvas);
  };
  initHeroWebGL();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4, rootMargin: '0px 0px -5% 0px' });
  $$('.hero-caption, [data-baseline]').forEach(el => revealObserver.observe(el));

  if (animate && hasST) {
    const gsap = window.gsap;
    gsap.set('[data-hero-word]', { yPercent: 120 });
    heroIntro = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
    heroIntro.to('[data-hero-word]', { yPercent: 0, duration: 1.15, stagger: 0.09 })
      .to('.hero-caption', { opacity: 1, y: -14, duration: 0.9, stagger: 0.12 }, '-=0.7');

    $$('[data-reveal]').forEach(el => {
      gsap.fromTo(el,
        { y: 48, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        });
    });

    const clip = $('#makemeplay-clip');
    if (clip) {
      gsap.fromTo(clip,
        { clipPath: 'inset(42% 42% 42% 42% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#play',
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.5
          }
        });
    }
  } else {
    $$('.hero-caption').forEach(el => el.classList.add('is-inview'));
  }

  const stage = $('#video-stage');
  const reelToggle = $('#reel-toggle');
  const reelProgress = $('#reel-progress');
  const REEL_DURATION = 24;
  let playing = false;
  let reelStart = 0;
  let reelRaf = 0;
  const tickReel = now => {
    if (!playing) return;
    if (!reelStart) reelStart = now;
    const progress = (((now - reelStart) / 1000) % REEL_DURATION) / REEL_DURATION;
    if (reelProgress) reelProgress.style.width = `${progress * 100}%`;
    reelRaf = window.requestAnimationFrame(tickReel);
  };
  const setPlaying = value => {
    playing = value;
    if (stage) stage.classList.toggle('is-playing', value);
    if (reelToggle) {
      reelToggle.setAttribute('aria-pressed', String(value));
      reelToggle.setAttribute('aria-label', value ? 'Pause showreel' : 'Play showreel');
    }
    if (value) {
      reelStart = 0;
      if (!reelRaf) reelRaf = window.requestAnimationFrame(tickReel);
    } else if (reelRaf) {
      window.cancelAnimationFrame(reelRaf);
      reelRaf = 0;
      if (reelProgress) reelProgress.style.width = '0%';
    }
  };
  if (reelToggle) {
    reelToggle.addEventListener('click', () => setPlaying(!playing));
  }

  const setupField = field => {
    const input = field.querySelector('input, textarea');
    if (!input) return;
    const sync = () => {
      const active = doc.activeElement === input || input.value.length > 0;
      field.classList.toggle('is-active', active);
      field.dataset.value = input.value;
    };
    input.addEventListener('focus', sync);
    input.addEventListener('blur', sync);
    input.addEventListener('input', sync);
    sync();
  };
  $$('.form-field').forEach(setupField);

  const form = $('#newsletter-form');
  const responseEl = $('#nl-response');
  let responseTimer = 0;
  if (form && responseEl) {
    const showResponse = (message, isError) => {
      responseEl.textContent = message;
      responseEl.classList.add('is-visible');
      responseEl.classList.toggle('is-error', isError);
      window.clearTimeout(responseTimer);
      responseTimer = window.setTimeout(() => {
        responseEl.classList.remove('is-visible', 'is-error');
      }, 5000);
    };
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = $('#nl-email');
      const value = input ? input.value.trim() : '';
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (valid) {
        showResponse('Thanks — you are on the list.', false);
        if (input) input.value = '';
        const field = $('#nl-field');
        if (field) field.classList.remove('is-active');
      } else {
        showResponse('Please enter a valid email address.', true);
      }
    });
  }

  const accordionButtons = $$('[data-accordion]');
  const desktopNav = window.matchMedia('(min-width: 1024px)');
  accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (desktopNav.matches) return;
      const panelId = button.getAttribute('aria-controls');
      const panel = panelId ? doc.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      panel.style.maxHeight = !expanded ? `${panel.scrollHeight}px` : '0px';
    });
  });
  const handleBreakpointChange = media => {
    if (!media.matches) return;
    accordionButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
    $$('.footer-panel').forEach(panel => {
      panel.style.maxHeight = '';
    });
  };
  if (typeof desktopNav.addEventListener === 'function') {
    desktopNav.addEventListener('change', handleBreakpointChange);
  }

  const anchorLinks = $$('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = doc.getElementById(id.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });
})();
