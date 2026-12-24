/* ============================================================
   Foz Atlântica — one residence
   ------------------------------------------------------------
   Reads ?unit=3C and draws that residence from js/units.js.

   There is no floor plan drawn here on purpose. The four plans
   live once, on the residence page, and this page links to the
   right one. A second copy would be a second thing to keep in
   step, and plans are exactly the sort of thing that quietly
   stops matching.
   ============================================================ */
(function () {
  'use strict';

  var D = window.FA_UNITS;
  var shell = document.getElementById('shell');
  if (!D || !shell) { console.error('[Foz] units data or shell missing'); return; }

  var FILM = D.filmType;
  var euro = function (n) { return '€' + n.toLocaleString('en-GB'); };
  var STATUS = { available: 'Available', reserved: 'Reserved', sold: 'Sold' };

  var want = new URLSearchParams(location.search).get('unit') || '';
  var u = D.units.find(function (x) { return x.label.toLowerCase() === want.toLowerCase(); });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  if (!u) {
    var m = el('div', 'missing');
    m.appendChild(el('h1', null, 'No such residence'));
    m.appendChild(el('p', null, want
      ? 'There is no residence “' + want + '” in this release.'
      : 'No residence was named in the address.'));
    var back = el('a', 'btn-solid', 'See all twenty-eight');
    back.href = 'index.html#pick';
    m.appendChild(back);
    shell.textContent = '';
    shell.appendChild(m);
    return;
  }

  document.title = u.label + ' · ' + u.type + ' — Foz Atlântica';

  shell.textContent = '';

  var head = el('div', 'u-head');
  head.appendChild(el('h1', null, u.label));
  head.appendChild(el('span', 'tag ' + u.status, STATUS[u.status]));
  shell.appendChild(head);
  shell.appendChild(el('p', 'u-sub',
    u.type + ' · Floor ' + u.floor + ' of 5 · West facing'));

  var grid = el('div', 'u-grid');

  /* ── left: the facts ───────────────────────────────────── */
  var left = el('div');

  var ul = el('ul', 'u-facts');
  [['Interior', u.area + ' m²'],
   ['Terrace', u.outdoor + ' m²'],
   ['Bedrooms', String(u.beds)],
   ['Bathrooms', String(u.baths)],
   ['Floor', String(u.floor)],
   ['Aspect', 'West, over the Atlantic'],
   ['Parking', 'One bay, included']
  ].forEach(function (p) {
    var li = el('li');
    li.appendChild(el('span', null, p[0]));
    li.appendChild(el('b', null, p[1]));
    ul.appendChild(li);
  });
  left.appendChild(ul);

  if (u.status === 'available') {
    left.appendChild(el('p', 'u-price', euro(u.price)));
    left.appendChild(el('p', 'u-price-note',
      'Indicative and subject to availability at the time of reservation. ' +
      '10% on reservation · 20% on contract · 70% on completion.'));
  } else {
    /* Never a dead end: a taken residence names the nearest ones that are not. */
    var note = el('div', 'taken-note');
    note.appendChild(el('p', null,
      u.label + ' is ' + STATUS[u.status].toLowerCase() + '. The closest available ' +
      u.type + ' residences are:'));
    var similar = D.units.filter(function (o) {
      return o.status === 'available' && o.type === u.type;
    }).sort(function (a, b) {
      return Math.abs(a.floor - u.floor) - Math.abs(b.floor - u.floor);
    }).slice(0, 4);
    if (similar.length) {
      similar.forEach(function (o) {
        var a = el('a', null, o.label + ' · floor ' + o.floor + ' · ' + euro(o.price));
        a.href = (o.type === FILM
                  ? 'residence.html?unit=' + encodeURIComponent(o.label) + '&type=' + o.type
                  : 'unit.html?unit=' + encodeURIComponent(o.label));
        note.appendChild(a);
      });
    } else {
      note.appendChild(el('p', null, 'Every ' + u.type + ' in this release is taken.'));
    }
    left.appendChild(note);
  }

  var acts = el('div', 'u-actions');
  var enq = el('a', 'btn-solid', 'Register interest in ' + u.label);
  enq.href = 'residence.html?unit=' + encodeURIComponent(u.label) +
             '&type=' + u.type + '#enquire';
  acts.appendChild(enq);
  var plan = el('a', 'btn-ghost', 'See the ' + u.type + ' floor plan');
  plan.href = 'residence.html?type=' + encodeURIComponent(u.type) + '#plans';
  acts.appendChild(plan);
  left.appendChild(acts);

  grid.appendChild(left);

  /* ── right: where it sits, and the tour ────────────────── */
  var right = el('div');

  var where = el('section', 'u-side');
  where.appendChild(el('h2', null, 'Where it sits'));
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + D.image.w + ' ' + D.image.h);
  svg.setAttribute('class', 'u-mini');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label',
    'The building with ' + u.label + ' marked on floor ' + u.floor + '.');
  var im = document.createElementNS(NS, 'image');
  im.setAttribute('href', D.image.src + '?v=1');
  im.setAttribute('x', 0); im.setAttribute('y', 0);
  im.setAttribute('width', D.image.w); im.setAttribute('height', D.image.h);
  svg.appendChild(im);
  D.units.forEach(function (o) {
    var p = document.createElementNS(NS, 'polygon');
    p.setAttribute('points', o.shape.map(function (q) { return q.join(','); }).join(' '));
    p.setAttribute('class', o.id === u.id ? 'me' : 'other');
    svg.appendChild(p);
  });
  where.appendChild(svg);
  right.appendChild(where);

  var tour = el('section', 'u-side');
  tour.appendChild(el('h2', null, 'The filmed tour'));
  /* The film is a tour of one layout. Saying which one, on a page for a
     different layout, is the whole point of this paragraph. */
  tour.appendChild(el('p', null, u.type === FILM
    ? 'The film follows this layout, room by room, from the roof deck down.'
    : 'The film follows a ' + FILM + ' residence, not a ' + u.type + '. The ' +
      'building, the finishes and the outlook are the same; the plan is not.'));
  var t = el('a', 'btn-ghost', u.type === FILM ? 'Tour ' + u.label : 'Watch the ' + FILM + ' tour');
  t.href = u.type === FILM
    ? 'residence.html?unit=' + encodeURIComponent(u.label) + '&type=' + u.type
    : 'residence.html?type=' + FILM + '#plans';
  tour.appendChild(t);
  right.appendChild(tour);

  grid.appendChild(right);
  shell.appendChild(grid);
})();
