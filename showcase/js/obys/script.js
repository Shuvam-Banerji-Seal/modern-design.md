(() => {
  'use strict';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const pad2 = n => String(n).padStart(2, '0');
  const hasGsap = () => typeof window.gsap !== 'undefined';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const body = document.body;
  const logo = $('#logo');
  const header = $('#header');
  const preloader = $('#preloader');
  const ppNum = $('#pp-n');
  const prgBar = $('#prg > div');
  const gridWrap = $('#g_');

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  body.classList.add('lock', 'is-booting');

  function tickClock() {
    const hEl = $('.ht-h');
    const mEl = $('.ht-m');
    const apEl = $('.ht-ap');
    if (!hEl || !mEl || !apEl) return;
    let hh = '--';
    let mm = '--';
    let ap = '';
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Berlin',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).formatToParts(new Date());
      const get = t => {
        const p = parts.find(x => x.type === t);
        return p ? p.value : '';
      };
      hh = pad2(get('hour'));
      mm = pad2(get('minute'));
      ap = (get('dayPeriod') || '').toUpperCase();
    } catch (e) {
      const d = new Date();
      let h24 = d.getHours();
      ap = h24 >= 12 ? 'PM' : 'AM';
      h24 = h24 % 12 || 12;
      hh = pad2(h24);
      mm = pad2(d.getMinutes());
    }
    hEl.textContent = hh;
    mEl.textContent = mm;
    apEl.textContent = ap;
  }
  tickClock();
  setInterval(tickClock, 1000);

  const projects = $$('#ho-wo-0 .wo-it').map((li, i) => ({
    name: li.dataset.name,
    cat: li.dataset.cat,
    year: li.dataset.year,
    ar: parseFloat(li.style.getPropertyValue('--ar')) || 1,
    tone: parseInt(li.style.getPropertyValue('--tn'), 10) || 1,
    ix: pad2(i + 1),
    li
  }));

  projects.forEach(p => {
    const fig = $('.wo-fig', p.li);
    if (fig) fig.classList.add('tn-' + p.tone);
  });

  $$('#ho-wo-0 .wo-it').forEach((li, i) => {
    li.style.setProperty('--i', i);
  });

  const hwTrack = $('#hw-track');
  const hoOne = $('#ho-wo-1');

  function buildHorizontal() {
    if (!hwTrack) return;
    const frag = document.createDocumentFragment();
    projects.forEach((p, i) => {
      const fig = document.createElement('figure');
      fig.className = 'hw-c';
      fig.style.setProperty('--i', i);
      fig.dataset.name = p.name;
      const art = document.createElement('div');
      art.className = 'hw-f tn-' + p.tone;
      art.style.setProperty('--ar', p.ar);
      const cap = document.createElement('figcaption');
      cap.className = 'hw-cap';
      const nm = document.createElement('span');
      nm.className = 'hw-nm';
      nm.textContent = p.name;
      const ix = document.createElement('span');
      ix.className = 'hw-ix';
      ix.textContent = p.ix + ' — ' + p.cat;
      cap.append(nm, ix);
      fig.append(art, cap);
      frag.append(fig);
    });
    hwTrack.append(frag);
  }

  const SPANS = {
    12: { sq: 4, tall: 3, wide: 5 },
    8: { sq: 3, tall: 2, wide: 4 },
    6: { sq: 2, tall: 2, wide: 3 },
    4: { sq: 2, tall: 1, wide: 2 }
  };

  function currentCols() {
    const w = window.innerWidth;
    if (w <= 842) return 4;
    if (w <= 900) return 6;
    if (w <= 1300) return 8;
    return 12;
  }

  function spanFor(ar, cols) {
    const map = SPANS[cols] || SPANS[12];
    let s;
    if (ar >= 1.45) s = map.wide;
    else if (ar <= 0.7) s = map.tall;
    else s = map.sq;
    return Math.max(1, Math.min(cols, s));
  }

  const gwGrid = $('#gw-grid');
  let gridBuiltCols = 0;

  function makeSpacer(n) {
    const d = document.createElement('div');
    d.className = 'gw-e';
    d.setAttribute('aria-hidden', 'true');
    d.style.gridColumn = 'span ' + n;
    return d;
  }

  function buildGrid() {
    if (!gwGrid) return;
    const cols = currentCols();
    if (cols === gridBuiltCols && gwGrid.childElementCount) return;
    gridBuiltCols = cols;
    gwGrid.textContent = '';
    const frag = document.createDocumentFragment();
    let cur = 0;
    projects.forEach((p, idx) => {
      let s = spanFor(p.ar, cols);
      if (cur + s > cols) {
        frag.append(makeSpacer(cols - cur));
        cur = 0;
      }
      const a = document.createElement('a');
      a.className = 'gw-c tn-' + p.tone;
      a.href = '#ho-wo';
      a.dataset.noop = '';
      a.setAttribute('aria-label', p.name + ' — ' + p.cat.toLowerCase());
      a.style.gridColumn = 'span ' + s;
      a.style.setProperty('--i', idx % 9);
      a.dataset.name = p.name;
      const nm = document.createElement('span');
      nm.className = 'gw-nm';
      nm.textContent = p.name;
      const yr = document.createElement('span');
      yr.className = 'gw-ix';
      yr.textContent = p.ix + ' · ' + p.year;
      const cap = document.createElement('span');
      cap.className = 'gw-cap';
      cap.append(nm, yr);
      a.append(cap);
      frag.append(a);
      cur += s;
    });
    if (cur > 0 && cur < cols) frag.append(makeSpacer(cols - cur));
    gwGrid.append(frag);
    observeCards($$('.gw-c', gwGrid));
  }

  const modes = [$('#ho-wo-0'), hoOne, $('#ho-wo-2')];
  const moButtons = $$('.mo-b');
  let activeMode = 0;

  function setMode(n) {
    if (n === activeMode && modes[n] && modes[n].classList.contains('is-on')) return;
    activeMode = n;
    modes.forEach((m, i) => {
      if (!m) return;
      m.classList.toggle('is-on', i === n);
    });
    moButtons.forEach(b => {
      const on = Number(b.dataset.mo) === n;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (n === 1) {
      requestAnimationFrame(() => {
        computeDriftBounds();
        hwX = 0;
        driftTarget = 0;
      });
    }
    if (n === 2) buildGrid();
  }

  moButtons.forEach(b => {
    b.addEventListener('click', () => setMode(Number(b.dataset.mo)));
  });

  let hwX = 0;
  let driftTarget = 0;
  let driftMax = 0;

  function computeDriftBounds() {
    if (!hwTrack || !hoOne) return;
    const trackW = hwTrack.scrollWidth;
    const viewW = hoOne.clientWidth;
    driftMax = Math.max(0, trackW - viewW + 32);
  }

  hoOne.addEventListener('wheel', e => {
    if (activeMode !== 1) return;
    e.preventDefault();
    driftTarget = clamp(driftTarget - (e.deltaY + e.deltaX), -driftMax, 0);
  }, { passive: false });

  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  hoOne.addEventListener('pointerdown', e => {
    if (activeMode !== 1) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartScroll = driftTarget;
    hoOne.classList.add('dragging');
    if (hoOne.setPointerCapture) {
      try { hoOne.setPointerCapture(e.pointerId); } catch (err) {}
    }
  });

  hoOne.addEventListener('pointermove', e => {
    if (!dragging) return;
    driftTarget = clamp(dragStartScroll + (e.clientX - dragStartX), -driftMax, 0);
  });

  ['pointerup', 'pointercancel'].forEach(ev => {
    hoOne.addEventListener(ev, () => {
      dragging = false;
      hoOne.classList.remove('dragging');
    });
  });

  hoOne.addEventListener('keydown', e => {
    if (activeMode !== 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      driftTarget = clamp(driftTarget - 120, -driftMax, 0);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      driftTarget = clamp(driftTarget + 120, -driftMax, 0);
    }
  });

  buildHorizontal();

  const previewFig = $('#ho-r');
  const previewArt = $('.ho-r-i', previewFig);
  const previewName = $('.hr-n', previewFig);
  const previewIx = $('.hr-ix', previewFig);

  function showPreview(p) {
    if (!previewFig || activeMode !== 2) return;
    if (previewName) previewName.textContent = p.name;
    if (previewIx) previewIx.textContent = p.ix + ' — ' + p.year;
    if (previewArt) {
      previewArt.className = 'ho-r-i tn-' + p.tone;
      previewArt.style.transform = '';
    }
    previewFig.classList.remove('is-on');
    void previewFig.offsetWidth;
    previewFig.classList.add('is-on');
  }

  function hidePreview() {
    if (!previewFig) return;
    previewFig.classList.remove('is-on');
  }

  if (gwGrid) {
    gwGrid.addEventListener('mouseover', e => {
      const card = e.target.closest('.gw-c');
      if (card) showPreview(projects[findProject(card)] || projects[0]);
    });
    gwGrid.addEventListener('focusin', e => {
      const card = e.target.closest('.gw-c');
      if (card) showPreview(projects[findProject(card)] || projects[0]);
    });
  }

  function findProject(card) {
    const nm = card.dataset.name;
    return projects.findIndex(p => p.name === nm);
  }

  $('#ho-wo').addEventListener('mouseleave', hidePreview);

  const foHover = $('#ab-fo-hover');
  const aboutSec = $('#about');

  function founderOn(f) {
    if (!foHover) return;
    $$('.afh-i', foHover).forEach(el => {
      el.classList.toggle('active', el.dataset.f === f);
    });
    foHover.classList.add('is-on');
  }

  function founderOff() {
    if (!foHover) return;
    foHover.classList.remove('is-on');
    $$('.afh-i', foHover).forEach(el => el.classList.remove('active'));
  }

  $$('.ab-f').forEach(li => {
    li.addEventListener('mouseenter', () => founderOn(li.dataset.f));
    li.addEventListener('focusin', () => founderOn(li.dataset.f));
  });
  if (aboutSec) {
    aboutSec.addEventListener('mouseleave', founderOff);
    aboutSec.addEventListener('focusout', () => setTimeout(founderOff, 10));
  }

  const revealIO = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('is-on');
            revealIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' })
    : null;

  function observeReveals() {
    const els = $$('[data-rv]');
    if (revealIO) els.forEach(el => revealIO.observe(el));
    else els.forEach(el => el.classList.add('is-on'));
  }

  const cardIO = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('is-on');
            cardIO.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function observeCards(cards) {
    if (cardIO) cards.forEach(c => cardIO.observe(c));
    else cards.forEach(c => c.classList.add('is-on'));
  }

  observeCards($$('.wo-it'));

  const canvas = $('#gl');
  let gl = null;
  let glOK = false;
  let uniT = null;
  let uniR = null;
  let uniM = null;
  let mouseX = 0;
  let mouseY = 0;
  let mouseTX = 0;
  let mouseTY = 0;

  const VERT = [
    'attribute vec2 a_p;',
    'void main(){ gl_Position = vec4(a_p, 0.0, 1.0); }'
  ].join('\n');

  const FRAG = [
    'precision highp float;',
    'uniform float u_t;',
    'uniform vec2 u_r;',
    'uniform vec2 u_m;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'void main(){',
    '  vec2 p = (gl_FragCoord.xy - 0.5 * u_r) / u_r.y;',
    '  float t = u_t * 0.05;',
    '  float f1 = sin(p.x * 2.1 + t * 1.3 + sin(p.y * 1.7 - t)) * 0.5 + 0.5;',
    '  float f2 = sin(p.y * 1.3 - t * 1.1 + sin(p.x * 2.3 + t * 0.7) + u_m.x * 0.6) * 0.5 + 0.5;',
    '  float v = f1 * f2;',
    '  float lum = mix(1.0, 0.952, v * 0.92);',
    '  lum -= dot(p, p) * 0.05;',
    '  float g = hash(floor(gl_FragCoord.xy / 2.0) + floor(u_t * 6.0));',
    '  lum += (g - 0.5) * 0.014;',
    '  gl_FragColor = vec4(vec3(lum), 1.0);',
    '}'
  ].join('\n');

  function initGL() {
    if (!canvas) return;
    try {
      const opts = { antialias: true, alpha: false };
      gl = canvas.getContext('webgl2', opts) || canvas.getContext('webgl', opts);
      if (!gl) throw new Error('no-gl');
      const vs = gl.createShader(gl.VERTEX_SHADER);
      gl.shaderSource(vs, VERT);
      gl.compileShader(vs);
      const fs = gl.createShader(gl.FRAGMENT_SHADER);
      gl.shaderSource(fs, FRAG);
      gl.compileShader(fs);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link-fail');
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const locP = gl.getAttribLocation(prog, 'a_p');
      gl.enableVertexAttribArray(locP);
      gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);
      uniT = gl.getUniformLocation(prog, 'u_t');
      uniR = gl.getUniformLocation(prog, 'u_r');
      uniM = gl.getUniformLocation(prog, 'u_m');
      glOK = true;
      sizeGL();
    } catch (e) {
      glOK = false;
      if (canvas) canvas.style.display = 'none';
    }
  }

  function sizeGL() {
    if (!gl || !canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  initGL();
  window.addEventListener('resize', () => {
    sizeGL();
    computeDriftBounds();
    buildGrid();
  });

  window.addEventListener('pointermove', e => {
    mouseTX = e.clientX / window.innerWidth - 0.5;
    mouseTY = -(e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  let startT = performance.now();

  function raf(now) {
    const t = reduceMotion ? 0 : (now - startT) / 1000;
    if (!reduceMotion && !dragging) {
      driftTarget = clamp(driftTarget - 0.35, -driftMax, 0);
    }
    if (hwTrack) {
      hwX = reduceMotion ? driftTarget : lerp(hwX, driftTarget, 0.06);
      hwTrack.style.transform = 'translate3d(' + hwX.toFixed(2) + 'px,0,0)';
    }
    if (glOK && !document.hidden) {
      mouseX = lerp(mouseX, mouseTX, 0.04);
      mouseY = lerp(mouseY, mouseTY, 0.04);
      gl.uniform1f(uniT, t);
      gl.uniform2f(uniR, canvas.width, canvas.height);
      gl.uniform2f(uniM, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  function runPreloader(done) {
    if (!preloader) {
      done();
      return;
    }
    const D = reduceMotion ? 200 : 2400;
    const t0 = performance.now();
    function step(now) {
      const raw = clamp((now - t0) / D, 0, 1);
      const p = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      if (ppNum) ppNum.textContent = pad2(Math.round(p * 100));
      if (prgBar) prgBar.style.transform = 'translate3d(' + (-101 + p * 101).toFixed(2) + '%,0,0)';
      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(done, 260);
      }
    }
    requestAnimationFrame(step);
  }

  function finishLoad() {
    body.classList.add('is-loaded');
    body.classList.remove('lock');
    if (preloader) {
      preloader.classList.add('is-done');
      setTimeout(() => {
        if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
      }, 900);
    }
    observeReveals();
    if (logo) {
      logo.classList.remove('is-intro');
      requestAnimationFrame(() => {
        logo.classList.add('is-on');
        setTimeout(() => {
          if (reduceMotion) return;
          logo.classList.add('is-spread');
          setTimeout(() => logo.classList.remove('is-spread'), 1150);
        }, 1900);
      });
    }
    setTimeout(() => body.classList.remove('is-booting'), 1400);
  }

  runPreloader(finishLoad);

  function smoothTo(targetY, dur) {
    if (hasGsap() && !reduceMotion) {
      const o = { y: window.scrollY };
      window.gsap.to(o, {
        y: targetY,
        duration: dur || 0.9,
        ease: 'power3.inOut',
        onUpdate: () => window.scrollTo(0, o.y)
      });
    } else {
      window.scrollTo({ top: targetY, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const y = el.getBoundingClientRect().top + window.scrollY - 16;
      smoothTo(Math.max(0, y), 1.05);
    });
  });

  $$('[data-noop]').forEach(el => {
    el.addEventListener('click', e => e.preventDefault());
  });

  const toTop = $('#to-top');
  if (toTop) {
    toTop.addEventListener('click', () => smoothTo(0, 1.1));
  }

  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('is-shrink', window.scrollY > 40);
  }, { passive: true });

  window.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (e.key === 'g' || e.key === 'G') {
      if (gridWrap) gridWrap.classList.toggle('on');
    }
  });
})();
