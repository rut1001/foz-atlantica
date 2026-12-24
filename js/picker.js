/* ============================================================
   Foz Atlântica — residence picker
   ------------------------------------------------------------
   One SVG holds the elevation and all 28 shapes, in the image's
   own pixel space, so a shape cannot drift off its apartment
   however the page is sized.

   Every label, price and area comes from js/units.js. Nothing
   about a unit is written in the markup, so changing a status
   is a one-line edit in the data and never a change here.
   ============================================================ */
(function () {
  'use strict';

  var D = window.FA_UNITS;
  if (!D) { console.error('[Foz] js/units.js did not load'); return; }

  var UNITS  = D.units;
  var FILM   = D.filmType;                 // the one type the film actually shows
  var euro   = function (n) { return '€' + n.toLocaleString('en-GB'); };
  var STATUS = { available: 'Available', reserved: 'Reserved', sold: 'Sold' };

  var svg    = document.getElementById('plate');
  var shapes = document.getElementById('shapes');
  var washes = document.getElementById('washes');
  var leader = document.getElementById('leader');
  var card   = document.getElementById('card');
  var floors = document.getElementById('floors');
  var rows   = document.getElementById('rows');
  var NS     = 'http://www.w3.org/2000/svg';

  var active = null;
  var hoverTimer = null;

  function centroid(p) {
    var x = 0, y = 0;
    p.forEach(function (q) { x += q[0]; y += q[1]; });
    return [x / p.length, y / p.length];
  }

  /* Where a unit goes when you open it. The film is a tour of one specific
     apartment, so only that type opens it; everything else opens its own page.
     Showing a four-bedroom film to someone who clicked a one-bedroom would be
     a lie told in pictures. */
  function href(u) {
    /* The type rides along so the residence page can open the right floor-plan
       tab. It cannot work that out from the label alone — "3B" says floor three,
       not which layout — and loading all 28 units there just to find out would
       be a lot of data for one letter. */
    return u.type === FILM
      ? 'residence.html?unit=' + encodeURIComponent(u.label) + '&type=' + u.type
      : 'unit.html?unit=' + encodeURIComponent(u.label);
  }

  /* ── the plate ─────────────────────────────────────────── */

  UNITS.forEach(function (u) {
    var pts = u.shape.map(function (p) { return p.join(','); }).join(' ');

    if (u.status !== 'available') {
      var wash = document.createElementNS(NS, 'polygon');
      wash.setAttribute('points', pts);
      wash.setAttribute('class', 'unit-shape taken-wash');
      washes.appendChild(wash);
    }

    var a = document.createElementNS(NS, 'a');
    a.setAttribute('href', href(u));
    a.setAttribute('class', 'unit-g');
    a.setAttribute('aria-label',
      u.label + ', ' + u.type + ', floor ' + u.floor + ', ' +
      u.beds + ' bedroom' + (u.beds > 1 ? 's' : '') + ', ' +
      u.area + ' square metres, ' + STATUS[u.status] +
      (u.status === 'available' ? ', ' + euro(u.price) : ''));

    var poly = document.createElementNS(NS, 'polygon');
    poly.setAttribute('points', pts);
    poly.setAttribute('class', 'unit-shape is-' + u.status);
    a.appendChild(poly);

    /* A 200ms delay before the card switches. Without it, moving the pointer
       diagonally towards the card drags the selection through every unit on
       the way and the card flickers. */
    a.addEventListener('mouseenter', function () {
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { select(u); }, 200);
    });
    a.addEventListener('mouseleave', function () { clearTimeout(hoverTimer); });
    a.addEventListener('focus', function () { select(u); });

    a.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault(); location.href = href(u);
      }
    });

    u._el = a;
    u._poly = poly;
    shapes.appendChild(a);
  });

  function select(u) {
    if (active === u) return;
    if (active) active._poly.classList.remove('is-active');
    active = u;
    u._poly.classList.add('is-active');

    /* The leader runs from the unit to the right edge of the plate, at the
       unit's own height, so the card beside it reads as attached without ever
       covering the building. */
    var c = centroid(u.shape);
    leader.setAttribute('x1', c[0]);
    leader.setAttribute('y1', c[1]);
    leader.setAttribute('x2', 2688);
    leader.setAttribute('y2', c[1]);
    leader.classList.add('on');

    paintCard(u);
    floors.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(+b.dataset.floor === u.floor));
    });
  }

  function clear() {
    if (active) active._poly.classList.remove('is-active');
    active = null;
    leader.classList.remove('on');
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && active) { var el = active._el; clear(); el.blur(); }
  });

  /* ── the card ──────────────────────────────────────────── */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function fact(label, value) {
    var li = el('li');
    li.appendChild(el('span', null, label));
    li.appendChild(el('b', null, value));
    return li;
  }

  function paintCard(u) {
    card.textContent = '';
    card.appendChild(el('span', 'tag ' + u.status, STATUS[u.status]));
    card.appendChild(el('h3', null, u.label));
    card.appendChild(el('p', 'sub', u.type + ' · Floor ' + u.floor + ' · West facing'));

    var ul = el('ul', 'facts');
    ul.appendChild(fact('Interior', u.area + ' m²'));
    ul.appendChild(fact('Terrace', u.outdoor + ' m²'));
    ul.appendChild(fact('Bedrooms', String(u.beds)));
    ul.appendChild(fact('Bathrooms', String(u.baths)));
    card.appendChild(ul);

    if (u.status === 'sold' || u.status === 'reserved') {
      card.appendChild(el('p', 'price', '—'));
      /* A taken unit is a dead end unless it offers a way on. */
      var similar = UNITS.filter(function (o) {
        return o.status === 'available' && o.type === u.type && o.id !== u.id;
      }).sort(function (a, b) {
        return Math.abs(a.floor - u.floor) - Math.abs(b.floor - u.floor);
      }).slice(0, 3);

      if (similar.length) {
        var box = el('div', 'alts');
        box.appendChild(el('p', null,
          STATUS[u.status] + '. Available ' + u.type + ' residences:'));
        similar.forEach(function (o) {
          var a = el('a', null, o.label + ' · floor ' + o.floor);
          a.href = href(o);
          box.appendChild(a);
        });
        card.appendChild(box);
      }
      return;
    }

    card.appendChild(el('p', 'price', euro(u.price)));
    card.appendChild(el('p', 'sub', u.type === FILM
      ? 'Opens the filmed tour of this layout'
      : 'Plan, specification and enquiry'));
    var go = el('a', 'btn-solid', u.type === FILM ? 'Tour this residence' : 'Open ' + u.label);
    go.href = href(u);
    card.appendChild(go);
  }

  /* ── floor buttons: the phone's way in ─────────────────── */

  var storeys = [...new Set(UNITS.map(function (u) { return u.floor; }))].sort(function (a, b) { return b - a; });
  storeys.forEach(function (f) {
    var list = UNITS.filter(function (u) { return u.floor === f; });
    var free = list.filter(function (u) { return u.status === 'available'; }).length;
    var b = el('button', null, (f === 5 ? 'Roof floor' : 'Floor ' + f) + ' · ' + free + ' free');
    b.type = 'button';
    b.dataset.floor = f;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var first = list.find(function (u) { return u.status === 'available'; }) || list[0];
      select(first);
      first._el.focus();
    });
    floors.appendChild(b);
  });

  /* ── the list ──────────────────────────────────────────── */

  var fType = document.getElementById('f-type');
  var fBeds = document.getElementById('f-beds');
  var fFloor = document.getElementById('f-floor');
  var fStatus = document.getElementById('f-status');
  var count = document.getElementById('count');

  [...new Set(UNITS.map(function (u) { return u.type; }))].forEach(function (t) {
    fType.appendChild(new Option(t, t));
  });
  [...new Set(UNITS.map(function (u) { return u.beds; }))].sort().forEach(function (b) {
    fBeds.appendChild(new Option(b + ' bedroom' + (b > 1 ? 's' : ''), b));
  });
  storeys.slice().sort(function (a, b) { return a - b; }).forEach(function (f) {
    fFloor.appendChild(new Option('Floor ' + f, f));
  });

  function cell(tr, label, value, cls) {
    var td = el('td', cls);
    td.setAttribute('data-l', label);
    if (typeof value === 'string') td.textContent = value; else td.appendChild(value);
    tr.appendChild(td);
    return td;
  }

  function draw() {
    var list = UNITS.filter(function (u) {
      return (!fType.value   || u.type === fType.value)
          && (!fBeds.value   || u.beds === +fBeds.value)
          && (!fFloor.value  || u.floor === +fFloor.value)
          && (!fStatus.value || u.status === fStatus.value);
    });
    rows.textContent = '';
    count.textContent = list.length + ' of ' + UNITS.length + ' shown';

    if (!list.length) {
      var tr = el('tr');
      var td = el('td', null, 'Nothing matches those filters.');
      td.colSpan = 8; tr.appendChild(td); rows.appendChild(tr);
      return;
    }

    list.sort(function (a, b) { return b.floor - a.floor || a.label.localeCompare(b.label); })
        .forEach(function (u) {
      var tr = el('tr');
      if (u.status !== 'available') tr.className = 'taken';
      cell(tr, 'Residence', u.label);
      cell(tr, 'Type', u.type);
      cell(tr, 'Floor', String(u.floor));
      cell(tr, 'Interior', u.area + ' m²');
      cell(tr, 'Terrace', u.outdoor + ' m²');
      /* Status is text as well as colour: colour alone is not a label. */
      cell(tr, 'Status', el('span', 'st ' + u.status, STATUS[u.status]));
      cell(tr, 'Price', u.status === 'available' ? euro(u.price) : '—');
      var open = el('a', null, u.status === 'available' ? 'Open' : 'View');
      open.href = href(u);
      open.setAttribute('aria-label',
        (u.status === 'available' ? 'Open ' : 'View ') + u.label);
      cell(tr, '', open);
      rows.appendChild(tr);
    });
  }

  [fType, fBeds, fFloor, fStatus].forEach(function (s) { s.addEventListener('change', draw); });
  draw();
})();
