(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var R = DLCart.root, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, velo = $('[data-velo]'), abierto = null, volver = null;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* drawers, search */
  function abre(id) {
    if (abierto) cierra(true);
    var e = document.getElementById(id); if (!e) return;
    volver = document.activeElement; abierto = e; e.inert = false; e.classList.add('is-on'); velo.hidden = false; document.documentElement.classList.add('fijo');
    var f = $('input', e) || $('[data-cierra]', e); setTimeout(function () { f && f.focus({ preventScroll: true }); }, 30);
  }
  function cierra(sinFoco) {
    if (!abierto) return; abierto.classList.remove('is-on'); abierto.inert = true; abierto = null; velo.hidden = true; document.documentElement.classList.remove('fijo');
    if (!sinFoco && volver && volver.focus) volver.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-abre]'); if (a) return abre(a.getAttribute('data-abre'));
    if (e.target === velo || e.target.closest('[data-cierra]')) cierra();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { cierra(); $$('.nav-i.is-on').forEach(function (n) { mega(n, false); }); }
    if (e.key === 'Tab' && abierto) {
      var f = $$('a[href],button:not([disabled]),input', abierto).filter(function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  window.addEventListener('dl:open-cart', function () { abre('carrito'); });

  /* cart lines */
  function pinta(d) {
    var hay = d.items.length > 0; $('[data-vacio]').hidden = hay; $('[data-total]').hidden = !hay;
    $('[data-lineas]').innerHTML = d.items.map(function (i) {
      return '<div class="linea"><a class="linea-m" href="' + R + document.body.dataset.v + '/productos/' + i.handle + '.html"><img src="' + R + i.img + '" alt=""></a><div class="linea-t"><b>' + esc(i.name) + '</b><span>' + esc(i.variant) + '</span><div class="cant"><button type="button" data-set="' + i.id + '" data-n="' + (i.qty - 1) + '" aria-label="Quitar uno">−</button><output>' + i.qty + '</output><button type="button" data-set="' + i.id + '" data-n="' + (i.qty + 1) + '" aria-label="Agregar uno"' + (i.qty >= 20 ? ' aria-disabled="true"' : '') + '>+</button></div>' + (i.qty >= 20 ? '<a class="tope" href="' + R + document.body.dataset.v + '/paginas/negocios.html">¿Más de 20? Pídelas en Negocios</a>' : '') + '</div><div class="linea-p"><b>' + DLCart.money(i.price * i.qty) + '</b>' + (i.compare ? '<s>' + DLCart.money(i.compare * i.qty) + '</s>' : '') + '<button type="button" class="quita" data-set="' + i.id + '" data-n="0">Quitar</button></div></div>';
    }).join('');
    var ya = d.items.map(function (i) { return i.handle; }), s = ['almohada-snow-cloud', 'protector-de-colchon-contra-agua', 'cubre-colchon-heaven', 'juego-de-sabanas-premier'].filter(function (h) { return DL_P[h] && ya.indexOf(h) < 0; }).slice(0, 2);
    $('[data-suma]').hidden = !hay || d.items.length > 3; $('[data-suma] div').innerHTML = s.map(function (h) { var p = DL_P[h]; return '<a href="' + R + document.body.dataset.v + '/productos/' + h + '.html"><span><img src="' + R + p.img + '-640.webp" alt=""></span>' + esc(p.n) + '<i>Desde ' + DLCart.money(Math.min.apply(0, p.v.filter(function (v) { return v.a; }).map(function (v) { return v.p; }))) + '</i></a>'; }).join('');
  }
  document.body.dataset.v = document.currentScript.src.split('/').slice(-3)[0];
  window.addEventListener('dl:cart', function (e) { var x = e.detail.items.filter(function (i) { return i.qty > 20; })[0]; if (x) return DLCart.set(x.id, 20); pinta(e.detail); });
  $('[data-lineas]').addEventListener('click', function (e) { var b = e.target.closest('[data-set]'); if (!b || b.getAttribute('aria-disabled')) return; var L = $$('.linea'), n = L.indexOf(b.closest('.linea')), q = b.className === 'quita' ? 'quita' : b.previousElementSibling ? 'mas' : 'menos', c = L.length;
    DLCart.set(b.dataset.set, +b.dataset.n); L = $$('.linea');
    /* keep the keyboard where it was: same button, or the next line after removing one */
    var l = L[Math.min(n, L.length - 1)], B = l && $$('.cant button', l), f = !l ? $('#carrito [data-cierra]') : L.length < c || q === 'quita' ? $('.quita', l) : q === 'mas' ? B[1] : B[0]; f.focus(); });

  /* search */
  var plano = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  /* ñ typed on purpose stays ñ (cuña is not cuna); a plain n finds both */
  var conN = function (s) { return plano(s.normalize('NFC').replace(/ñ/gi, '\u0001')); };
  function busca(q) {
    var t = conN(q).split(/\s+/).filter(Boolean), r = [];
    for (var h in DL_P) { var p = DL_P[h], x = p.n + ' ' + p.c + ' ' + p.v.map(function (v) { return v.t; }).join(' '), s = plano(x), sn = conN(x); if (t.every(function (w) { return (w.indexOf('\u0001') < 0 ? s : sn).indexOf(w.replace(/s$/, '')) > -1; })) r.push([h, p]); }
    if (!t.length) r = r.slice(0, 6);
    $('[data-res-n]').textContent = t.length && r.length ? r.length + (r.length === 1 ? ' producto' : ' productos') : '';
    $('[data-res]').innerHTML = r.length ? r.map(function (x) { var p = x[1], a = p.v.filter(function (v) { return v.a; }), m = a.length ? Math.min.apply(0, a.map(function (v) { return v.p; })) : 0; return '<a href="' + R + document.body.dataset.v + '/productos/' + x[0] + '.html"><span><img src="' + R + p.img + '-640.webp" alt="" loading="lazy"></span><b>' + esc(p.n) + '</b><i>' + (m ? (p.v.length > 1 ? 'Desde ' : '') + DLCart.money(m) : 'Agotado') + '</i></a>'; }).join('') : '<p>No encontramos “' + esc(q) + '”. Prueba con almohada, edredón o Two Perfect.</p>';
  }
  $('#q').addEventListener('input', function () { busca(this.value); }); busca('');
  /* Enter: straight to the only match, otherwise to the first one in the list */
  $('#q').addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var a = $$('[data-res] a'); if (a.length === 1) location.href = a[0].href; else if (a[0]) a[0].focus(); });

  /* mega menu */
  function mega(n, on) { n.classList.toggle('is-on', on); $('.nav-b', n).setAttribute('aria-expanded', on); }
  $$('.nav-i').forEach(function (n) {
    var t; n.addEventListener('mouseenter', function () { clearTimeout(t); t = setTimeout(function () { $$('.nav-i').forEach(function (o) { mega(o, o === n); }); }, 90); });
    n.addEventListener('mouseleave', function () { clearTimeout(t); t = setTimeout(function () { mega(n, false); }, 160); });
    $('.nav-b', n).addEventListener('click', function () { var on = !n.classList.contains('is-on'); $$('.nav-i').forEach(function (o) { mega(o, o === n && on); }); });
    n.addEventListener('focusout', function (e) { if (!n.contains(e.relatedTarget)) mega(n, false); });
  });

  /* rails: arrows only when there is something to move */
  function flechas() { $$('[data-riel]').forEach(function (r) { var f = $('.flechas', r.closest('section')); if (f) f.style.visibility = r.scrollWidth > r.clientWidth + 4 ? '' : 'hidden'; }); }
  flechas(); window.addEventListener('resize', flechas);
  $$('[data-mueve]').forEach(function (b) { b.addEventListener('click', function () { var r = $('[data-riel]', b.closest('section')); r.scrollBy({ left: +b.dataset.mueve * r.clientWidth * .75, behavior: calm ? 'auto' : 'smooth' }); }); });

  /* size pills: show what exists in that size, with that size's price */
  $$('[data-tallas]').forEach(function (g) {
    var r = $('[data-riel]', g.closest('section')), C = $$('.card', r).map(function (c) { var a = $('.card-a', c), p = $('.card-p', c); return { c: c, a: a, p: p, u: a.getAttribute('href'), h: a.getAttribute('href').split('/').pop().replace('.html', ''), t: p.innerHTML }; });
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[data-talla]'); if (!b) return; var t = b.dataset.talla, re = new RegExp('^' + t + '( size)?( \\(.*)?$', 'i');
      $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      C.forEach(function (x) {
        if (!t) { x.c.hidden = false; x.p.innerHTML = x.t; x.a.href = x.u; return; }
        var v = DL_P[x.h].v.filter(function (v) { return v.a && v.o.some(function (o) { return re.test(o); }); }).sort(function (a, b) { return a.p - b.p; })[0];
        x.c.hidden = !v; if (v) { x.p.innerHTML = (DL_P[x.h].v.length > 4 ? 'Desde ' : '') + '<b>' + DLCart.money(v.p) + '</b>' + (v.c ? ' <s>' + DLCart.money(v.c) + '</s>' : ''); x.a.href = x.u + '?talla=' + encodeURIComponent(t); }
      }); r.scrollTo({ left: 0 }); flechas();
    });
  });

  /* arma tu lado */
  $$('[data-arma]').forEach(function (s) {
    var L = $$('[data-lado]', s), st = [0, 1], T = [['Los dos medio. Eso sí es amor.', 'Cada quien lo suyo. Nadie cedió.'], ['Intercambio de lados. Mañana lo cambian otra vez.', 'Los dos firme. De acuerdo por fin, celébrenlo.']];
    function p() { L.forEach(function (b, i) { b.classList.toggle('is-firme', !!st[i]); b.setAttribute('aria-label', (i ? 'Su lado: ' : 'Tu lado: ') + (st[i] ? 'firme' : 'medio') + '. Voltear'); }); $('[data-arma-r]', s).textContent = T[st[0]][st[1]]; }
    L.forEach(function (b, i) { b.addEventListener('click', function () { st[i] ^= 1; p(); }); }); p();
  });

  /* rail of promises: opens on hover or focus */
  $$('[data-acor]').forEach(function (a) { var it = $$('.ac', a); it.forEach(function (x) { ['mouseenter', 'focus'].forEach(function (ev) { x.addEventListener(ev, function () { it.forEach(function (y) { y.classList.toggle('is-on', y === x); }); }); }); }); });

  /* reviews */
  $$('[data-voces]').forEach(function (s) { var v = $$('.voz', s), n = 0; $$('[data-voz]', s).forEach(function (b) { b.addEventListener('click', function () { n = (n + +b.dataset.voz + v.length) % v.length; v.forEach(function (x, i) { x.classList.toggle('is-on', i === n); }); }); }); });

  /* newsletter: local only, sends nothing */
  $$('[data-correo]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', f), m = $('.correo-m', f); if (!i.checkValidity()) { m.textContent = 'Revisa tu correo, parece que se quedó dormido.'; i.focus(); return; } m.textContent = 'Gracias. En cuanto confirmemos tu registro te escribimos con tu 5%. Mientras, cierra los ojos.'; f.classList.add('is-ok'); }); });

  /* film */
  $$('[data-film]').forEach(function (v) {
    var par = false, b = $('[data-pausa]', v.parentNode), P = $$('[data-pasos] button', v.closest('section')), ver = false;
    v.muted = true;
    function va() { if (ver && !par) { var q = v.play(); q && q.catch(function () {}); } else v.pause(); b.setAttribute('aria-label', par ? 'Reproducir video' : 'Pausar video'); b.classList.toggle('is-par', par); }
    if (calm) par = true;
    new IntersectionObserver(function (e) { ver = e[0].isIntersecting; va(); }, { threshold: .25 }).observe(v);
    b.addEventListener('click', function () { par = !par; va(); });
    function marca() { var k = 0; P.forEach(function (x, i) { if (v.currentTime >= +x.dataset.t - .05) k = i; }); P.forEach(function (x, i) { x.classList.toggle('is-on', i === k); }); }
    v.addEventListener('timeupdate', marca); marca();
    P.forEach(function (x) { x.addEventListener('click', function () { v.currentTime = +x.dataset.t + .02; marca(); }); });
  });

  /* gentle entrance: 20 px, never hides content */
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('sube'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    $$('main > section:not(.hero):not(.pdp) h2, .cat, .riel .card').forEach(function (x) { io.observe(x); });
  }
})();
