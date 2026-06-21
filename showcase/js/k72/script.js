/* ==========================================================================
   K72 — recreation script
   Vanilla rebuild of the observed module surface: load lifecycle
   (is-loading -> is-loaded -> is-ready), procedural hero film, stadium
   monitor canvas, DrawSVG-style circle ping-pong, Montreal clock,
   pointer-direction mega-nav, scroll director.
   ========================================================================== */

(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;

  const $ = (selector, ctx) => (ctx || doc).querySelector(selector);
  const $$ = (selector, ctx) => Array.prototype.slice.call((ctx || doc).querySelectorAll(selector));

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      this.moveTo(x + radius, y);
      this.lineTo(x + w - radius, y);
      this.arcTo(x + w, y, x + w, y + radius, radius);
      this.lineTo(x + w, y + h - radius);
      this.arcTo(x + w, y + h, x + w - radius, y + h, radius);
      this.lineTo(x + radius, y + h);
      this.arcTo(x, y + h, x, y + h - radius, radius);
      this.lineTo(x, y + radius);
      this.arcTo(x, y, x + radius, y, radius);
      this.closePath();
      return this;
    };
  }

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function tween(options) {
    const duration = options.duration || 300;
    const ease = options.ease || easeInOutCubic;
    const update = options.update;
    const complete = options.complete;

    if (REDUCED_MOTION) {
      if (update) update(1);
      if (complete) complete();
      return { cancel: () => {} };
    }

    let rafId = 0;
    let startAt = null;
    let cancelled = false;

    function step(ts) {
      if (cancelled) return;
      if (startAt === null) startAt = ts;
      const progress = Math.min((ts - startAt) / duration, 1);
      if (update) update(ease(progress));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else if (complete) {
        complete();
      }
    }

    rafId = requestAnimationFrame(step);

    return {
      cancel: () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      }
    };
  }

  const cursorPosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  window.addEventListener('mousemove', (event) => {
    cursorPosition.x = event.clientX;
    cursorPosition.y = event.clientY;
  }, { passive: true });

  /* ------------------------------------------------------------------
     Clock — Montréal time, ticked every 250 ms
     ------------------------------------------------------------------ */

  const Clock = {
    els: [],
    formatter: null,

    init() {
      this.els = $$('[data-clock-value]');
      if (!this.els.length) return;
      try {
        this.formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'America/Toronto',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hourCycle: 'h23'
        });
      } catch (err) {
        this.formatter = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hourCycle: 'h23'
        });
      }
      this.tick();
      setInterval(() => this.tick(), 250);
    },

    tick() {
      const value = this.formatter.format(new Date());
      for (let i = 0; i < this.els.length; i += 1) {
        this.els[i].textContent = value;
      }
    }
  };

  /* ------------------------------------------------------------------
     HeroFilm — procedural stand-in for the looping background video
     ------------------------------------------------------------------ */

  const HeroFilm = {
    canvas: null,
    ctx: null,
    width: 0,
    height: 0,

    orbs: [
      { color: 'rgba(16, 78, 56, 0.55)', radius: 0.55, speedX: 0.055, speedY: 0.041, phaseX: 0.0, phaseY: 1.6, baseX: 0.32, baseY: 0.40 },
      { color: 'rgba(10, 52, 88, 0.50)', radius: 0.60, speedX: 0.037, speedY: 0.063, phaseX: 2.1, phaseY: 0.4, baseX: 0.70, baseY: 0.62 },
      { color: 'rgba(211, 253, 80, 0.08)', radius: 0.42, speedX: 0.090, speedY: 0.075, phaseX: 4.2, phaseY: 3.1, baseX: 0.55, baseY: 0.28 },
      { color: 'rgba(96, 32, 66, 0.38)', radius: 0.50, speedX: 0.048, speedY: 0.032, phaseX: 1.2, phaseY: 5.0, baseX: 0.22, baseY: 0.75 },
      { color: 'rgba(46, 46, 46, 0.65)', radius: 0.70, speedX: 0.026, speedY: 0.020, phaseX: 3.3, phaseY: 2.2, baseX: 0.85, baseY: 0.15 }
    ],

    init() {
      this.canvas = $('#hero-film');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
    },

    resize() {
      if (!this.ctx) return;
      this.width = Math.max(2, Math.ceil(window.innerWidth / 3));
      this.height = Math.max(2, Math.ceil(window.innerHeight / 3));
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    },

    paint(time) {
      if (!this.ctx) return;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#060606';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < this.orbs.length; i += 1) {
        const orb = this.orbs[i];
        const cx = w * (orb.baseX + 0.16 * Math.sin(time * orb.speedX * Math.PI * 2 + orb.phaseX));
        const cy = h * (orb.baseY + 0.18 * Math.cos(time * orb.speedY * Math.PI * 2 + orb.phaseY));
        const r = Math.max(w, h) * orb.radius;
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.globalCompositeOperation = 'source-over';
      const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
    }
  };

  /* ------------------------------------------------------------------
     Monitor — stadium-clipped live copy of the hero film, inline in H1
     ------------------------------------------------------------------ */

  const Monitor = {
    canvas: null,
    ctx: null,

    init() {
      this.canvas = $('#home-monitor');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
    },

    resize() {
      if (!this.canvas || !this.ctx) return;
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(rect.width * dpr));
      const h = Math.max(2, Math.round(rect.height * dpr));
      if (this.canvas.width !== w) this.canvas.width = w;
      if (this.canvas.height !== h) this.canvas.height = h;
    },

    draw() {
      if (!this.ctx || !HeroFilm.canvas || !HeroFilm.width || !HeroFilm.height) return;
      const ctx = this.ctx;
      const cw = this.canvas.width;
      const ch = this.canvas.height;
      const videoRatio = HeroFilm.width / HeroFilm.height;
      const canvasRatio = cw / ch;

      ctx.clearRect(0, 0, cw, ch);

      let sx = 0;
      let sy = 0;
      let sw = 0;
      let sh = 0;

      if (canvasRatio > videoRatio) {
        sw = HeroFilm.width;
        sh = sw / videoRatio;
        sx = 0;
        sy = (HeroFilm.height - sh) / 2;
      } else {
        sh = HeroFilm.height;
        sw = sh * videoRatio;
        sx = (HeroFilm.width - sw) / 2;
        sy = 0;
      }

      ctx.drawImage(HeroFilm.canvas, sx, sy, sw, sh, 0, 0, cw, ch);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(0, 0, cw, ch, ch / 2);
      } else {
        ctx.rect(0, 0, cw, ch);
      }
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
  };

  /* ------------------------------------------------------------------
     Circle — lime ellipse drawn around the word, ping-pong redraw
     ------------------------------------------------------------------ */

  const Circle = {
    mark: null,
    svg: null,
    ellipse: null,
    length: 0,
    timers: [],
    anim: null,
    playing: false,

    build() {
      const mark = $('#mark-circle');
      if (!mark) return;
      this.destroy();
      this.mark = mark;
      mark.style.position = 'relative';

      const rect = mark.getBoundingClientRect();
      const padX = Math.max(10, rect.width * 0.12);
      const padY = Math.max(8, rect.height * 0.22);
      const w = Math.max(40, Math.round(rect.width + padX * 2));
      const h = Math.max(24, Math.round(rect.height + padY * 2));
      const NS = 'http://www.w3.org/2000/svg';

      const svg = doc.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.setAttribute('width', String(w));
      svg.setAttribute('height', String(h));
      svg.style.position = 'absolute';
      svg.style.left = (-padX) + 'px';
      svg.style.top = (-padY) + 'px';
      svg.setAttribute('aria-hidden', 'true');

      const ellipse = doc.createElementNS(NS, 'ellipse');
      ellipse.setAttribute('cx', String(w / 2));
      ellipse.setAttribute('cy', String(h / 2));
      ellipse.setAttribute('rx', String(Math.max(4, w / 2 - 2)));
      ellipse.setAttribute('ry', String(Math.max(4, h / 2 - 2)));
      svg.appendChild(ellipse);
      mark.appendChild(svg);

      this.svg = svg;
      this.ellipse = ellipse;

      let length = 0;
      try {
        length = ellipse.getTotalLength();
      } catch (err) {
        length = 0;
      }
      if (!length || !isFinite(length)) {
        const a = w / 2 - 2;
        const b = h / 2 - 2;
        length = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
      }

      this.length = length;
      ellipse.style.strokeDasharray = length + ' ' + length;
      ellipse.style.strokeDashoffset = REDUCED_MOTION ? '0' : String(length);
      this.playing = false;
    },

    destroy() {
      for (let i = 0; i < this.timers.length; i += 1) clearTimeout(this.timers[i]);
      this.timers.length = 0;
      if (this.anim) this.anim.cancel();
      if (this.svg && this.svg.parentNode) this.svg.parentNode.removeChild(this.svg);
      this.svg = null;
      this.ellipse = null;
      this.anim = null;
      this.playing = false;
    },

    play() {
      if (!this.ellipse || this.playing) return;
      if (REDUCED_MOTION) {
        this.setOffset(0);
        return;
      }
      this.playing = true;
      const self = this;

      const drawIn = () => {
        self.anim = tween({
          duration: 2000,
          ease: easeInOutCubic,
          update: (v) => self.setOffset(self.length * (1 - v)),
          complete: () => {
            self.timers.push(setTimeout(() => {
              self.setMirror(true);
              self.anim = tween({
                duration: 2000,
                ease: easeInOutCubic,
                update: (v) => self.setOffset(self.length * v),
                complete: () => {
                  self.timers.push(setTimeout(() => {
                    self.setMirror(false);
                    drawIn();
                  }, 2000));
                }
              });
            }, 2000));
          }
        });
      };

      drawIn();
    },

    setOffset(value) {
      if (this.ellipse) this.ellipse.style.strokeDashoffset = String(value);
    },

    setMirror(mirrored) {
      if (this.svg) this.svg.style.transform = mirrored ? 'scaleX(-1)' : '';
    }
  };

  /* ------------------------------------------------------------------
     Menu — open/close plus pointer-direction mega-nav hover
     ------------------------------------------------------------------ */

  const Menu = {
    open: false,
    toggler: null,
    closeBtn: null,

    init() {
      this.toggler = $('#menu-toggler');
      this.closeBtn = $('#menu-close');

      if (this.toggler) {
        this.toggler.addEventListener('click', () => this.toggle());
      }
      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.toggle(false));
      }

      doc.addEventListener('keyup', (event) => {
        if (event.key === 'Escape' && this.open) this.toggle(false);
      });

      const links = $$('[data-menu-link]');
      links.forEach((link) => {
        link.addEventListener('mouseenter', (event) => this.handleEnter(link, event));
        link.addEventListener('mouseleave', () => this.handleLeave(link));
        link.addEventListener('focus', (event) => this.handleEnter(link, event));
        link.addEventListener('blur', () => this.handleLeave(link));

        link.addEventListener('click', (event) => {
          const hash = link.getAttribute('href');
          const target = hash && hash.length > 1 ? $(hash) : null;
          if (target) {
            event.preventDefault();
            this.toggle(false);
            setTimeout(() => {
              target.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
            }, 450);
          }
        });
      });
    },

    toggle(force) {
      this.open = typeof force === 'boolean' ? force : !this.open;
      root.classList.toggle('has-menu-opened', this.open);
      if (this.toggler) this.toggler.setAttribute('aria-expanded', String(this.open));
      const menu = $('#menu');
      if (menu) menu.setAttribute('aria-hidden', String(!this.open));
    },

    handleEnter(link, event) {
      if (!FINE_POINTER) return;
      const overlay = $('.c-menu_main-nav_overlay', link);
      if (!overlay) return;
      const rect = link.getBoundingClientRect();
      const fromTop = event.clientY < cursorPosition.y || event.clientY < rect.top + rect.height / 2;
      overlay.style.transition = 'none';
      overlay.style.transform = 'translate3d(0,' + (fromTop ? '-101' : '101') + '%,0)';
      void overlay.offsetHeight;
      overlay.style.transition = '';
      overlay.style.transform = 'translate3d(0,0,0)';
      link.dataset.exitDir = fromTop ? 'bottom' : 'top';
    },

    handleLeave(link) {
      if (!FINE_POINTER) return;
      const overlay = $('.c-menu_main-nav_overlay', link);
      if (!overlay) return;
      const dir = link.dataset.exitDir === 'top' ? '-101' : '101';
      overlay.style.transform = 'translate3d(0,' + dir + '%,0)';
    }
  };

  /* ------------------------------------------------------------------
     ScrollDirector — direction attribute, quicknav hide, back-to-top
     ------------------------------------------------------------------ */

  const ScrollDirector = {
    lastY: 0,

    init() {
      this.lastY = window.pageYOffset || 0;
      root.setAttribute('data-scroll-direction', 'down');

      window.addEventListener('scroll', () => this.onScroll(), { passive: true });

      const backTop = $('#back-top');
      if (backTop) {
        backTop.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
        });
      }

      $$('.js-noop').forEach((anchor) => {
        anchor.addEventListener('click', (event) => event.preventDefault());
      });

      this.onScroll();
    },

    onScroll() {
      const y = window.pageYOffset || 0;
      root.setAttribute('data-scroll-direction', y > this.lastY ? 'down' : 'up');
      root.classList.toggle('hide-quicknav', y > 200);
      this.lastY = y;
    }
  };

  /* ------------------------------------------------------------------
     Frame loop & lifecycle
     ------------------------------------------------------------------ */

  function frame(ts) {
    const paused = root.classList.contains('has-menu-opened');
    if (!paused && !doc.hidden) {
      HeroFilm.paint(ts / 1000);
      Monitor.draw();
    }
    requestAnimationFrame(frame);
  }

  let resizeTimer = 0;

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      HeroFilm.resize();
      Monitor.resize();
      if (root.classList.contains('is-ready')) {
        Circle.build();
        Circle.setOffset(REDUCED_MOTION ? 0 : Circle.length);
      }
    }, 150);
  }

  let loadedDone = false;

  function setLoaded() {
    if (loadedDone) return;
    loadedDone = true;
    root.classList.remove('is-loading');
    doc.body.classList.remove('is-loading');
    root.classList.add('is-loaded');
    setTimeout(() => root.classList.add('is-ready'), 300);
    setTimeout(() => {
      Circle.build();
      Circle.play();
    }, 1050);
  }

  function boot() {
    Clock.init();
    HeroFilm.init();
    Monitor.init();
    Menu.init();
    ScrollDirector.init();

    window.addEventListener('resize', onResize, { passive: true });
    requestAnimationFrame(frame);
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', setLoaded);
  setTimeout(setLoaded, 2500);

})();
