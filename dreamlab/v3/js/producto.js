(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var h = $('[data-pdp]').dataset.pdp, P = DL_P[h], O = window.DL_OPS || [], R = DLCart.root, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var barata = function (a) { return a.filter(function (v) { return v.a; }).sort(function (x, y) { return x.p - y.p; })[0]; };
  var cur = barata(P.v) || P.v[0], G = $$('.gi'), g = 0;
  var U = new URLSearchParams(location.search), llano = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }, talla = llano(U.get('talla')), tono = llano(U.get('color'));
  if (talla || tono) { var va = function (t) { return function (v) { return v.a && (!t || v.o.some(function (o) { return llano(o).indexOf(t) === 0; })); }; }; cur = barata(P.v.filter(va(tono)).filter(va(talla))) || barata(P.v.filter(va(tono))) || cur; }
  var sel = cur.o.slice();
  var hallar = function (s) { return P.v.filter(function (v) { return v.o.every(function (o, i) { return o === s[i]; }); })[0]; };

  /* say so when the picture is of another option */
  function nota() { var e = $('[data-ref]'), si = cur && cur.ref && G[g].dataset.src === cur.img; e.hidden = !si; if (si) e.textContent = 'Foto de referencia ' + cur.ref; }
  function fotoDe(v) { if (v && v.img) G.forEach(function (x, i) { if (x.dataset.src === v.img) foto(i); }); }

  /* gallery */
  var T = $('[data-gt]');
  T.innerHTML = G.map(function (x, i) { var m = $('img', x); return '<button type="button" data-i="' + i + '" aria-label="Foto ' + (i + 1) + '"><img src="' + m.getAttribute('src').replace(/-1200\.webp$/, '-640.webp') + '" alt="" loading="lazy" style="object-position:' + (m.style.objectPosition || '50% 50%') + '"></button>'; }).join('');
  function foto(n) { g = (n + G.length) % G.length; G.forEach(function (x, i) { x.classList.toggle('is-on', i === g); x.tabIndex = i === g ? 0 : -1; }); $$('button', T).forEach(function (b, i) { b.classList.toggle('is-on', i === g); }); nota(); $('[data-gn]').textContent = (g + 1) + ' de ' + G.length; var b = T.children[g]; if (b) T.scrollTo({ left: b.offsetLeft - T.clientWidth / 2 + b.clientWidth / 2 }); }
  T.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) foto(+b.dataset.i); });
  $$('[data-g]').forEach(function (b) { b.addEventListener('click', function () { foto(g + +b.dataset.g); }); });
  var x0 = null, gm = $('.gal-m'); gm.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true }); gm.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) foto(g + (d < 0 ? 1 : -1)); }, { passive: true });
  if (G.length < 2) { $('.gal').classList.add('gal-1'); }
  var lupa = $('[data-lupa]');
  G.forEach(function (x) { x.setAttribute('aria-label', 'Ampliar foto'); x.addEventListener('click', function () { var m = $('img', x), s = (m.srcset.split(',').pop() || m.src).trim().split(' ')[0]; $('img', lupa).src = s; $('img', lupa).alt = m.alt; lupa.showModal(); }); });
  lupa.addEventListener('click', function () { lupa.close(); });

  /* add bar: the whole variant if it fits; if not, size first and without centimetres */
  function corta() {
    var i = $('[data-bv]'), s = $('.barra [data-antes]'), sin = function (o) { return DL_B(o).replace(/\s*\(.*$/, '').replace(/( Size)? sobredimensionado/i, ' sobredim.'); }, k = -1;
    if (!cur) return; O.forEach(function (o, n) { if (k < 0 && /tama|talla|medida|size/i.test(o.name)) k = n; });
    var m = k < 0 ? [cur.t] : [cur.o[k]].concat(cur.o.filter(function (o, n) { return n !== k; })).map(sin), corto = m.join(' / '), dos = m.slice(0, 2).join(' / '), solo = m[0];
    [[cur.t, 0], [corto, 0], [corto, 1], [dos, 1], [solo, 0], [solo, 1], [solo.replace('Matrimonial s', 'Matrim. s'), 1]].some(function (x) { i.textContent = x[0]; s.hidden = !!x[1]; return i.scrollWidth <= i.clientWidth; });
  }
  window.addEventListener('resize', corta); document.fonts && document.fonts.ready.then(corta);

  /* options */
  var box = $('[data-ops]');
  function pinta() {
    box.innerHTML = O.filter(function (o) { return !(o.name === 'Title' || o.values.length === 1 && /default/i.test(o.values[0])); }).map(function (o) {
      var k = O.indexOf(o), color = /color/i.test(o.name) && P.v.some(function (v) { return v.img; });
      return '<fieldset class="op' + (color ? ' op-c' : '') + '"><legend>' + esc(o.name) + ': <b>' + esc(DL_B(sel[k])) + '</b></legend><div>' + o.values.map(function (val) {
        var s = sel.slice(); s[k] = val; var v = hallar(s), im = (P.v.filter(function (z) { return z.o[k] === val && z.img && !z.ref; })[0] || {}).img;
        return '<button type="button" data-k="' + k + '" data-val="' + esc(val) + '" aria-pressed="' + (sel[k] === val) + '" class="' + (sel[k] === val ? 'is-on ' : '') + (!v || !v.a ? 'is-no' : '') + '"' + (color ? ' title="' + esc(DL_B(val)) + '"' : '') + '>' + (color && im ? '<img src="' + R + im + '-640.webp" alt="' + esc(DL_B(val)) + '">' : '<span>' + esc(DL_B(val)) + '</span>') + (!v || !v.a ? '<i class="sr"> agotado</i>' : '') + '</button>';
      }).join('') + '</div></fieldset>';
    }).join('');
    cur = hallar(sel); var a = cur && cur.a;
    if (cur) {
      $$('[data-precio]').forEach(function (e) { e.textContent = DLCart.money(cur.p); }); $$('[data-antes]').forEach(function (e) { e.textContent = cur.c ? DLCart.money(cur.c) : ''; });
      $('[data-desc]').textContent = cur.c ? 'Ahorras ' + Math.round(100 * (1 - cur.p / cur.c)) + '%' : '';
    }
    $$('[data-agrega]').forEach(function (b, i) { b.disabled = !a; $('span', b).textContent = a ? (i ? 'Agregar' : 'Agregar al carrito') : 'Agotado'; });
    corta();
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return; var k = +b.dataset.k, antes = cur && cur.img; sel[k] = b.dataset.val;
    pinta(); var n = $$('[data-k="' + k + '"]', box).filter(function (x) { return x.dataset.val === sel[k]; })[0]; n && n.focus({ preventScroll: true });
    /* the picture follows any option that changes it */
    var v = cur || P.v.filter(function (z) { return z.o[k] === sel[k] && z.img; })[0]; if (v && (v.img !== antes || !/tama|talla|medida|altura/i.test(O[k].name))) fotoDe(v); nota();
  });
  var q = $('#cant'), lim = function (n) { q.value = Math.max(1, Math.min(20, n || 1)); };
  $$('[data-q]').forEach(function (b) { b.addEventListener('click', function () { lim(+q.value + +b.dataset.q); }); }); q.addEventListener('change', function () { lim(parseInt(q.value, 10)); });
  $$('[data-agrega]').forEach(function (b) { b.addEventListener('click', function () { if (!cur || !cur.a) return; DLCart.add(h, cur.id, +q.value); DLCart.open(); }); });
  var bar = $('[data-barra]'); new IntersectionObserver(function (e) { var on = !e[0].isIntersecting; bar.classList.toggle('is-on', on); bar.inert = !on; }, { rootMargin: '0px 0px 20000px 0px' }).observe($('.compra'));
  new IntersectionObserver(function (e) { bar.style.opacity = e[0].isIntersecting ? 0 : ''; bar.style.pointerEvents = e[0].isIntersecting ? 'none' : ''; }).observe($('.pie'));
  if (P.v.length && cur.img && !$('.gi:not([data-src])')) G.forEach(function (x, i) { if (x.dataset.src === cur.img) g = i; });
  pinta(); foto(g);
})();
