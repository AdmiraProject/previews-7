/* Dreamlab shared cart (all versions). Data: window.DL_P. API: DLCart.add(handle,variantId?,qty) .set(id,qty) .remove(id) .items() .count() .subtotal() .money(x) .checkoutUrl() .open()
   Events on window: 'dl:cart' {items,count,subtotal,added} on every change and once on load; 'dl:open-cart'.
   Markup: [data-add-to-cart="handle"] (+ data-variant, data-qty-input), [data-cart-count], [data-cart-subtotal], [data-checkout].
   Checkout goes to the real store: dreamlab.mx/cart/ID:QTY. With ?test=1 the URL is only stored in window.__dlCheckout.
   Sold-out variants are never added. Each version draws its own drawer. */
(function () {
  var KEY = 'dl-cart-v1';
  var root = (document.body && document.body.getAttribute('data-root')) || '';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  var cart = load();
  function find(id) { for (var h in DL_P) { var vs = DL_P[h].v; for (var i = 0; i < vs.length; i++) if (String(vs[i].id) === String(id)) return { h: h, v: vs[i] }; } return null; }
  function money(x) { return '$' + Math.floor(Number(x)).toLocaleString('es-MX'); }
  function items() {
    return cart.map(function (l) {
      var f = find(l.id); if (!f) return null; var p = DL_P[f.h];
      return { handle: f.h, id: l.id, qty: l.qty, name: p.n, line: p.c, variant: f.v.t, price: f.v.p, compare: f.v.c, img: (f.v.img || p.img) + '-640.webp' };
    }).filter(Boolean);
  }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return items().reduce(function (a, i) { return a + i.price * i.qty; }, 0); }
  function emit(added) {
    save(cart);
    var d = { items: items(), count: count(), subtotal: subtotal(), added: added || null };
    document.querySelectorAll('[data-cart-count]').forEach(function (e) { e.textContent = d.count; e.classList.toggle('is-empty', !d.count); });
    document.querySelectorAll('[data-cart-subtotal]').forEach(function (e) { e.textContent = money(d.subtotal); });
    window.dispatchEvent(new CustomEvent('dl:cart', { detail: d }));
  }
  var API = {
    root: root, money: money,
    add: function (h, vid, qty) {
      var p = DL_P[h]; if (!p) return; vid = vid || (p.v.filter(function (x) { return x.a; })[0] || {}).id; qty = qty || 1; if (!vid || !find(vid) || !find(vid).v.a) return;
      var l = cart.filter(function (x) { return String(x.id) === String(vid); })[0];
      if (l) l.qty += qty; else cart.push({ id: vid, qty: qty });
      emit({ handle: h, id: vid, qty: qty });
    },
    set: function (id, qty) { cart = cart.map(function (l) { if (String(l.id) === String(id)) l.qty = qty; return l; }).filter(function (l) { return l.qty > 0; }); emit(); },
    remove: function (id) { API.set(id, 0); },
    clear: function () { cart = []; emit(); },
    items: items, count: count, subtotal: subtotal,
    checkoutUrl: function () { var c = cart.map(function (l) { return l.id + ':' + l.qty; }).join(','); return 'https://dreamlab.mx/cart/' + c; },
    checkout: function () { if (!cart.length) return; if (/[?&]test=1/.test(location.search)) { window.__dlCheckout = API.checkoutUrl(); return; } location.href = API.checkoutUrl(); },
    open: function () { window.dispatchEvent(new CustomEvent('dl:open-cart')); }
  };
  window.DLCart = API;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add-to-cart]');
    if (b) {
      e.preventDefault();
      var q = 1, qi = b.getAttribute('data-qty-input'); if (qi) { var el = document.querySelector(qi); if (el) q = parseInt(el.value || el.textContent, 10) || 1; }
      var vid = b.getAttribute('data-variant') || (document.querySelector('[data-variant-selected]') || {}).value || null;
      if (b.getAttribute('data-variant')) vid = b.getAttribute('data-variant');
      API.add(b.getAttribute('data-add-to-cart'), vid, q); API.open(); return;
    }
    var c = e.target.closest('[data-checkout]'); if (c) { e.preventDefault(); API.checkout(); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { emit(); }); else emit();
})();
