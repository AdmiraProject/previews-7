(function () {
  var f = document.querySelector('[data-negocio]'), err = f.querySelector('[data-err]');
  f.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); err.textContent = ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var malo = null;
    ['nombre', 'correo', 'telefono', 'mensaje'].forEach(function (n) { var i = f.elements[n], v = i.value.trim(), ok = v && i.checkValidity() && (n !== 'telefono' || v.replace(/\D/g, '').length >= 10); i.setAttribute('aria-invalid', !ok); if (!ok && !malo) malo = i; });
    if (malo) { err.textContent = { nombre: '¿Cómo te llamas?', correo: 'Revisa tu correo, algo le falta.', telefono: 'Escribe tu teléfono a 10 dígitos.', mensaje: 'Cuéntanos qué necesitas, aunque sea en una línea.' }[malo.name]; malo.focus(); return; }
    var g = function (n) { return f.elements[n].value.trim(); }, u = 'https://wa.me/' + f.dataset.wa + '?text=' + encodeURIComponent('Hola, Dreamlab. Soy ' + g('nombre') + ' y quiero cotizar para mi negocio.\n\n' + g('mensaje') + '\n\nCorreo: ' + g('correo') + '\nTeléfono: ' + g('telefono'));
    if (/[?&]test=1/.test(location.search)) { window.__wa = u; return; }
    window.open(u, '_blank', 'noopener');
  });
})();
