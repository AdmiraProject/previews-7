(function () {
  var S = document.querySelector('[data-col]'), $ = function (s, c) { return (c || S).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || S).querySelectorAll(s)); };
  var R = DLCart.root, reja = $('[data-reja]'), M = window.DL_MAPA, F = { talla: '', color: '' }, solo = $('[data-dispo]'), ord = $('[data-orden]');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var llano = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }, claves = Object.keys(M).sort(function (a, b) { return b.length - a.length; });
  /* first colour named in the option decides the family */
  function familia(o) { for (var i = 0; i < claves.length; i++) if (o.indexOf(claves[i]) === 0) return M[claves[i]]; return ''; }
  function OPS(h) { var v = DL_P[h].v, n = v[0].o.length, r = []; for (var i = 0; i < n; i++) { var u = []; v.forEach(function (x) { if (u.indexOf(x.o[i]) < 0) u.push(x.o[i]); }); r.push(u); } return r; }
  var es = { talla: function (o) { return llano(o).indexOf(F.talla) === 0; }, color: function (o) { return familia(o) === F.color; } };
  var C = $$('.item').map(function (e, i) { var h = e.dataset.h, a = $('.card-a', e), im = $('img', e); return { e: e, h: h, i: i, a: a, u: a.getAttribute('href'), p: $('.card-p', e), t: $('.card-p', e).innerHTML, im: im, src: im.getAttribute('src'), set: im.srcset, v: DL_P[h].v }; });

  function pinta() {
    cerrar(); var n = 0, hay = F.talla || F.color;
    C.forEach(function (c) {
      var m = c.v.filter(function (v) { return (!F.talla || v.o.some(es.talla)) && (!F.color || v.o.some(es.color)); }), d = m.filter(function (v) { return v.a; }), si = solo.checked ? d.length : m.length;
      c.e.hidden = !si; if (!si) return; n++;
      var b = d.slice().sort(function (x, y) { return x.p - y.p; })[0]; c.min = b ? b.p : 1e9; c.des = b && b.c ? 1 - b.p / b.c : 0; c.d = !!b;
      c.p.innerHTML = !hay ? c.t : b ? (d.some(function (v) { return v.p !== b.p; }) ? 'Desde ' : '') + '<b>' + DLCart.money(b.p) + '</b>' + (b.c ? ' <s>' + DLCart.money(b.c) + '</s>' : '') : 'Agotado en esta opción';
      var im = F.color && ((b && !b.ref && b.img) || (m.filter(function (v) { return v.img && !v.ref; })[0] || {}).img);
      if (im) { c.im.srcset = R + im + '-640.webp 640w, ' + R + im + '-1400.webp 1400w'; c.im.src = R + im + '-640.webp'; } else if (c.im.getAttribute('src') !== c.src) { c.im.srcset = c.set; c.im.src = c.src; }
      var q = []; if (F.talla) q.push('talla=' + encodeURIComponent(F.talla)); if (F.color && b) q.push('color=' + encodeURIComponent(b.o.filter(es.color)[0])); c.a.href = c.u + (q.length ? '?' + q.join('&') : '');
    });
    var o = ord.value, L = C.slice().sort(function (x, y) { if (x.d !== y.d && !x.e.hidden && !y.e.hidden) return x.d ? -1 : 1; return (o === 'menor' ? x.min - y.min : o === 'mayor' ? y.min - x.min : o === 'ahorro' ? y.des - x.des : o === 'az' ? DL_P[x.h].n.localeCompare(DL_P[y.h].n, 'es') : 0) || x.i - y.i; });
    L.forEach(function (c) { reja.appendChild(c.e); });
    $('[data-cuantos]').textContent = n + (n === 1 ? ' producto' : ' productos'); $('[data-nada]').hidden = n > 0;
    $$('[data-f]').forEach(function (g) { $$('button', g).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === F[g.dataset.f]); }); });
    var u = new URLSearchParams(location.search);[['talla', F.talla], ['color', F.color], ['orden', o], ['disponible', solo.checked ? '1' : '']].forEach(function (x) { x[1] ? u.set(x[0], x[1]) : u.delete(x[0]); }); history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : '') + location.hash);
  }
  $$('[data-f]').forEach(function (g) { g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var k = g.dataset.f; F[k] = F[k] === b.dataset.v ? '' : b.dataset.v; pinta(); }); });
  solo.addEventListener('change', pinta); ord.addEventListener('change', pinta);
  $('[data-limpia]').addEventListener('click', function () { F.talla = F.color = ''; solo.checked = false; pinta(); ord.focus(); });

  /* quick add: one variant goes straight in, otherwise choose inside the card */
  var panel = null, dueno = null;
  function cerrar(foco) { if (!panel) return; panel.remove(); panel = null; dueno.setAttribute('aria-expanded', 'false'); if (foco) dueno.focus({ preventScroll: true }); }
  function elegir(b) {
    var art = b.closest('.item'), h = art.dataset.h, P = DL_P[h], O = OPS(h), sel = O.map(function (u) { return u.length === 1 ? u[0] : null; });
    O.forEach(function (u, i) { if (F.talla && sel[i] === null) { var t = u.filter(es.talla); if (t.length === 1) sel[i] = t[0]; } if (F.color && sel[i] === null) { var c = u.filter(es.color); if (c.length === 1) sel[i] = c[0]; } });
    cerrar(); dueno = b; b.setAttribute('aria-expanded', 'true'); panel = document.createElement('div'); panel.className = 'elige'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Elegir ' + P.n); art.appendChild(panel);
    function v() { return P.v.filter(function (x) { return x.o.every(function (o, i) { return o === sel[i]; }); })[0]; }
    function puede(k, val) { return P.v.some(function (x) { return x.a && x.o.every(function (o, i) { return i === k ? o === val : sel[i] === null || o === sel[i]; }); }); }
    function dib(foco) {
      var x = v(), ok = x && x.a;
      panel.innerHTML = '<div class="elige-h"><span>' + esc(P.n) + '</span><button class="ib" type="button" data-x aria-label="Cerrar opciones"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>' + O.map(function (u, k) {
        if (u.length < 2) return ''; var foto = u.some(function (o) { return familia(o); });
        return '<fieldset><legend>' + (foto ? 'Color' + (sel[k] ? ': ' + esc(DL_B(sel[k])) : '') : /individual|matrimonial|queen|king|est[aá]ndar|cuna/i.test(u.join()) ? 'Tamaño' : /pieza|pack/i.test(u.join()) ? 'Paquete' : 'Tipo') + '</legend><div>' + u.map(function (o) {
          var im = foto && (P.v.filter(function (z) { return z.o[k] === o && z.img && !z.ref; })[0] || {}).img;
          return '<button type="button" data-k="' + k + '" data-o="' + esc(o) + '" aria-pressed="' + (sel[k] === o) + '" class="' + (im ? 'es-foto ' : '') + (sel[k] === o ? 'is-on' : '') + '"' + (puede(k, o) ? '' : ' disabled') + (im ? ' title="' + esc(DL_B(o)) + '"><img src="' + R + im + '-640.webp" alt="' + esc(DL_B(o)) + '">' : '>' + esc(DL_B(o))) + '</button>';
        }).join('') + '</div></fieldset>';
      }).join('') + '<button class="btn btn-x" type="button" data-va' + (ok ? '' : ' disabled') + '>' + (ok ? 'Agregar ' + DLCart.money(x.p) : 'Elige tus opciones') + '</button>';
      var f = foco ? $$('[data-k="' + foco[0] + '"]', panel).filter(function (z) { return z.dataset.o === foco[1]; })[0] : $('[data-x]', panel); f && f.focus({ preventScroll: true });
    }
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-x]')) return cerrar(true);
      var q = e.target.closest('[data-k]'); if (q) { var k = +q.dataset.k; sel[k] = sel[k] === q.dataset.o ? null : q.dataset.o; return dib([k, q.dataset.o]); }
      if (e.target.closest('[data-va]')) { var x = v(); cerrar(true); DLCart.add(h, x.id, 1); DLCart.open(); }
    });
    panel.addEventListener('focusout', function (e) { if (panel && e.relatedTarget && !panel.contains(e.relatedTarget)) cerrar(); });
    dib();
  }
  reja.addEventListener('click', function (e) { var b = e.target.closest('[data-rapido]'); if (!b) return; var h = b.closest('.item').dataset.h, V = DL_P[h].v; if (V.length === 1) { DLCart.add(h, V[0].id, 1); DLCart.open(); } else if (panel && dueno === b) cerrar(true); else elegir(b); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
  document.addEventListener('pointerdown', function (e) { if (panel && !panel.contains(e.target) && !dueno.contains(e.target)) cerrar(); });

  /* filters can come in the address */
  var u = new URLSearchParams(location.search);['talla', 'color'].forEach(function (k) { var v = u.get(k); if (v && $('[data-f="' + k + '"] [data-v="' + CSS.escape(v) + '"]')) F[k] = v; });
  if (u.get('orden')) { ord.value = u.get('orden'); if (ord.selectedIndex < 0) ord.value = ''; } solo.checked = u.get('disponible') === '1';
  pinta();
})();
