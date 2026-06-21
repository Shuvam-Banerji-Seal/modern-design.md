(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var menuOpen = false;
  var parallaxItems = [];
  var themedSections = [];
  var counted = new WeakSet();
  var cursorState = { x: 0, y: 0, tx: 0, ty: 0, seen: false };
  var cursorEl = null;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function buildArrowSvg(cls) {
    return '<svg class="arr ' + cls + '" viewBox="0 0 21 14" aria-hidden="true" focusable="false">' +
      '<path class="p1" d="M0 7h19"></path>' +
      '<path class="p2" d="M12 1l7 6"></path>' +
      '<path class="p3" d="M12 13l7-6"></path>' +
      '</svg>';
  }

  function primeArrowPaths(svg) {
    $$('path', svg).forEach(function (p) {
      var len = 40;
      try { len = Math.ceil(p.getTotalLength()) + 1; } catch (err) { len = 40; }
      p.style.setProperty('--len', String(len));
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = reduceMotion ? '0' : String(len);
    });
  }

  function buildArrows() {
    $$('[data-arrow]').forEach(function (host) {
      if ($('.arr-holder', host)) return;
      var holder = document.createElement('span');
      holder.className = 'arr-holder';
      holder.setAttribute('aria-hidden', 'true');
      holder.innerHTML = buildArrowSvg('arr-a') + buildArrowSvg('arr-b');
      host.appendChild(holder);
      $$('svg', holder).forEach(primeArrowPaths);
    });
    $$('[data-arrow-down]').forEach(function (host) {
      if ($('.arr-holder', host)) return;
      var holder = document.createElement('span');
      holder.className = 'arr-holder arr-down';
      holder.setAttribute('aria-hidden', 'true');
      holder.innerHTML = buildArrowSvg('arr-a');
      holder.style.transform = 'rotate(90deg)';
      host.appendChild(holder);
      $$('svg', holder).forEach(primeArrowPaths);
    });
  }

  function splitLettersInNode(node, out) {
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType === 3) {
        var parts = child.textContent.split('');
        parts.forEach(function (chr) {
          if (chr.trim() === '') {
            out.appendChild(document.createTextNode(chr));
          } else {
            var span = document.createElement('span');
            span.className = 'ch';
            span.textContent = chr;
            out.appendChild(span);
          }
        });
      } else if (child.nodeType === 1) {
        if (child.tagName === 'BR') {
          out.appendChild(document.createElement('br'));
          return;
        }
        var clone = child.cloneNode(false);
        out.appendChild(clone);
        splitLettersInNode(child, clone);
      }
    });
  }

  function splitLetters() {
    $$('[data-letter-split], .menu-link, .fn-link').forEach(function (el) {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = '1';
      el.classList.add('ls');
      if (el.classList.contains('menu-link') || el.classList.contains('fn-link')) {
        el.classList.add('ls-hover');
      }
      var frag = document.createDocumentFragment();
      splitLettersInNode(el, frag);
      el.innerHTML = '';
      el.appendChild(frag);
      var base = el.closest('.hero') ? 0.85 : 0;
      $$('.ch', el).forEach(function (ch) {
        ch.style.setProperty('--d', (base + rand(0, 0.28)).toFixed(3) + 's');
        ch.style.setProperty('--hd', rand(0, 0.25).toFixed(3) + 's');
      });
    });
  }

  function groupMultiline(el) {
    var section = el.closest('[data-animate]');
    if (section && section.classList.contains('is-active')) return;
    var words = el.textContent.trim().replace(/\s+/g, ' ').split(' ');
    el.innerHTML = words.map(function (w) {
      return '<span class="mw" style="display:inline-block">' + w + '</span>';
    }).join(' ');
    var spans = $$('.mw', el);
    var lines = [];
    var currentTop = null;
    var current = [];
    spans.forEach(function (sp) {
      var top = sp.offsetTop;
      if (currentTop === null || Math.abs(top - currentTop) < 4) {
        current.push(sp.textContent);
        if (currentTop === null) currentTop = top;
      } else {
        lines.push(current);
        current = [sp.textContent];
        currentTop = top;
      }
    });
    if (current.length) lines.push(current);
    el.innerHTML = lines.map(function (lineWords, i) {
      return '<span class="ml-line"><span class="ml-inner" style="--ld:' +
        (i * 0.15).toFixed(2) + 's">' + lineWords.join(' ') + '</span></span>';
    }).join(' ');
  }

  function setupMultiline() {
    $$('[data-multiline]').forEach(groupMultiline);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        $$('[data-multiline]').forEach(groupMultiline);
      });
    }
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    var start = performance.now();
    var dur = 1600;
    function tick(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function setupObserver() {
    var targets = $$('[data-animate]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('is-active'); });
      $$('[data-count]').forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-active');
        $$('[data-count]', entry.target).concat(
          entry.target.hasAttribute('data-count') ? [entry.target] : []
        ).forEach(function (c) {
          if (!counted.has(c)) {
            counted.add(c);
            countUp(c);
          }
        });
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  function setupParallax() {
    parallaxItems = $$('[data-parallax]').map(function (el) {
      return {
        el: el,
        holder: el.parentElement,
        ratio: parseFloat(el.getAttribute('data-ratio')) || 0.1
      };
    });
  }

  function frame() {
    var vh = window.innerHeight || 1;
    if (!reduceMotion) {
      parallaxItems.forEach(function (item) {
        if (!item.holder) return;
        var rect = item.holder.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        var offset = rect.top + rect.height / 2 - vh / 2;
        var ty = -offset * item.ratio * 0.5;
        item.el.style.transform = 'translate3d(0,' + ty.toFixed(2) + 'px,0)';
      });
    }
    if (cursorEl && cursorState.seen) {
      cursorState.x += (cursorState.tx - cursorState.x) * 0.12;
      cursorState.y += (cursorState.ty - cursorState.y) * 0.12;
      cursorEl.style.transform = 'translate3d(' + cursorState.x.toFixed(1) + 'px,' + cursorState.y.toFixed(1) + 'px,0)';
    }
    requestAnimationFrame(frame);
  }

  function setupThemeWatcher() {
    var header = $('#site-header');
    if (!header) return;
    themedSections = $$('[data-theme]');
    function checkTheme() {
      if (menuOpen) return;
      var probe = 44;
      var dark = false;
      for (var i = 0; i < themedSections.length; i++) {
        var rect = themedSections[i].getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          dark = themedSections[i].getAttribute('data-theme') === 'dark';
          break;
        }
      }
      header.classList.toggle('is-dark', dark);
    }
    window.addEventListener('scroll', function () {
      window.requestAnimationFrame(checkTheme);
    }, { passive: true });
    checkTheme();
  }

  function setupCursor() {
    cursorEl = $('.cursor');
    if (!cursorEl || !finePointer || reduceMotion) return;
    window.addEventListener('mousemove', function (e) {
      cursorState.tx = e.clientX;
      cursorState.ty = e.clientY;
      if (!cursorState.seen) {
        cursorState.x = e.clientX;
        cursorState.y = e.clientY;
        cursorState.seen = true;
      }
    }, { passive: true });
    window.addEventListener('mousedown', function () {
      cursorEl.classList.add('is-pressed');
    });
    window.addEventListener('mouseup', function () {
      cursorEl.classList.remove('is-pressed');
    });
    document.addEventListener('mouseover', function (e) {
      var host = e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (host) {
        var label = host.getAttribute('data-cursor-label') || '';
        $('.cursor-label', cursorEl).textContent = label;
        cursorEl.classList.add('is-on');
      }
    });
    document.addEventListener('mouseout', function (e) {
      var host = e.target.closest ? e.target.closest('[data-cursor]') : null;
      if (host && (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-cursor]'))) {
        cursorEl.classList.remove('is-on');
      }
    });
  }

  function setMenu(open) {
    menuOpen = open;
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    var burger = $('.burger');
    var menu = $('#menu');
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (menu) menu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  function setupMenu() {
    var burger = $('.burger');
    if (burger) {
      burger.addEventListener('click', function () { setMenu(!menuOpen); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen) setMenu(false);
    });
  }

  function setupAnchors() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      var target = $(hash);
      if (!target) return;
      e.preventDefault();
      if (menuOpen) setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });
  }

  function setupCurtain() {
    var curtain = $('.hero-curtain');
    if (curtain) {
      curtain.addEventListener('animationend', function () {
        curtain.style.display = 'none';
      });
    }
    window.setTimeout(function () {
      document.body.classList.add('is-ready');
    }, 160);
  }

  function setupPlayButton() {
    var play = $('.play');
    if (!play) return;
    play.addEventListener('click', function () {
      var label = $('.cursor-label', cursorEl);
      if (label) {
        label.textContent = 'Reel';
      }
    });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      $$('[data-multiline]').forEach(groupMultiline);
    }, 220);
  });

  function init() {
    buildArrows();
    splitLetters();
    setupMultiline();
    setupObserver();
    setupParallax();
    setupThemeWatcher();
    setupCursor();
    setupMenu();
    setupAnchors();
    setupCurtain();
    setupPlayButton();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
