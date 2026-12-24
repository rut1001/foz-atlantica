/* ============================================================
   Grid calibration
   ------------------------------------------------------------
   The camera is off-axis, so a floor line that sits on the slab
   at one end is wrong at the other. Every line therefore carries
   its own two endpoints and is dragged into place by eye — which
   is the only honest way to finish this, since no edge detector
   gets all five right through the sun flare on the left.

   Output is the two arrays the generator needs. Nothing here
   writes to the site.
   ============================================================ */
(function () {
  'use strict';

  var W = 2688, H = 1520;

  /* What is live now, so the tool opens on it rather than on nothing.
     floors: one entry per line, [yLeft, yRight] at xL and xR.
     piers:  x of each vertical, nine of them for eight bays.
     These were set by hand in this very page; there is no slope constant any
     more, because one shared slope forces equal floor heights at both ends and
     a perspective view does not have that. */
  var LIVE = {
    xL: 375,
    xR: 2395,
    floors: [[399,247], [538,422], [670,574], [807,756], [943,915], [1092,1078]],
    piers: [375, 528, 753, 990, 1240, 1504, 1784, 2080, 2395]
  };

  function liveState() {
    return { xL: LIVE.xL, xR: LIVE.xR,
             floors: LIVE.floors.map(function (f) { return f.slice(); }),
             piers: LIVE.piers.slice() };
  }

  var S = liveState();

  var svg      = document.getElementById('plate');
  var photo    = document.getElementById('photo');
  var gCells   = document.getElementById('cells');
  var gLines   = document.getElementById('lines');
  var gHandles = document.getElementById('handles');
  var out      = document.getElementById('out');
  var said     = document.getElementById('said');
  var NS = 'http://www.w3.org/2000/svg';

  photo.setAttribute('href', '../assets/facade/facade.jpg?v=1');

  /* y of floor line i at any x, from its own two endpoints */
  function yOf(i, x) {
    var f = S.floors[i];
    var t = (x - S.xL) / (S.xR - S.xL);
    return f[0] + (f[1] - f[0]) * t;
  }

  function mk(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* ── draw ──────────────────────────────────────────────── */

  function draw() {
    gCells.textContent = '';
    gLines.textContent = '';
    gHandles.textContent = '';

    var showCells  = document.getElementById('showCells').checked;
    var showLabels = document.getElementById('showLabels').checked;

    if (showCells) {
      for (var f = 0; f < S.floors.length - 1; f++) {
        for (var p = 0; p < S.piers.length - 1; p++) {
          var x0 = S.piers[p], x1 = S.piers[p + 1];
          var pts = [[x0, yOf(f, x0)], [x1, yOf(f, x1)],
                     [x1, yOf(f + 1, x1)], [x0, yOf(f + 1, x0)]]
                    .map(function (q) { return q[0].toFixed(0) + ',' + q[1].toFixed(0); }).join(' ');
          gCells.appendChild(mk('polygon', { points: pts, class: 'cell' + ((f + p) % 2 ? ' alt' : '') }));
          if (showLabels) {
            var t = mk('text', { x: ((x0 + x1) / 2).toFixed(0),
                                 y: ((yOf(f, (x0 + x1) / 2) + yOf(f + 1, (x0 + x1) / 2)) / 2 + 11).toFixed(0),
                                 class: 'clabel', 'text-anchor': 'middle' });
            t.textContent = (S.floors.length - 1 - f) + '·' + (p + 1);
            gCells.appendChild(t);
          }
        }
      }
    }

    S.floors.forEach(function (f, i) {
      gLines.appendChild(mk('line', { x1: S.xL, y1: f[0], x2: S.xR, y2: f[1], class: 'fline' }));
    });
    S.piers.forEach(function (x) {
      gLines.appendChild(mk('line', { x1: x, y1: yOf(0, x), x2: x, y2: yOf(S.floors.length - 1, x), class: 'pline' }));
    });

    /* handles: two per floor line, one per pier */
    S.floors.forEach(function (f, i) {
      handle('floor', i, 0, S.xL, f[0], 'Floor line ' + (S.floors.length - 1 - i === 0 ? 'ground' : i) + ', left end');
      handle('floor', i, 1, S.xR, f[1], 'Floor line ' + i + ', right end');
    });
    S.piers.forEach(function (x, i) {
      handle('pier', i, 0, x, yOf(S.floors.length - 1, x) + 60, 'Bay line ' + (i + 1));
    });

    syncInputs();
    writeOut();
  }

  function handle(kind, i, end, cx, cy, label) {
    var g = mk('g', { class: 'h' + (kind === 'pier' ? ' pier' : ''), tabindex: '0',
                      role: 'slider', 'aria-label': label });
    g.appendChild(mk('circle', { cx: cx, cy: cy, r: 30 }));
    g.dataset.kind = kind; g.dataset.i = i; g.dataset.end = end;
    gHandles.appendChild(g);
  }

  /* ── dragging ──────────────────────────────────────────── */

  function toSvg(evt) {
    var r = svg.getBoundingClientRect();
    return { x: (evt.clientX - r.left) / r.width * W,
             y: (evt.clientY - r.top) / r.height * H };
  }

  var drag = null;

  svg.addEventListener('pointerdown', function (e) {
    var g = e.target.closest && e.target.closest('.h');
    if (!g) return;
    e.preventDefault();
    drag = g;
    g.classList.add('dragging');
    g.focus();
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var p = toSvg(e);
    apply(drag, p);
    draw();
    /* the node was replaced by draw(), so pick the matching one up again */
    drag = [...gHandles.children].find(function (n) {
      return n.dataset.kind === drag.dataset.kind && n.dataset.i === drag.dataset.i &&
             n.dataset.end === drag.dataset.end;
    }) || drag;
    drag.classList.add('dragging', 'on');
  });

  function stop(e) {
    if (!drag) return;
    drag.classList.remove('dragging');
    drag = null;
    if (e && e.pointerId != null && svg.hasPointerCapture(e.pointerId)) svg.releasePointerCapture(e.pointerId);
  }
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);

  function apply(g, p) {
    var i = +g.dataset.i;
    if (g.dataset.kind === 'floor') {
      S.floors[i][+g.dataset.end] = Math.max(0, Math.min(H, Math.round(p.y)));
    } else {
      S.piers[i] = Math.max(0, Math.min(W, Math.round(p.x)));
      S.piers.sort(function (a, b) { return a - b; });
      S.xL = S.piers[0];
      S.xR = S.piers[S.piers.length - 1];
    }
  }

  /* arrows nudge, so a line can be placed exactly without a steady hand */
  gHandles.addEventListener('keydown', function (e) {
    var g = e.target.closest('.h');
    if (!g) return;
    var step = e.shiftKey ? 10 : 1, i = +g.dataset.i, moved = false;
    if (g.dataset.kind === 'floor') {
      if (e.key === 'ArrowUp')   { S.floors[i][+g.dataset.end] -= step; moved = true; }
      if (e.key === 'ArrowDown') { S.floors[i][+g.dataset.end] += step; moved = true; }
    } else {
      if (e.key === 'ArrowLeft')  { S.piers[i] -= step; moved = true; }
      if (e.key === 'ArrowRight') { S.piers[i] += step; moved = true; }
      if (moved) { S.piers.sort(function (a, b) { return a - b; });
                   S.xL = S.piers[0]; S.xR = S.piers[S.piers.length - 1]; }
    }
    if (!moved) return;
    e.preventDefault();
    var kind = g.dataset.kind, idx = g.dataset.i, end = g.dataset.end;
    draw();
    var again = [...gHandles.children].find(function (n) {
      return n.dataset.kind === kind && n.dataset.i === idx && n.dataset.end === end;
    });
    if (again) again.focus();
  });

  /* ── the number fields ─────────────────────────────────── */

  var floorList = document.getElementById('floorList');
  var pierList  = document.getElementById('pierList');

  function buildInputs() {
    floorList.textContent = '';
    S.floors.forEach(function (f, i) {
      var row = document.createElement('div'); row.className = 'rw';
      var b = document.createElement('b');
      b.textContent = i === S.floors.length - 1 ? 'ground' : 'top of ' + (S.floors.length - 1 - i);
      row.appendChild(b);
      [0, 1].forEach(function (end) {
        var inp = document.createElement('input');
        inp.type = 'number'; inp.value = f[end];
        inp.setAttribute('aria-label', 'Floor line ' + i + (end ? ' right' : ' left'));
        inp.addEventListener('input', function () {
          var v = parseInt(inp.value, 10);
          if (!isNaN(v)) { S.floors[i][end] = v; draw(); }
        });
        row.appendChild(inp);
      });
      floorList.appendChild(row);
    });

    pierList.textContent = '';
    S.piers.forEach(function (x, i) {
      var row = document.createElement('div'); row.className = 'rw';
      var b = document.createElement('b'); b.textContent = 'line ' + (i + 1);
      row.appendChild(b);
      var inp = document.createElement('input');
      inp.type = 'number'; inp.value = x;
      inp.setAttribute('aria-label', 'Bay line ' + (i + 1));
      inp.addEventListener('input', function () {
        var v = parseInt(inp.value, 10);
        if (!isNaN(v)) { S.piers[i] = v; S.xL = Math.min.apply(null, S.piers);
                         S.xR = Math.max.apply(null, S.piers); draw(); }
      });
      row.appendChild(inp);
      row.appendChild(document.createElement('span'));
      pierList.appendChild(row);
    });
  }

  function syncInputs() {
    var fi = floorList.querySelectorAll('input');
    S.floors.forEach(function (f, i) {
      if (fi[i * 2])     fi[i * 2].value = f[0];
      if (fi[i * 2 + 1]) fi[i * 2 + 1].value = f[1];
    });
    var pi = pierList.querySelectorAll('input');
    S.piers.forEach(function (x, i) { if (pi[i]) pi[i].value = x; });
  }

  function writeOut() {
    out.value = JSON.stringify({
      image: { w: W, h: H },
      xLeft: S.xL, xRight: S.xR,
      floors: S.floors,
      piers: S.piers
    }, null, 1);
  }

  /* ── buttons ───────────────────────────────────────────── */

  document.getElementById('addPier').addEventListener('click', function () {
    var n = S.piers.length;
    var gap = (S.piers[n - 1] - S.piers[n - 2]) || 200;
    S.piers.push(Math.min(W, S.piers[n - 1] + gap));
    S.xR = S.piers[S.piers.length - 1];
    buildInputs(); draw();
  });
  document.getElementById('delPier').addEventListener('click', function () {
    if (S.piers.length <= 2) return;
    S.piers.pop();
    S.xR = S.piers[S.piers.length - 1];
    buildInputs(); draw();
  });
  document.getElementById('showCells').addEventListener('change', draw);
  document.getElementById('showLabels').addEventListener('change', draw);

  document.getElementById('reset').addEventListener('click', function () {
    S = liveState(); buildInputs(); draw();
    said.textContent = 'Back to the numbers that are live.';
  });

  document.getElementById('copy').addEventListener('click', function () {
    out.select();
    navigator.clipboard.writeText(out.value).then(function () {
      said.textContent = 'Copied. Paste it into the chat.';
    }, function () {
      said.textContent = 'Could not reach the clipboard — select the box and copy by hand.';
    });
  });

  buildInputs();
  draw();
})();
