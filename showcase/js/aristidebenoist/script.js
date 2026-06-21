/* ============================================================
   Aristide Benoist — recreation engine
   Hand-rolled, library-light faithful rebuild per design.md:
   - single fixed app shell, WebGL curved-quads underneath DOM overlay
   - frame-rate-independent damping (R.Damp style)
   - per-letter L/k/T pipeline approximated with masked CSS transforms
   - modes: out (home slider) / w (work detail) / a (about overlay)
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 0. tiny helpers ---------------- */
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  /* R.Damp: frame-rate independent exponential approach */
  var damp = function (cur, targ, ease, dt60) {
    return lerp(cur, targ, 1 - Math.exp(Math.log(1 - ease) * dt60));
  };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };
  var pad3 = function (n) { return String(n).padStart(3, '0'); };
  var hexToRgb = function (hex) {
    var h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16)
    ];
  };
  var rgbCss = function (c) {
    return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')';
  };
  var mulberry32 = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  var qs = function (s, root) { return (root || document).querySelector(s); };
  var qsa = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };

  /* ---------------- 1. project data ---------------- */
  /* colours verbatim from design.md §Visual Language; copy paraphrased */
  var PROJECTS = [
    { s: 'house-of-gucci',    l1: 'house of',     l2: 'gucci',       a: '#CC9933', b: '#FFFFFF', m: 1.00 },
    { s: 'paul-et-henriette', l1: 'paul et',      l2: 'henriette',   a: '#1E1E1E', b: '#BEBEBE', m: 1.00 },
    { s: 'canals',            l1: 'ca',           l2: 'nals',        a: '#FFF1CE', b: '#DE4C3F', m: 1.00 },
    { s: 'jacques-marie-mage',l1: 'jacques marie',l2: 'mage',        a: '#1E1E1E', b: '#E7E6E3', m: 1.00 },
    { s: 'mank',              l1: 'ma',           l2: 'nk',          a: '#D9D9D9', b: '#0A0A0A', m: 0.75 },
    { s: 'waka-waka-1',       l1: 'waka waka',    l2: 'one',         a: '#2A2A2A', b: '#D5D5D5', m: 1.00 },
    { s: 'capsulin',          l1: 'cap',          l2: 'sulin',       a: '#F0F0F0', b: '#080911', m: 0.75 },
    { s: 'design-embraced',   l1: 'design',       l2: 'embraced',    a: '#D99299', b: '#595E63', m: 1.00 },
    { s: 'new-company',       l1: 'new',          l2: 'company',     a: '#E0C8A4', b: '#898270', m: 0.75 },
    { s: 'tm',                l1: 't',            l2: 'm',           a: '#DA452F', b: '#0C0C0C', m: 0.75 },
    { s: 'waka-waka-2',       l1: 'waka waka',    l2: 'two',         a: '#F6F0E2', b: '#85817D', m: 1.00 },
    { s: 'stuuudio',          l1: 'stuu',         l2: 'udio',        a: '#BD998F', b: '#FEF8F6', m: 0.75 },
    { s: 'dribbble',          l1: 'drib',         l2: 'bble',        a: '#FEA8B1', b: '#1D1C22', m: 0.75 },
    { s: 'folio-v4',          l1: 'folio',        l2: 'v4',          a: '#070707', b: '#F5EFDF', m: 0.75 },
    { s: 'crsa',              l1: 'cr',           l2: 'sa',          a: '#1C2134', b: '#DFE9F3', m: 1.00 },
    { s: 'marry-monday',      l1: 'marry',        l2: 'monday',      a: '#55729C', b: '#EDE8DE', m: 1.00 },
    { s: 'rappi-pay',         l1: 'rappi',        l2: 'pay',         a: '#E9786A', b: '#222223', m: 1.00 },
    { s: 'monfrini',          l1: 'mon',          l2: 'frini',       a: '#00A8A9', b: '#DBE6E2', m: 0.75 },
    { s: 'shallou',           l1: 'all your',     l2: 'days',        a: '#53BB89', b: '#D3D0C7', m: 1.00 },
    { s: 'benjamin-guedj',    l1: 'benjamin',     l2: 'guedj',       a: '#1E1F28', b: '#B99E94', m: 1.00 },
    { s: 'everest',           l1: 'eve',          l2: 'rest',        a: '#AE75E6', b: '#E0E7EF', m: 1.00 },
    { s: 'make-reign',        l1: 'make',         l2: 'reign',       a: '#F04333', b: '#454545', m: 1.00 },
    { s: 'guillaume-belveze', l1: 'guillaume',    l2: 'belveze',     a: '#E3CBB5', b: '#778379', m: 1.00 },
    { s: 'epicurrence-8',     l1: 'epicurrence',  l2: 'eight',       a: '#321D44', b: '#ECDCE9', m: 1.00 },
    { s: 'folio-v1',          l1: 'folio',        l2: 'v1',          a: '#C7836C', b: '#DFE0E4', m: 0.75 },
    { s: 'ben-mingo',         l1: 'ben',          l2: 'mingo',       a: '#E8E7C8', b: '#8BA3A7', m: 1.00 },
    { s: 'digital-asset',     l1: 'digital',      l2: 'asset',       a: '#D2DCF2', b: '#32447F', m: 1.00 },
    { s: 'jenny-johannesson', l1: 'jenny',        l2: 'johannesson', a: '#FF71CB', b: '#E9F1F4', m: 1.00 },
    { s: 'bear-grylls',       l1: 'bear',         l2: 'grylls',      a: '#D4C3A5', b: '#515443', m: 1.00 },
    { s: 'epicurrence-6',     l1: 'epicurrence',  l2: 'six',         a: '#734130', b: '#ADADAB', m: 1.00 }
  ];
  var N = PROJECTS.length;

  var MONTHS = ['JANUARY', 'MARCH', 'MAY', 'JULY', 'SEPTEMBER', 'NOVEMBER'];
  var TYPES = ['PROMOTIONAL', 'PORTFOLIO', 'CAMPAIGN', 'EDITORIAL', 'E-COMMERCE'];
  var ROLES = ['WEBGL & MOTION', 'CREATIVE DEVELOPMENT', 'FRONT-END BUILD',
               'DESIGN ENGINEERING', 'INTERACTION & CODE'];
  var CLIENTS = ['STUDIO NORTH', 'ARCHIVE PRESS', 'FIELD RECORDS', 'MONO AGENCY',
                 'HALCYON FILMS', 'PAPER & CO', 'ATLAS LABS', 'COMMON WORKS',
                 'ORBIT MEDIA', 'GALLERY ROW'];
  var PROSE_A = [
    'A STUDY IN MOTION, TYPE AND REAL-TIME MATERIAL..',
    'BUILT AS ONE CONTINUOUS CANVAS WITH CUSTOM SHADERS..',
    'AN EDITORIAL LAYOUT PUSHED THROUGH A GAME ENGINE..',
    'SCROLL-BORN KINETICS WITH HAND-WRITTEN PHYSICS..'
  ];
  var PROSE_B = [
    'SHIPPED AS A SINGLE-PAGE EXPERIMENT IN RESTRAINT..',
    'EVERY LETTER POSITIONED BY A COMPUTED PIPELINE..',
    'COLOUR CARRIES THE NARRATIVE BETWEEN SECTIONS..',
    'PERFORMANCE BUDGET HELD AT SIXTY FRAMES PER SECOND..'
  ];

  function meta(i) {
    return {
      completed: MONTHS[i % MONTHS.length] + ' ' + (2020 + (i % 6)),
      type: TYPES[i % TYPES.length],
      role: ROLES[i % ROLES.length],
      client: CLIENTS[(i * 3) % CLIENTS.length],
      p1: PROSE_A[i % PROSE_A.length],
      p2: PROSE_B[(i * 3 + 1) % PROSE_B.length]
    };
  }

  var MEDIA_L = [7, 8, 7, 7, 8, 8, 6, 6, 7, 7, 7, 8, 7, 7, 5, 8, 5, 7, 8, 6,
                 7, 7, 6, 7, 6, 6, 8, 8, 8, 8];

  /* ---------------- 2. dom refs ---------------- */
  var docEl = document.documentElement;
  var body = document.body;
  var loadWrap = qs('#load');
  var ldDigits = qsa('#load .ld-d');
  var canvas = qs('#gl');
  var hero = qs('#hero');
  var listWrap = qs('#li');
  var btnP = qs('#p');
  var ptLabel = qs('#p-t .pt-w > span');
  var btnV = qs('#v');
  var workSec = qs('#work');
  var wTitle = qs('#w-title');
  var wCount = qs('#w-count');
  var wFrame = qs('#w-l');
  var wRail = qs('#w-s-w');
  var wNext = qs('#w-a');
  var aboutSec = qs('#about');
  var nav = qs('#nav');
  var navAbout = qs('#n1-0');
  var navClose = qs('#n1-1');

  var HAS_GSAP = typeof window.gsap !== 'undefined';
  var REDUCED = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 3. build slides ---------------- */
  function splitLetters(text) {
    var frag = document.createDocumentFragment();
    Array.from(text).forEach(function (ch) {
      var outer = el('div', 'lt');
      outer.appendChild(el('div', null, ch === ' ' ? '&nbsp;' : ch));
      frag.appendChild(outer);
    });
    return frag;
  }

  function buildSlides() {
    PROJECTS.forEach(function (p, i) {
      var m = meta(i);
      var li = el('li');
      li.dataset.slug = p.s;
      li.dataset.index = String(i);

      /* paginator */
      var pgn = el('div', 'pgn');
      var roll = el('span', 'pgn-roll');
      var pa = el('span', 'pgn-a', pad2(i + 1));
      var pb = el('span', 'pgn-b', pad2(i + 1));
      roll.appendChild(pa); roll.appendChild(pb);
      pgn.appendChild(roll);
      pgn.appendChild(el('span', 'pgn-total', '/ ' + N));

      /* titles */
      var tt = el('div', 't tt');
      tt.appendChild(splitLetters(p.l1));
      var tb = el('div', 't tb');
      tb.appendChild(splitLetters(p.l2));

      /* info table */
      var il = el('div', 'i-l');
      [['A', 'COMPLETED', m.completed],
       ['B', 'TYPE', m.type],
       ['C', 'ROLE', m.role],
       ['D', 'CLIENT', m.client]].forEach(function (row, r) {
        var rowEl = el('div');
        row.forEach(function (cellText, c) {
          var cell = el('div');
          var span = el('span', 'cell-in', cellText);
          span.style.transitionDelay = (REDUCED ? 0 : r * 70 + c * 40) + 'ms';
          cell.appendChild(span);
          rowEl.appendChild(cell);
        });
        il.appendChild(rowEl);
      });

      /* info prose */
      var ir = el('div', 'i-r');
      [m.p1, m.p2].forEach(function (lineTxt, r) {
        var wrap = el('div');
        var span = el('span', 'cell-in', lineTxt);
        span.style.transitionDelay = (REDUCED ? 0 : r * 90) + 'ms';
        wrap.appendChild(span);
        ir.appendChild(wrap);
      });

      /* explore CTA */
      var cta = el('a', 'e clickable');
      cta.href = '#';
      cta.setAttribute('aria-label', 'Explore ' + p.s);
      var eT = el('span', 'e-t');
      eT.innerHTML = '<span class="pt-w"><span>EXPLORE</span></span>';
      var eL = el('span', 'e-l');
      var eS = el('span', 'e-s');
      eS.innerHTML =
        '<svg viewBox="0 0 14 14" aria-hidden="true">' +
        '<polygon points="7,11.042 6.08,11.042 6.08,7.889 2.958,7.889 2.958,6.096 ' +
        '6.08,6.096 6.08,2.958 7.921,2.958 7.921,6.096 11.042,6.096 11.042,7.889 ' +
        '7.921,7.889 7.921,11.042"></polygon></svg>';

      li.appendChild(pgn);
      li.appendChild(tt);
      li.appendChild(tb);
      li.appendChild(il);
      li.appendChild(ir);
      cta.appendChild(eT); cta.appendChild(eL); cta.appendChild(eS);
      li.appendChild(cta);

      cta.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (suppressClick) return;
        openWork(i);
      });

      listWrap.appendChild(li);
    });
  }

  /* ---------------- 4. colour state ---------------- */
  var colBgCur = hexToRgb('#141414'), colBgTarg = colBgCur.slice();
  var colAcCur = hexToRgb('#BAC4B8'), colAcTarg = colAcCur.slice();
  var BG_DARK = hexToRgb('#141414');

  function setColourTargets(i) {
    colAcTarg = hexToRgb(PROJECTS[i].a);
    colBgTarg = hexToRgb(PROJECTS[i].b);
  }

  /* ---------------- 5. webgl engine ---------------- */
  var gl = null, glOK = false, prog = null, uni = {}, texReady = [], textures = [];
  var ctx2d = null;
  var artCanvases = [];
  var camDist = 1000, fov = 45 * Math.PI / 180;
  var projMat, viewMat, worldH = 1, worldW = 1, planeW = 1, planeH = 1, gapX = 1;
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);

  var VERT = [
    'precision highp float;',
    'attribute vec2 aPos;',
    'attribute vec2 aUv;',
    'varying vec2 vUv;',
    'varying float vEdge;',
    'uniform mat4 uProj;',
    'uniform mat4 uMV;',
    'uniform float uCurve;',
    'uniform float uThresh;',
    'float bend(float m){ return m<.5 ? 2.*m*m : -1.+(4.-2.*m)*m; }',
    'void main(){',
    '  vec4 p = uMV * vec4(aPos, 0., 1.);',
    '  float z = 0.;',
    '  float dist = abs(p.x);',
    '  if(dist < uThresh){ z = (uThresh - bend(dist/uThresh)*uThresh) * uCurve; }',
    '  gl_Position = uProj * vec4(p.xy, p.z + z, p.w);',
    '  vUv = aUv;',
    '  vEdge = min(z*.005, .7);',
    '}'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'varying float vEdge;',
    'varying vec2 vUv;',
    'uniform sampler2D uTex;',
    'uniform int uHasTex;',
    'uniform float uOpacity;',
    'uniform vec3 uTint;',
    'uniform float uMultiply;',
    'void main(){',
    '  vec4 tint = vec4(uTint.r, uTint.g, uTint.b, 1.);',
    '  vec4 col = tint;',
    '  if(uHasTex == 1){',
    '    vec4 s = texture2D(uTex, vUv);',
    '    float lum = (s.r+s.g+s.b)/3.;',
    '    col = mix(vec4(vec3(lum), .4), s, vEdge + uOpacity);',
    '    col = mix(col, min(col*tint*2., vec4(1.)), uMultiply);',
    '  }',
    '  gl_FragColor = vec4(col.rgb, col.a*uOpacity);',
    '}'
  ].join('\n');

  function mPerspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }
  function mMul(a, b) {
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) {
      for (var r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] +
                       a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }
  function mTrans(x, y, z) {
    var m = new Float32Array(16);
    m[0] = m[5] = m[10] = m[15] = 1;
    m[12] = x; m[13] = y; m[14] = z;
    return m;
  }
  function mRotY(a) {
    var c = Math.cos(a), s = Math.sin(a);
    return new Float32Array([
      c, 0, s, 0,
      0, 1, 0, 0,
      -s, 0, c, 0,
      0, 0, 0, 1
    ]);
  }

  function initGL() {
    try {
      gl = canvas.getContext('webgl', { antialias: true, alpha: true }) ||
           canvas.getContext('experimental-webgl', { antialias: true, alpha: true });
    } catch (e) { gl = null; }
    if (!gl) return;

    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT);
    var fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    ['uProj', 'uMV', 'uCurve', 'uThresh', 'uTex', 'uHasTex',
     'uOpacity', 'uTint', 'uMultiply'].forEach(function (n) {
      uni[n] = gl.getUniformLocation(prog, n);
    });

    /* plane grid — 20 x 2 subdivisions, TRIANGLE_STRIP indices */
    var COLS = 21, ROWS = 3;
    var pos = new Float32Array(COLS * ROWS * 2);
    var uv = new Float32Array(COLS * ROWS * 2);
    var idx = [];
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var k = r * COLS + c;
        pos[k * 2] = c / (COLS - 1) - 0.5;
        pos[k * 2 + 1] = 0.5 - r / (ROWS - 1);
        uv[k * 2] = c / (COLS - 1);
        uv[k * 2 + 1] = r / (ROWS - 1);
      }
    }
    for (var rr = 0; rr < ROWS - 1; rr++) {
      for (var cc = 0; cc < COLS - 1; cc++) {
        var a = rr * COLS + cc;
        var b = (rr + 1) * COLS + cc;
        idx.push(a, b, a + 1);
        idx.push(a + 1, b, b + 1);
      }
    }
    idxCount = idx.length;

    var posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
    var aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    var uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    var aUv = gl.getAttribLocation(prog, 'aUv');
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

    var idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);

    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA,
                         gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1i(uni.uTex, 0);
    gl.activeTexture(gl.TEXTURE0);
    /* canvas art already carries each project's palette — tint stays
       neutral so the per-project multiply is a passthrough */
    gl.uniform3f(uni.uTint, 1, 1, 1);

    glOK = true;
  }

  /* procedural texture — seeded generative art per project */
  function makeArt(seed, p, size) {
    var cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    var ctx = cv.getContext('2d');
    var rnd = mulberry32(seed * 7919 + 13);
    var ac = hexToRgb(p.a), bc = hexToRgb(p.b);
    var lum = (bc[0] + bc[1] + bc[2]) / 765;

    ctx.fillStyle = rgbCss(bc);
    ctx.fillRect(0, 0, size, size);

    /* soft radial blob */
    var bx = size * (0.25 + rnd() * 0.5);
    var by = size * (0.25 + rnd() * 0.5);
    var rad = size * (0.28 + rnd() * 0.24);
    var grad = ctx.createRadialGradient(bx, by, 0, bx, by, rad);
    grad.addColorStop(0, 'rgba(' + ac.join(',') + ',0.95)');
    grad.addColorStop(1, 'rgba(' + ac.join(',') + ',0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    /* concentric rings */
    ctx.strokeStyle = 'rgba(' + ac.join(',') + ',' + (lum > 0.5 ? 0.35 : 0.5) + ')';
    var cx = size * rnd(), cy = size * rnd();
    for (var i = 1; i <= 5; i++) {
      ctx.lineWidth = 1 + rnd() * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, i * size * 0.06 + rnd() * 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    /* diagonal stripes */
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(rnd() * Math.PI);
    ctx.fillStyle = lum > 0.5 ? 'rgba(20,20,20,0.08)' : 'rgba(255,255,255,0.06)';
    for (var sx = -size; sx < size; sx += 26 + rnd() * 26) {
      ctx.fillRect(sx, -size, 6 + rnd() * 10, size * 2);
    }
    ctx.restore();

    /* speckles */
    for (var d = 0; d < 140; d++) {
      var dx = rnd() * size, dy = rnd() * size, dr = rnd() * 2.2;
      ctx.fillStyle = rnd() > 0.5
        ? 'rgba(' + ac.join(',') + ',0.5)'
        : (lum > 0.5 ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.25)');
      ctx.beginPath();
      ctx.arc(dx, dy, dr, 0, Math.PI * 2);
      ctx.fill();
    }

    /* vignette */
    var vg = ctx.createRadialGradient(size / 2, size / 2, size * 0.42,
                                      size / 2, size / 2, size * 0.74);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, lum > 0.5 ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.4)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, size, size);

    return cv;
  }

  function makeTexture(i) {
    if (!glOK || textures[i]) return;
    var t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    var img = artCanvases[i];
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    textures[i] = t;
    texReady[i] = true;
  }

  function resizeGL() {
    /* geometry is computed regardless of GL availability — the scroll
       maths and the 2d fallback both depend on it */
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
    if (glOK) gl.viewport(0, 0, canvas.width, canvas.height);
    projMat = mPerspective(fov, w / h, 1, 2000);
    viewMat = mTrans(0, 0, -camDist);
    worldH = 2 * camDist * Math.tan(fov / 2);
    worldW = worldH * (w / h);
    planeW = worldW * 0.62;
    planeH = worldH * 0.62;
    gapX = planeW * 1.25;
    /* scale unit plane geometry to plane size via model matrix */
    scaleMat = new Float32Array([
      planeW, 0, 0, 0,
      0, planeH, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ]);
    if (!glOK && !ctx2d) {
      try { ctx2d = canvas.getContext('2d'); } catch (e2d) { ctx2d = null; }
    }
  }
  var scaleMat = new Float32Array(16);

  function draw2D() {
    ctx2d.setTransform(1, 0, 0, 1, 0, 0);
    ctx2d.fillStyle = rgbCss(colBgCur);
    ctx2d.fillRect(0, 0, canvas.width, canvas.height);
    if (planeOp < 0.01 || !artCanvases[0]) return;

    var sx = canvas.width / worldW;
    var sy = canvas.height / worldH;
    var rotY = clamp(scroll.latency / gapX, -2, 2) *
               (scroll.isDown ? 0.10 : 0.055);
    var dw = planeW * sx;
    var dh = planeH * sy;

    for (var i = N - 1; i >= 0; i--) {
      var x = i * gapX - scroll.curr;
      if (Math.abs(x) > worldW * 0.75 + planeW * 0.5) continue;
      var cxp = canvas.width * 0.5 + x * sx;
      var cyp = canvas.height * 0.5;
      ctx2d.save();
      ctx2d.globalAlpha = planeOp;
      ctx2d.translate(cxp, cyp);
      ctx2d.rotate(rotY);
      /* curved-edge quad: elliptical clip fakes the vertex-shader bend */
      ctx2d.beginPath();
      var rx = dw / 2, ry = dh / 2, bend = Math.min(dw * 0.06, 26);
      ctx2d.moveTo(-rx + bend, -ry);
      ctx2d.lineTo(rx - bend, -ry);
      ctx2d.quadraticCurveTo(rx, -ry, rx, -ry + bend);
      ctx2d.lineTo(rx, ry - bend);
      ctx2d.quadraticCurveTo(rx, ry, rx - bend, ry);
      ctx2d.lineTo(-rx + bend, ry);
      ctx2d.quadraticCurveTo(-rx, ry, -rx, ry - bend);
      ctx2d.lineTo(-rx, -ry + bend);
      ctx2d.quadraticCurveTo(-rx, -ry, -rx + bend, -ry);
      ctx2d.closePath();
      ctx2d.clip();
      ctx2d.drawImage(artCanvases[i], -rx, -ry, dw, dh);
      ctx2d.restore();
    }
  }

  function drawGL(dt60) {
    /* shared state — colour wash + plane fade run on either renderer.
       the PAGE stays #141414 (spec); each quad carries its own
       project palette via the procedural texture */
    var bgTarget = BG_DARK;
    for (var ch = 0; ch < 3; ch++) {
      colBgCur[ch] = damp(colBgCur[ch], bgTarget[ch], 0.05, dt60);
    }
    var opTarget = mode === 'out' ? 1 : 0;
    planeOp = damp(planeOp, opTarget, 0.06, dt60);

    if (!glOK) {
      if (ctx2d) draw2D();
      return;
    }

    gl.clearColor(colBgCur[0] / 255, colBgCur[1] / 255, colBgCur[2] / 255, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    if (planeOp < 0.01) return;

    var curveG = mode === 'out' ? clamp(Math.abs(scroll.latency) / gapX * 1.4, 0, 1) : 0;
    var rotY = clamp(scroll.latency / gapX, -2, 2) *
               (scroll.isDown ? 0.10 : 0.055);

    gl.uniformMatrix4fv(uni.uProj, false, projMat);
    gl.uniform1f(uni.uCurve, curveG);
    gl.uniform1f(uni.uThresh, worldW * 0.45);
    gl.uniform1f(uni.uOpacity, planeOp);
    gl.uniform1f(uni.uMultiply, 1);

    var view = viewMat;
    for (var i = 0; i < N; i++) {
      var x = i * gapX - scroll.curr;
      if (Math.abs(x) > worldW * 0.75 + planeW * 0.5) continue;
      var model = mMul(mMul(mTrans(x, 0, 0), mRotY(rotY)), scaleMat);
      gl.uniformMatrix4fv(uni.uMV, false, mMul(view, model));
      gl.uniform1i(uni.uHasTex, texReady[i] ? 1 : 0);
      if (texReady[i]) {
        gl.bindTexture(gl.TEXTURE_2D, textures[i]);
        /* multiply strength per project against inverted tint */
        gl.uniform1f(uni.uMultiply, PROJECTS[i].m);
      }
      gl.drawElements(gl.TRIANGLES, idxCount, gl.UNSIGNED_SHORT, 0);
    }
  }
  var idxCount = 0, planeOp = 0;

  /* ---------------- 6. scroll state ---------------- */
  var scroll = { curr: 0, targ: 0, latency: 0, isDown: false, snapTimer: 0 };
  var mode = 'out';
  var activeIndex = -1;
  var suppressClick = false;
  var slides = [];

  function goIndex(i, instant) {
    i = clamp(i, 0, N - 1);
    scroll.targ = i * gapX;
    if (instant) scroll.curr = scroll.targ;
  }

  function setMode(m) {
    mode = m;
    body.classList.toggle('mode-out', m === 'out');
    body.classList.toggle('mode-w', m === 'w');
    body.classList.toggle('mode-a', m === 'a');
  }

  function switchTo(i) {
    if (i === activeIndex) return;
    var dir = i > activeIndex ? 1 : -1;
    var prev = slides[activeIndex];
    activeIndex = i;

    if (prev) hideLi(prev);
    showLi(slides[i], dir);

    setColourTargets(i);
    document.title = 'Aristide Benoist — ' +
      PROJECTS[i].s.replace(/-/g, ' ') + ' (Recreation)';
  }

  function showLi(li, dir) {
    if (!li) return;
    li.classList.add('on');
    qsa('.t', li).forEach(function (t, lineIdx) {
      var letters = qsa('.lt > div', t);
      letters.forEach(function (d, k) {
        d.style.transitionDuration = '';
        d.style.transitionDelay = (REDUCED ? 0 :
          lineIdx * 400 + k * 22) + 'ms';
      });
      void t.offsetWidth;
      t.classList.add('in');
    });
    qsa('.cell-in', li).forEach(function (c) {
      c.style.transitionDuration = '';
    });
    qs('.i-l', li).classList.add('on');
    qs('.i-r', li).classList.add('on');
    qs('a.e', li).classList.add('show');
    rollPgn(li, dir);
  }

  function hideLi(li) {
    li.classList.remove('on');
    qsa('.t', li).forEach(function (t) {
      qsa('.lt > div', t).forEach(function (d) {
        d.style.transitionDelay = '0ms';
        d.style.transitionDuration = REDUCED ? '1ms' : '500ms';
      });
      t.classList.remove('in');
    });
    qs('.i-l', li).classList.remove('on');
    qs('.i-r', li).classList.remove('on');
    qs('a.e', li).classList.remove('show');
  }

  function rollPgn(li, dir) {
    var a = qs('.pgn-a', li);
    var b = qs('.pgn-b', li);
    var next = pad2(activeIndex + 1);
    if (a.textContent === next) return;
    b.textContent = a.textContent;
    a.textContent = next;
    a.style.transition = 'none';
    b.style.transition = 'none';
    a.style.transform = 'translate3d(' + (dir > 0 ? 101 : -101) + '%,0,0)';
    b.style.transform = 'translate3d(0,0,0)';
    void a.offsetWidth;
    a.style.transition = '';
    b.style.transition = '';
    requestAnimationFrame(function () {
      a.style.transform = 'translate3d(0,0,0)';
      b.style.transform = 'translate3d(' + (dir > 0 ? -101 : 101) + '%,0,0)';
    });
  }

  /* ---------------- 7. input ---------------- */
  function bindInput() {
    /* wheel — horizontal intent first (deltaX), else vertical */
    window.addEventListener('wheel', function (e) {
      if (mode !== 'out') return;
      e.preventDefault();
      var delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      /* one notch (~120) ≈ 17% of a project gap; trackpad streams
          accumulate toward the next index, discrete wheels get there
          in a handful of ticks */
      scroll.targ = clamp(scroll.targ + delta * (gapX / 700), 0, gapX * (N - 1));
      clearTimeout(scroll.snapTimer);
      scroll.snapTimer = setTimeout(function () {
        goIndex(Math.round(scroll.targ / gapX));
      }, 160);
    }, { passive: false });

    /* drag / touch */
    var downX = 0, downTarg = 0;
    hero.addEventListener('pointerdown', function (e) {
      if (mode !== 'out') return;
      scroll.isDown = true;
      downX = e.clientX;
      downTarg = scroll.targ;
      suppressClick = false;
      hero.classList.add('dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!scroll.isDown || mode !== 'out') return;
      var dx = e.clientX - downX;
      if (Math.abs(dx) > 6) suppressClick = true;
      scroll.targ = clamp(downTarg - dx * 1.2 /
        Math.max(window.innerWidth / gapX, 1), 0, gapX * (N - 1));
    });
    window.addEventListener('pointerup', function () {
      if (!scroll.isDown) return;
      scroll.isDown = false;
      hero.classList.remove('dragging');
      if (mode === 'out') goIndex(Math.round(scroll.targ / gapX));
      setTimeout(function () { suppressClick = false; }, 80);
    });

    /* keyboard */
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (mode === 'w') closeWork();
        else if (mode === 'a') closeAbout();
        return;
      }
      if (mode !== 'out') return;
      if (e.key === 'ArrowRight') goIndex(activeIndex + 1);
      else if (e.key === 'ArrowLeft') goIndex(activeIndex - 1);
      else if (e.key === 'Home') goIndex(0);
      else if (e.key === 'End') goIndex(N - 1);
    });

    /* chrome buttons */
    btnP.addEventListener('click', function (e) {
      e.preventDefault();
      if (mode === 'w') closeWork();
      else if (mode === 'a') closeAbout();
    });
    navAbout.addEventListener('click', function (e) {
      e.preventDefault();
      if (mode !== 'a') openAbout();
    });
    navClose.addEventListener('click', function (e) {
      e.preventDefault();
      if (mode === 'a') closeAbout();
    });
    /* VISIT SITE is a plain external link (spec: points at twitter) */
    btnV.href = 'https://twitter.com/AristideBenoist';
    btnV.target = '_blank';
    btnV.rel = 'noopener';
    wNext.addEventListener('click', function () { cycleWork(1); });

    ['#n0'].forEach(function (sel) {
      qs(sel).addEventListener('click', function (e) {
        e.preventDefault();
        if (mode === 'w') closeWork();
        else if (mode === 'a') closeAbout();
        else goIndex(0);
      });
    });

    window.addEventListener('resize', function () {
      resizeGL();
      scroll.curr = clamp(scroll.curr, 0, gapX * (N - 1));
      scroll.targ = clamp(scroll.targ, 0, gapX * (N - 1));
    });
  }

  /* ---------------- 8. work mode ---------------- */
  var workBuilt = {}, workIndex = 0, workProject = 0;
  var workTimer = 0, aboutTimer = 0;

  function buildWork(i) {
    if (workBuilt[i]) return;
    workBuilt[i] = true;
    var p = PROJECTS[i];
    var count = MEDIA_L[i];

    qsa('.w-layer', wFrame).forEach(function (n) { n.remove(); });
    qsa('.w-s', wRail).forEach(function (n) { n.remove(); });

    var layers = [];
    var thumbs = [];
    for (var k = 0; k < count; k++) {
      var layer = el('div', 'w-layer');
      var img = el('img', 'w-l-img');
      img.alt = p.s + ' media ' + k;
      layer.appendChild(img);
      wFrame.appendChild(layer);
      layers.push({ layer: layer, img: img, made: false });

      var thumb = el('button', 'w-s');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', 'Show media ' + (k + 1));
      var tImg = el('img', 'w-s-img');
      tImg.alt = '';
      thumb.appendChild(tImg);
      thumb.addEventListener('click', function (kk) {
        return function () { showWork(kk); };
      }(k));
      wRail.appendChild(thumb);
      thumbs.push(thumb);
    }
    workBuilt[i] = { layers: layers, thumbs: thumbs, count: count };

    /* generate art + staggered decode reveals (R.Delay pattern) */
    var _loop = function (k) {
      setTimeout(function () {
        var big = makeArt(i * 31 + k * 7 + 3, p, 1024);
        var small = makeArt(i * 31 + k * 7 + 3, p, 256);
        var entry = workBuilt[i].layers[k];
        entry.img.src = big.toDataURL('image/jpeg', 0.82);
        workBuilt[i].thumbs[k].firstChild.src = small.toDataURL('image/jpeg', 0.8);
        var reveal = function (node) {
          node.onload = function () { node.classList.add('fx'); };
        };
        reveal(entry.img);
        reveal(workBuilt[i].thumbs[k].firstChild);
        /* safety net in case onload was swallowed by cache */
        setTimeout(function () {
          entry.img.classList.add('fx');
          workBuilt[i].thumbs[k].firstChild.classList.add('fx');
        }, 1200);
      }, REDUCED ? 0 : k * 90);
    };
    for (var k = 0; k < count; k++) _loop(k);
  }

  function showWork(k) {
    var w = workBuilt[workProject];
    if (!w || !w.layers[k]) return;
    workIndex = k;
    w.layers.forEach(function (L, idx) {
      L.layer.classList.toggle('cur', idx === k);
    });
    w.thumbs.forEach(function (T, idx) {
      T.classList.toggle('cur', idx === k);
    });
    wCount.textContent = pad2(k + 1) + ' / ' + pad2(w.count);
  }

  function cycleWork(dir) {
    var w = workBuilt[workProject];
    if (!w) return;
    showWork((workIndex + dir + w.count) % w.count);
  }

  function openWork(i) {
    if (mode === 'w') return;
    workProject = i;
    setMode('w');
    hideLi(slides[activeIndex]);
    ptLabel.textContent = 'CLOSE';
    wTitle.textContent = PROJECTS[i].l1 + ' ' + PROJECTS[i].l2;
    wFrame.style.background = PROJECTS[i].b;
    buildWork(i);
    clearTimeout(workTimer);
    workSec.hidden = false;
    wFrame.classList.remove('frame-in');
    void wFrame.offsetWidth;
    wFrame.classList.add('frame-in');
    requestAnimationFrame(function () {
      workSec.classList.add('open');
      showWork(0);
    });
    document.title = 'Aristide Benoist — ' + PROJECTS[i].s + ' (Recreation)';
  }

  function closeWork() {
    if (mode !== 'w') return;
    setMode('out');
    ptLabel.textContent = 'PROJECTS';
    workSec.classList.remove('open');
    workTimer = setTimeout(function () { workSec.hidden = true; }, 550);
    showLi(slides[activeIndex], 1);
    document.title = 'Aristide Benoist — Independent Developer (Recreation)';
  }

  /* ---------------- 9. about mode ---------------- */
  function openAbout() {
    if (mode === 'a') return;
    if (mode === 'w') {
      /* modes are exclusive — drop the work layer first */
      workSec.classList.remove('open');
      clearTimeout(workTimer);
      workTimer = setTimeout(function () { workSec.hidden = true; }, 550);
      ptLabel.textContent = 'CLOSE';
    } else {
      hideLi(slides[activeIndex]);
    }
    setMode('a');
    navAbout.hidden = true;
    navClose.hidden = false;
    nav.classList.add('a-mode');
    aboutSec.hidden = false;
    clearTimeout(aboutTimer);
    requestAnimationFrame(function () {
      aboutSec.classList.add('open');
    });
    document.title = 'Aristide Benoist — About (Recreation)';
  }

  function closeAbout() {
    if (mode !== 'a') return;
    setMode('out');
    ptLabel.textContent = 'PROJECTS';
    navAbout.hidden = false;
    navClose.hidden = true;
    nav.classList.remove('a-mode');
    aboutSec.classList.remove('open');
    aboutTimer = setTimeout(function () { aboutSec.hidden = true; }, 550);
    showLi(slides[activeIndex], 1);
    document.title = 'Aristide Benoist — Independent Developer (Recreation)';
  }

  /* ---------------- 10. loader ---------------- */
  function runLoader(done) {
    var step = REDUCED ? N : 0;
    var digitTimers = [];

    function paint(n) {
      var str = pad3(n);
      for (var c = 0; c < 3; c++) {
        (function (idx, chr) {
          var span = ldDigits[idx];
          if (!span || span.textContent === chr) return;
          clearTimeout(digitTimers[idx]);
          span.classList.remove('set');
          digitTimers[idx] = setTimeout(function () {
            span.textContent = chr;
            span.classList.add('set');
          }, 70);
        })(c, str[c]);
      }
    }

    if (REDUCED) {
      if (glOK) for (var ri = 0; ri < N; ri++) makeTexture(ri);
      paint(N);
      done();
      return;
    }

    var iv = setInterval(function () {
      step++;
      if (glOK && step <= N) makeTexture(step - 1);
      paint(step);
      if (step >= N) {
        clearInterval(iv);
        setTimeout(done, 350);
      }
    }, REDUCED ? 1 : 55);
  }

  /* ---------------- 11. master loop ---------------- */
  var lastT = 0, running = true;

  function loop(t) {
    requestAnimationFrame(loop);
    if (!running) return;
    var dt60 = clamp((t - lastT) / (1000 / 60), 0.1, 4);
    lastT = t;

    scroll.curr = damp(scroll.curr, scroll.targ, 0.07, dt60);
    scroll.latency = scroll.targ - scroll.curr;

    if (mode === 'out' && activeIndex >= 0) {
      var nearest = clamp(Math.round(scroll.curr / gapX), 0, N - 1);
      if (nearest !== activeIndex) switchTo(nearest);
    }

    /* colour channels → css custom properties (5% per-frame approach) */
    for (var ch = 0; ch < 3; ch++) {
      colAcCur[ch] = damp(colAcCur[ch], colAcTarg[ch], 0.05, dt60);
    }
    var acc = rgbCss(colAcCur);
    docEl.style.setProperty('--accent', acc);
    docEl.style.setProperty('--accent-bg', rgbCss(colBgCur));

    drawGL(dt60);
  }

  /* ---------------- 12. boot ---------------- */
  function boot() {
    buildSlides();
    slides = qsa('#li > li');

    /* sections rely on css visibility once js takes control */
    workSec.hidden = false;
    aboutSec.hidden = false;

    /* generative source art (also reused by work mode) */
    for (var i = 0; i < N; i++) {
      artCanvases[i] = makeArt(i, PROJECTS[i], 512);
    }

    initGL();
    resizeGL();   /* geometry + 2d fallback surface, GL or not */
    bindInput();

    requestAnimationFrame(loop);

    runLoader(function () {
      loadWrap.classList.add('done');
      body.classList.add('ready');
      nav.classList.add('in');
      goIndex(0, true);
      switchTo(0);
      if (HAS_GSAP && !REDUCED) {
        /* gsap drives the surface reveal; DOM transitions stay in css */
        window.gsap.fromTo(canvas, { opacity: 0 }, {
          opacity: 1, duration: 1.4, delay: 0.15, ease: 'expo.out'
        });
      }
    });

    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      lastT = performance.now();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
