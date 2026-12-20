// Métricas privadas de Proyecto Ja (Umami, sin cookies).
// Registra clics en WhatsApp, correo, enlaces externos y descargas.
(function () {
  function ev(nombre, datos) {
    if (window.umami && umami.track) umami.track(nombre, datos);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a || !a.href) return;
    var h = a.href;
    if (h.indexOf('wa.me') > -1) return ev('whatsapp');
    if (h.indexOf('mailto:') === 0) return ev('correo');
    if (a.hasAttribute('download') || h.indexOf('blob:') === 0 || /\.(dxf|svg|stl|pdf|zip|png)(\?|$)/i.test(h)) {
      return ev('descarga', { archivo: a.getAttribute('download') || h.split('/').pop().slice(0, 60), pagina: location.pathname });
    }
    if (a.host && a.host !== location.host) return ev('enlace-externo', { destino: a.host, pagina: location.pathname });
  }, true);
})();
