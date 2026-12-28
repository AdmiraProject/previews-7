(function () {
  /* photos the catalogue has but did not tie to their variant */
  var MISS = {"funda-para-edredon-bordado": {"Blanco": "assets/p/funda-para-edredon-bordado__01", "Arena": "assets/p/funda-para-edredon-bordado__21", "Grafito": "assets/p/funda-para-edredon-bordado__31", "Beige": "assets/p/funda-para-edredon-bordado__45", "Azul Mezclilla": "assets/p/funda-para-edredon-bordado__52", "Azul marino": "assets/p/funda-para-edredon-bordado__66", "Negro": "assets/p/funda-para-edredon-bordado__82", "Gris": "assets/p/funda-para-edredon-bordado__98"}, "juego-de-sabanas-premier": {"Marfil": "assets/p/juego-de-sabanas-premier__122"}, "set-de-colcha-ligera-y-sabanas": {"Blanco - Beige": "assets/p/set-de-colcha-ligera-y-sabanas__59"}};
  /* same spelling everywhere, no duplicate packs that are sold out, and one picture the store tied to the wrong colour */
  var bien = function (s) { return s.replace('Estandar', 'Estándar').replace('Arcoiris', 'Arcoíris').replace('King Size SD', 'King Sobredimensionado').replace('King Sobre Dimensionado', 'King Sobredimensionado'); };
  Object.keys(DL_P).forEach(function (h) { DL_P[h].v = DL_P[h].v.filter(function (v) { return v.a || !/\(N\)/.test(v.t); }); DL_P[h].v.forEach(function (v) { v.t = bien(v.t); v.o = v.o.map(bien); if (v.id === 42574378467417) v.img = 'assets/p/set-de-colcha-ligera-y-sabanas__59'; }); });
  Object.keys(MISS).forEach(function (h) { DL_P[h].v.forEach(function (v) { if (!v.img) v.o.forEach(function (o) { if (MISS[h][o]) v.img = MISS[h][o]; }); }); });
  var d = document, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var root = d.body.getAttribute('data-root') || '', rm = matchMedia('(prefers-reduced-motion: reduce)').matches, phone = matchMedia('(max-width:700px)').matches;
  /* pictures of ours in place of the ones with a frame baked in */
  /* option names: size first, colour last */
  var isS = /^(individual|matrimonial|queen|king|est[aá]ndar|body|cuna|frazada)/i, corto = function (v) { if (!v || !v.t) return ''; var a = v.o.filter(function (x) { return isS.test(x); }), b = v.o.filter(function (x) { return !isS.test(x); }); if (b.length > 1 && /Pieza/.test(b[b.length - 1])) b.unshift(b.pop()); if (/-|Sand/.test(v.o[0]) && a.length) b = b.reverse(); return a.concat(b).map(function (x) { return x.replace(/ ?\(.*\)/, '').replace('Sobredimensionado', 'sobredim.'); }).join(', '); };
  /* no picture of this exact one: the closest, and what differs */
  var ref = function (h, v) { var vs = DL_P[h].v; if (!v || v.img) return { img: v && v.img, txt: '' }; var near = function (x) { return x.o.filter(function (z, i) { return z === v.o[i]; }).length; }, ph = vs.filter(function (x) { return x.img; }).sort(function (a, b) { return near(b) - near(a); })[0]; if (!ph) return { img: DL_P[h].img, txt: '' }; var k = ph.o.findIndex(function (z, i) { return z !== v.o[i]; }), z = ph.o[k]; return { img: ph.img, txt: 'Foto de referencia en ' + (isS.test(z) ? 'tamaño ' : '') + z.replace(/ ?\(.*\)/, '') }; };
  var pic2 = function (u) { var m = /assets\/p\/(.+?)(-\d+\.webp)?$/.exec(u); return m && window.DL_FX && DL_FX[m[1]] ? 'v2/p/' + m[1] + (m[2] || '') : u; };
  /* header */
  var top = $('#top');
  var fs = $('.film'), fa = $('.luz') || fs, ly = scrollY;
  function hd() { var y = scrollY, inn = fs && fa.getBoundingClientRect().top <= 70 && fs.getBoundingClientRect().bottom > 69; top.classList.toggle('is-film', !!inn); if (Math.abs(y - ly) > 4 || !inn) { top.classList.toggle('is-up', !!inn && y > ly); ly = y; } top.classList.toggle('is-solid', scrollY > (d.body.classList.contains('is-dark') ? 60 : 41)); }
  addEventListener('scroll', hd, { passive: true }); hd();
  /* loops: load near the screen, play only on screen */
  $$('video[data-loop]').forEach(function (v) {
    var src = phone && v.dataset.srcM || v.dataset.src; if (+v.dataset.loop > innerWidth) return;
    v.addEventListener('playing', function () { v.classList.add('is-on'); });
    if (rm) { v.removeAttribute('autoplay'); return; }
    new IntersectionObserver(function (e) { if (e[0].isIntersecting && !v.src) { v.preload = 'auto'; v.src = src; } }, { rootMargin: '900px 0px' }).observe(v);
    var vis = false, go = function () { if (vis && v.paused && v.src) { var p = v.play(); if (p) p.catch(function () {}); } };
    v.addEventListener('canplay', go);
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (vis) go(); else v.pause(); }, { threshold: .05 }).observe(v);
  });
  /* very wide windows: each half of the film goes to its own edge, at real size */
  (function () {
    var c = $('.luz__r'); if (!c) return; var x = c.getContext('2d'), v = $('.luz__v'), i = $('.luz__i img'), wide = matchMedia('(min-width:3841px)');
    function img() { if (wide.matches && i.naturalWidth === 3840) x.drawImage(i, 1920, 0, 1920, 1080, 0, 0, 1920, 1080); }
    if (i.complete) img(); i.addEventListener('load', img); wide.addEventListener('change', img);
    if (rm || !v.requestVideoFrameCallback) return;
    (function f() { if (wide.matches && v.videoWidth === 3840) x.drawImage(v, 1920, 0, 1920, 1080, 0, 0, 1920, 1080); v.requestVideoFrameCallback(f); })();
  })();
  /* scroll film */
  $$('[data-film]').forEach(function (s) {
    var cv = $('canvas', s), cx = cv.getContext('2d'), two = $('.film__two', s), tx = two.getContext('2d'), P2 = [266, 44, 90, 145, 145], l2 = '', caps = $$('.film__t > div', s), still = $('.film__still', s);
    if (rm) { s.classList.add('is-static'); still.src = root + 'v2/img/mediofirme.webp'; return; }
    var N = 267, dir = s.dataset.film + (phone ? 'm/' : 'd/'), im = new Array(N), ok = new Array(N);
    if (phone) { cv.width = 760; cv.height = 760; }
    /* [first, last, start, end] of each shot over the section, with a hold before the next one */
    var K = [[0, 44, .0, .15], [64, 90, .20, .31], [104, 145, .40, .54], [146, 211, .59, .74], [212, 266, .78, .96]];
    var cut = [.19, .39, .58, .77], cur = -1, tgt = 0, run = false, last = '';
    function pos(p) {
      for (var i = 0; i < cut.length && p >= cut[i]; i++);
      var k = K[i], t = Math.max(0, Math.min(1, (p - k[2]) / (k[3] - k[2]))), dim = 1;
      if (i === 4) dim = Math.min(1, (p - cut[3]) / .03); else if (i === 3) dim = Math.min(1, (cut[3] - p) / .025);
      return { f: k[0] + t * (k[1] - k[0]), i: i, dim: Math.max(0, dim) };
    }
    function near(n, a, b) { for (var r = 0; r < N; r++) { if (n - r >= a && ok[n - r]) return n - r; if (n + r <= b && ok[n + r]) return n + r; } return -1; }
    function draw(p) {
      var q = pos(p), n = Math.floor(q.f), k = K[q.i], a = near(n, k[0], k[1]), fr = q.f - n; if (a < 0) return;
      var key = [a, q.dim.toFixed(2), q.i === 4 ? fr.toFixed(2) : 0].join(); if (key !== last) {
        last = key; cx.globalAlpha = 1; cx.drawImage(im[a], 0, 0, cv.width, cv.height);
        if (q.i === 4 && a === n && ok[n + 1]) { cx.globalAlpha = fr; cx.drawImage(im[n + 1], 0, 0, cv.width, cv.height); }
        if (q.dim < 1) { cx.globalAlpha = 1 - q.dim; cx.fillStyle = '#000'; cx.fillRect(0, 0, cv.width, cv.height); }
        cv.classList.add('is-on');
      }
      if (innerWidth >= 4700) { var z = near(P2[q.i], P2[q.i] === 266 ? 212 : K[Math.max(0, q.i === 4 ? 2 : q.i - 1)][0], P2[q.i]); if (z > -1 && z !== l2) { l2 = z; tx.drawImage(im[z], 0, 0, 1920, 1080); } }
      if (s.dataset.cap !== String(q.i)) { s.dataset.cap = q.i; caps.forEach(function (c, j) { c.classList.toggle('on', j === q.i); }); }
    }
    function want() { var r = s.getBoundingClientRect(), h = r.height - innerHeight; return Math.max(0, Math.min(1, -r.top / h)); }
    function tick() { if (cur < 0 || Math.abs(tgt - cur) > .25) cur = tgt; cur += (tgt - cur) * .22; if (Math.abs(tgt - cur) < .0004) cur = tgt; draw(cur); if (cur !== tgt) requestAnimationFrame(tick); else run = false; }
    function go() { tgt = want(); if (!run) { run = true; requestAnimationFrame(tick); } }
    addEventListener('scroll', go, { passive: true }); addEventListener('resize', go);
    /* coarse pass first so any jump has a picture, then fill in */
    var order = [], seen = {}; [16, 8, 4, 2, 1].forEach(function (st) { for (var i = 0; i < N; i += st) if (!seen[i] && K.some(function (k) { return i >= k[0] && i <= k[1]; })) { seen[i] = 1; order.push(i); } }); order = K.map(function (k) { return k[0]; }).concat(order.filter(function (i) { return !K.some(function (k) { return k[0] === i; }); }));
    var at = 0; function next() { if (at >= order.length) return; var i = order[at++]; if (im[i]) return next(); var m = im[i] = new Image(); m.onload = function () { (m.decode ? m.decode() : Promise.resolve()).catch(function () {}).then(function () { ok[i] = true; last = ''; go(); next(); }); }; m.onerror = next; m.src = dir + ('00' + i).slice(-3) + '.webp'; }
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); for (var i = 0; i < 8; i++) next(); } }, { rootMargin: '1200px 0px' }).observe(s);
    window.__film = { ready: function () { return ok.filter(Boolean).length; }, n: order.length };
  });
  /* panels */
  var open = null, back = null;
  function show(id) { var e = $('#' + id); if (!e || open === e) return; if (open) hide(true); back = d.activeElement; open = e; e.inert = false; e.classList.add('on'); d.documentElement.classList.add('lock'); $('.veil').classList.add('on'); var f = $('input', e) || $('button', e); setTimeout(function () { f && f.focus({ preventScroll: true }); }, 60); $$('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); }); }
  function hide(keep) { if (!open) return; var id = open.id; open.classList.remove('on'); open.inert = true; open = null; $('.veil').classList.remove('on'); d.documentElement.classList.remove('lock'); $$('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); if (!keep && back && back.focus) back.focus({ preventScroll: true }); }
  d.addEventListener('click', function (e) { var o = e.target.closest('[data-open]'); if (o) return show(o.dataset.open); if (e.target.closest('[data-close]')) hide(); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hide();
    if (e.key === 'Tab' && open) { var f = $$('a[href],button:not([disabled]),input', open).filter(function (x) { return x.offsetParent; }); if (!f.length) return; if (e.shiftKey && (d.activeElement === f[0] || f.indexOf(d.activeElement) < 0)) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  });
  addEventListener('dl:open-cart', function () { show('cart'); });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var pbase = $('[data-results]').dataset.prod;
  function lines(D) {
    $('[data-foot]').hidden = !D.count; var b = $('[data-lines]'), over = D.items.filter(function (i) { return i.qty > 9; })[0]; if (over) return DLCart.set(over.id, 9); // nine of each at most, as on the product page
    if (!D.count) { b.innerHTML = '<p class="empty">Tu carrito está vacío</p><a class="btn btn--g" href="' + pbase + 'colchon-two-perfect.html">Conoce el Two Perfect</a>'; return; }
    b.innerHTML = D.items.map(function (i) { var r = ref(i.handle, DL_P[i.handle].v.filter(function (v) { return String(v.id) === String(i.id); })[0]), src = r.img ? r.img + '-640.webp' : i.img; return '<div class="ln"><a href="' + pbase + i.handle + '.html"><img src="' + root + pic2(src) + '" width="96" height="96" alt=""></a><div><b>' + esc(i.name) + '</b><span>' + esc(i.variant) + '</span>' + (r.txt ? '<span class="ln__r">' + esc(r.txt) + '</span>' : '') + '<div class="ln__q"><button data-set="' + i.id + '" data-n="' + (i.qty - 1) + '" aria-label="Quitar uno">−</button><output>' + i.qty + '</output><button data-set="' + i.id + '" data-n="' + (i.qty + 1) + '" aria-label="Agregar uno"' + (i.qty > 8 ? ' disabled' : '') + '>+</button></div></div><div class="ln__p"><b>' + DLCart.money(i.price * i.qty) + '</b>' + (i.compare ? '<s>' + DLCart.money(i.compare * i.qty) + '</s>' : '') + '<button data-set="' + i.id + '" data-n="0">Quitar</button></div></div>'; }).join('');
  }
  addEventListener('dl:cart', function (e) { lines(e.detail); });
  lines({ items: DLCart.items(), count: DLCart.count() });
  d.addEventListener('click', function (e) { // the list is redrawn, so put the focus back where it was
    var b = e.target.closest('[data-set]'); if (!b) return; var id = b.dataset.set, l = b.getAttribute('aria-label'); DLCart.set(id, +b.dataset.n);
    var n = $$('[data-lines] [data-set="' + id + '"]').filter(function (x) { return x.getAttribute('aria-label') === l; })[0]; if (!n || n.disabled) n = $('#cart h2'); n.focus({ preventScroll: true }); // a removed line sends the focus to the title, where Enter does nothing
  });
  /* search */
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function find() { var q = norm($('#q').value.trim()), w = q.split(/\s+/), hs = Object.keys(DL_P).filter(function (h) { var t = ' ' + norm(DL_P[h].n + ' ' + DL_P[h].c + ' ' + DL_P[h].v.map(function (v) { return v.t; }).join(' ')).replace(/[^a-z0-9]+/g, ' '); return !q || w.every(function (x) { return t.indexOf(' ' + x.replace(/s$/, '')) > -1; }); }); if (!q) hs = hs.slice(0, 6); $('[data-results]').innerHTML = hs.length ? hs.map(function (h) { var p = DL_P[h], a = p.v.filter(function (v) { return v.a; }); return '<a href="' + pbase + h + '.html"><img src="' + root + pic2(p.img) + '-640.webp" srcset="' + root + pic2(p.img) + '-640.webp 640w, ' + root + pic2(p.img) + '-1400.webp 1400w" sizes="(max-width:700px) 46vw, (max-width:3399px) 340px, 16vw" width="200" height="200" alt="" loading="lazy"><b>' + esc(p.n) + '</b><span>' + (a.length ? DLCart.money(Math.min.apply(0, a.map(function (v) { return v.p; }))) : 'Agotado') + '</span></a>'; }).join('') : '<p>No encontramos nada con ese nombre. Prueba con "almohada" o "sábanas".</p>'; }
  $('#q').addEventListener('input', find); find();
  $('#q').addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var a = $('[data-results] a'); if (a) a.focus(); });
  var mail = function (s) { return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(s.trim()); }, tel = function (s) { if (/[^\d\s()+.-]/.test(s)) return ''; var n = s.replace(/\D/g, ''); if (n.length > 10) n = n.replace(/^521?/, ''); return n.length === 10 && !/^(\d)\1+$/.test(n) ? n : ''; };
  /* newsletter: local only */
  $$('[data-news]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', f), m = $('.news__m', f); if (!mail(i.value)) { m.textContent = 'Revisa tu correo, parece incompleto.'; i.focus(); return; } $('.news__f', f).hidden = true; m.textContent = 'Listo, gracias. Nos vemos en tu correo.'; }); });
  /* trio */
  $$('[data-trio]').forEach(function (t) { var c = $$('.trio__c', t), set = function (x) { c.forEach(function (y) { y.classList.toggle('on', y === x); }); }; c.forEach(function (x) { x.addEventListener('mouseenter', function () { set(x); }); x.addEventListener('focus', function () { set(x); }); }); });
  /* category picker */
  $$('[data-pick]').forEach(function (p) { var b = $$('.pick__b', p), im = $$('.pick__r img', p), n = b.length, a = $('.btn', p); b.forEach(function (x, i) { var f = function () { b.forEach(function (y) { y.classList.toggle('on', y === x); y.setAttribute('aria-pressed', y === x); }); im.forEach(function (y, j) { y.classList.toggle('on', j % n === i); }); $('.pick__d', p).textContent = x.dataset.d; a.href = x.dataset.h; a.textContent = 'Ver ' + x.dataset.n; }; x.addEventListener('click', f); x.addEventListener('mouseenter', f); }); });
  /* reviews rail */
  $$('[data-rail]').forEach(function (r) { var t = $('.rail__t', r); $$('.rb', r).forEach(function (b) { b.addEventListener('click', function () { t.scrollBy({ left: b.dataset.dir * (t.firstElementChild.offsetWidth + 16), behavior: rm ? 'auto' : 'smooth' }); }); }); var up = function () { $$('.rb', r)[0].disabled = t.scrollLeft < 4; $$('.rb', r)[1].disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 4; $('.rail__n', r).hidden = t.scrollWidth <= t.clientWidth + 4; }; t.addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); up(); });
  /* product page */
  var P = $('[data-pdp]');
  if (P) {
    if (innerWidth > 3840 && !$('.acc details[open]')) $('.acc details').open = true;
    var h = P.dataset.pdp, vs = DL_P[h].v, main = $('.gal__m img'), th = $$('.gal__t button'), sel = vs.filter(function (v) { return String(v.id) === $('[data-variant-selected]').value; })[0], o = sel.o.slice();
    var pic = function (b) { th.forEach(function (x) { x.classList.toggle('on', x === b); }); main.src = b.dataset.full; main.alt = b.dataset.alt || DL_P[h].n; };
    th.forEach(function (b) { b.addEventListener('click', function () { pic(b); $('[data-ref]').hidden = true; }); });
    var paint = function (photo) {
      var v = vs.filter(function (x) { return x.o.join('|') === o.join('|'); })[0], can = v && v.a;
      $$('.opt').forEach(function (f, i) { $('[data-optv]', f).textContent = o[i]; $$('button', f).forEach(function (b) { var t = o.slice(); t[i] = b.dataset.v; var m = vs.filter(function (x) { return x.o.join('|') === t.join('|'); })[0]; b.setAttribute('aria-pressed', o[i] === b.dataset.v); b.classList.toggle('off', !(m && m.a)); }); });
      if (v) { $$('[data-price]').forEach(function (e) { e.textContent = DLCart.money(v.p); }); $('[data-compare]').hidden = $('[data-off]').hidden = !v.c; if (v.c) { $('[data-compare]').textContent = DLCart.money(v.c); $('[data-off]').textContent = Math.round(100 * (1 - v.p / v.c)) + '% menos'; } $$('[data-vname]').forEach(function (e) { e.textContent = corto(v); }); $('[data-variant-selected]').value = v.id; }
      $$('[data-buy]').forEach(function (b) { b.disabled = !can; b.textContent = can ? 'Agregar' : 'Agotado'; if (v) b.setAttribute('data-variant', v.id); });
      if (!v) $$('[data-vname]').forEach(function (e) { e.textContent = corto({ t: 'x', o: o }); });
      if (v) { // no photo of this one: show the closest and say so
        var ph = ref(h, v), rf = $('[data-ref]'), txt = ph.txt;
        if (photo || !v.img) { var q = th.filter(function (b) { return b.dataset.key === ph.img; })[0]; if (q) pic(q); }
        rf.textContent = txt; rf.hidden = !txt;
      }
    };
    $$('.opt').forEach(function (f, i) { $$('button', f).forEach(function (b) { b.addEventListener('click', function () { o[i] = b.dataset.v; paint(true); }); }); }); paint();
    $$('[data-q]').forEach(function (b) { b.addEventListener('click', function () { var q = $('#qty'); q.textContent = Math.max(1, Math.min(9, +q.textContent + +b.dataset.q)); }); });
    var fl = $('[data-float]'); new IntersectionObserver(function (e) { var on = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; fl.classList.toggle('on', on); fl.inert = !on; d.body.classList.toggle('has-float', on); }).observe(P);
    var lb = $('[data-lb]'); $('[data-zoom]').addEventListener('click', function () { $('img', lb).src = main.src; $('img', lb).alt = main.alt; lb.showModal(); }); lb.addEventListener('click', function () { lb.close(); });
  }
  $$('[data-steps]').forEach(function (s) { var v = $('video', s), b = $$('button', s), T = b.map(function (x) { return +x.dataset.s; }).concat(7.917), raf; function up() { var t = v.currentTime; b.forEach(function (x, i) { var on = t >= T[i] && t < T[i + 1]; x.classList.toggle('on', on); $('i', x).style.transform = 'scaleX(' + (on ? (t - T[i]) / (T[i + 1] - T[i]) : 0) + ')'; }); if (!v.paused) raf = requestAnimationFrame(up); } v.addEventListener('play', function () { cancelAnimationFrame(raf); up(); }); b.forEach(function (x, i) { x.addEventListener('click', function () { if (!v.src) { v.src = v.dataset.src; } v.currentTime = T[i] + .02; up(); }); }); });
  $$('[data-mix]').forEach(function (m) { $$('[data-side]', m).forEach(function (b) { b.addEventListener('click', function () { var n = b.dataset.now === 'medio' ? 'firme' : 'medio'; b.dataset.now = n; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); setTimeout(function () { $$('img', b).forEach(function (i) { i.classList.toggle('on', i.dataset.f === n); }); }, rm ? 0 : 240); $('[data-' + b.dataset.side + ']', m.querySelector('.mix__o')).textContent = (b.dataset.side === 'a' ? 'Tu lado, ' : 'Su lado, ') + n + '.'; }); }); });
  /* collection */
  var col = $('[data-col]');
  if (col) {
    var grid = $('[data-grid]', col), cards = $$('.card', grid), st = { size: [], color: [], avail: false, sort: '' };
    var SZ = ['Individual', 'Matrimonial', 'Queen', 'King', 'Estándar', 'Body', 'Cuna'];
    var CL = { Blanco: ['blanco|marfil', '#fff'], Beige: ['arena|beige|sand|almendra', '#d3c2ab'], Gris: ['gris|grafito', '#7d8285'], Negro: ['negro', '#1b1b1b'], Azul: ['azul', '#33527e'], Verde: ['verde', '#6f7f56'], Rosa: ['rosa', '#e2b9b6'], Naranja: ['naranja', '#c0623a'] };
    var info = cards.map(function (c, i) {
      var p = DL_P[c.dataset.h], v = p.v.map(function (x) { var t = norm(x.o.join(' | ')); return { a: x.a, img: x.img, s: SZ.filter(function (z) { return new RegExp('(^|\\| )' + norm(z)).test(t); }), c: Object.keys(CL).filter(function (k) { return new RegExp(CL[k][0]).test(t); }), p: x.p }; });
      var a = v.filter(function (x) { return x.a; }); return { el: c, i: i, v: v, n: p.n, a: !!a.length, p: Math.min.apply(0, (a.length ? a : v).map(function (x) { return x.p; })), im: $('img', c), src: $('img', c).getAttribute('src'), set: $('img', c).getAttribute('srcset') };
    });
    var hit = function (x) { return function (v) { return (!st.size.length || st.size.some(function (z) { return v.s.indexOf(z) > -1; })) && (!st.color.length || st.color.some(function (z) { return v.c.indexOf(z) > -1; })) && (!st.avail || v.a); }; };
    var apply = function () {
      var n = 0; info.forEach(function (x) {
        var m = x.v.filter(hit()), on = m.length > 0; x.el.hidden = !on; if (on) n++;
        var w = st.color.length && on && (m.filter(function (v) { return v.a && v.img; })[0] || m.filter(function (v) { return v.img; })[0]);
        if (w) { var u = root + pic2(w.img); x.im.srcset = u + '-640.webp 640w, ' + u + '-1400.webp 1400w'; x.im.src = u + '-640.webp'; } else if (x.im.getAttribute('src') !== x.src) { x.im.srcset = x.set; x.im.src = x.src; }
      });
      info.slice().sort(function (a, b) { if (st.sort && a.a !== b.a) return a.a ? -1 : 1; return st.sort === 'asc' ? a.p - b.p : st.sort === 'desc' ? b.p - a.p : st.sort === 'az' ? a.n.localeCompare(b.n, 'es') : a.i - b.i; }).forEach(function (x) { grid.appendChild(x.el); });
      $('[data-count]').textContent = n + (n === 1 ? ' producto' : ' productos'); $('[data-none]').hidden = n > 0; $('.flt__x').hidden = !(st.size.length || st.color.length || st.avail);
      $$('.flt__d', col).forEach(function (f) { var l = st[f.dataset.f]; $('summary b', f).textContent = l.length ? l.length === 1 ? l[0] : l.length : ''; $$('input', f).forEach(function (i) { i.checked = l.indexOf(i.value) > -1; }); });
      $('[data-avail]').checked = st.avail; $('[data-sort]').value = st.sort;
      var q = new URLSearchParams(location.search); [['talla', st.size.join(',')], ['color', st.color.join(',')], ['disponibles', st.avail ? '1' : ''], ['orden', st.sort]].forEach(function (k) { k[1] ? q.set(k[0], k[1]) : q.delete(k[0]); }); var qs = q.toString(); history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    };
    var opt = { size: SZ.filter(function (z) { return info.some(function (x) { return x.v.some(function (v) { return v.s.indexOf(z) > -1; }); }); }), color: Object.keys(CL).filter(function (z) { return info.some(function (x) { return x.v.some(function (v) { return v.c.indexOf(z) > -1; }); }); }) };
    $$('.flt__d', col).forEach(function (f) { var k = f.dataset.f; if (opt[k].length < 2) { f.hidden = true; return; } $('div', f).innerHTML = opt[k].map(function (z) { return '<label><input type="checkbox" value="' + z + '">' + (k === 'color' ? '<i style="background:' + CL[z][1] + '"></i>' : '') + z + '</label>'; }).join(''); f.addEventListener('change', function (e) { var l = st[k], v = e.target.value, at = l.indexOf(v); at > -1 ? l.splice(at, 1) : l.push(v); apply(); }); f.addEventListener('toggle', function () { if (f.open) $$('.flt__d[open]', col).forEach(function (g) { if (g !== f) g.open = false; }); }); });
    d.addEventListener('click', function (e) { $$('.flt__d[open]', col).forEach(function (f) { if (!f.contains(e.target)) f.open = false; }); });
    col.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; $$('.flt__d[open]', col).forEach(function (f) { f.open = false; $('summary', f).focus(); }); var o = $('.card__v', col); if (o) shut(o.closest('.card'), true); });
    $('[data-avail]').addEventListener('change', function () { st.avail = this.checked; apply(); }); $('[data-sort]').addEventListener('change', function () { st.sort = this.value; apply(); });
    $$('[data-clear]', col).forEach(function (b) { b.addEventListener('click', function () { st.size = []; st.color = []; st.avail = false; apply(); $('.flt summary', col).focus(); }); });
    var u = new URLSearchParams(location.search), li = function (k, o) { return (u.get(k) || '').split(',').filter(function (x) { return o.indexOf(x) > -1; }); }; st.size = li('talla', opt.size); st.color = li('color', opt.color); st.avail = u.get('disponibles') === '1'; st.sort = ['asc', 'desc', 'az'].indexOf(u.get('orden')) > -1 ? u.get('orden') : '';
    if (!info.some(function (x) { return !x.a || x.v.some(function (v) { return !v.a; }); })) $('.flt__c').hidden = true;
    apply();
    /* choose the size inside the card */
    var shut = function (c, foc) { var x = $('.card__v', c), b = $('[data-pickv]', c); if (!x) return; x.remove(); b.hidden = false; b.setAttribute('aria-expanded', 'false'); if (foc) b.focus(); };
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pickv]'); if (!b) return; var c = b.closest('.card'), p = DL_P[c.dataset.h], names = c.dataset.o ? c.dataset.o.split('|') : [], pre = p.v.filter(function (v, i) { return v.a && info[cards.indexOf(c)].v.filter(hit()).indexOf(info[cards.indexOf(c)].v[i]) > -1; }).sort(function (a, b) { return a.p - b.p; })[0] || p.v.filter(function (v) { return v.a; }).sort(function (a, b) { return a.p - b.p; })[0], o = pre.o.slice();
      $$('.card', grid).forEach(function (k) { shut(k); });
      var f = d.createElement('div'); f.className = 'card__v'; b.after(f); b.hidden = true; b.setAttribute('aria-expanded', 'true');
      var ok = function (i, val) { return p.v.some(function (v) { return v.a && v.o[i] === val && v.o.slice(0, i).join('|') === o.slice(0, i).join('|'); }); };
      var draw = function (foc) {
        for (var i = 0; i < o.length; i++) if (!ok(i, o[i])) o[i] = p.v.filter(function (v) { return v.a && v.o.slice(0, i).join('|') === o.slice(0, i).join('|'); })[0].o[i];
        var v = p.v.filter(function (x) { return x.o.join('|') === o.join('|'); })[0];
        f.innerHTML = o.map(function (val, i) { var l = []; p.v.forEach(function (x) { if (l.indexOf(x.o[i]) < 0) l.push(x.o[i]); }); return '<select aria-label="Opción ' + (i + 1) + ' de ' + esc(p.n) + '" data-i="' + i + '">' + l.map(function (x) { var a = ok(i, x); return '<option value="' + esc(x) + '"' + (x === val ? ' selected' : '') + (a ? '' : ' disabled') + '>' + esc(x) + (a ? '' : ', agotado') + '</option>'; }).join('') + '</select>'; }).join('') + '<button class="card__q" data-add-to-cart="' + c.dataset.h + '" data-variant="' + v.id + '">Agregar <span>' + DLCart.money(v.p) + '</span></button>';
        if (foc > -1) $$('select', f)[foc].focus();
        if (v.img && foc > -1) { var m = $('img', c), w = root + pic2(v.img); m.srcset = w + '-640.webp 640w, ' + w + '-1400.webp 1400w'; m.src = w + '-640.webp'; }
      };
      f.addEventListener('change', function (e) { var i = +e.target.dataset.i; o[i] = e.target.value; draw(i); }); draw(-1); $('select', f).focus();
    });
  }
  /* business form: opens WhatsApp with the text ready, never sends */
  var bz = $('[data-biz]');
  if (bz) bz.addEventListener('submit', function (e) {
    e.preventDefault(); var m = $('.frm__m', bz), bad = $$('input,textarea', bz).filter(function (x) { var no = !x.value.trim() || (x.id === 'be' && !mail(x.value)) || (x.id === 'bt' && !tel(x.value)); x.setAttribute('aria-invalid', no); return no; })[0];
    if (bad) { m.textContent = bad.id === 'be' ? 'Revisa tu correo, parece incompleto.' : bad.id === 'bt' ? 'Escribe tu teléfono a 10 dígitos.' : 'Falta: ' + $('label[for="' + bad.id + '"]', bz).textContent.toLowerCase().replace(/[¿?]/g, '') + '.'; bad.focus(); return; }
    m.textContent = ''; var g = function (n) { return bz.elements[n].value.trim(); };
    var url = 'https://wa.me/' + bz.dataset.biz + '?text=' + encodeURIComponent('Hola, quiero una cotización para mi negocio.\nNombre: ' + g('nombre') + '\nCorreo: ' + g('correo') + '\nTeléfono: ' + g('telefono') + '\n' + g('mensaje'));
    if (new URLSearchParams(location.search).has('test')) { window.__wa = url; return; } window.open(url, '_blank', 'noopener');
  });
  /* help: open the first answer of the topic in the address */
  if ($('.hlp')) { var hs = function () { var t = location.hash && $(location.hash), x = t && $('details', t); if (x) x.open = true; }; addEventListener('hashchange', hs); hs(); }
})();
