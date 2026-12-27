/* Zgoda na cookies + Piksel Meta (ładowany wyłącznie po zgodzie). */
(function () {
  var PIXEL_ID = '1237933859636071';
  var KEY = 'pg_cookie_consent'; // 'granted' | 'denied'
  var loaded = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (loaded) return; loaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function track(name, params) { if (loaded && window.fbq) window.fbq('track', name, params || {}); }

  // Kliknięcie „Kup” (link do koszyka Easytools) = InitiateCheckout
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="cart.easy.tools"]');
    if (a) track('InitiateCheckout', { value: window.PG_PRICE || 69.99, currency: 'PLN', content_name: 'Planer Gabinetu' });
    var d = e.target.closest && e.target.closest('a[href*="#demo"]');
    if (d) track('ViewContent', { content_name: 'Planer Gabinetu – demo' });
  }, true);

  function css() {
    if (document.getElementById('pg-cc-css')) return;
    var s = document.createElement('style'); s.id = 'pg-cc-css';
    s.textContent =
      '#pg-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#1f2937;' +
      'border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.15);padding:16px 18px;font:15px/1.5 inherit;font-family:inherit}' +
      '#pg-cc p{margin:0 0 12px}#pg-cc a{color:inherit;text-decoration:underline}' +
      '#pg-cc .b{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}' +
      '#pg-cc button{cursor:pointer;border-radius:10px;padding:9px 14px;font:inherit;font-weight:600;border:1px solid #d1d5db;background:#fff;color:#1f2937}' +
      '#pg-cc button.ok{background:#1f2937;border-color:#1f2937;color:#fff}';
    document.head.appendChild(s);
  }

  function banner() {
    if (document.getElementById('pg-cc')) return;
    css();
    var d = document.createElement('div'); d.id = 'pg-cc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Zgoda na pliki cookies');
    d.innerHTML =
      '<p>Za Twoją zgodą używamy Piksela Meta (Facebook, Instagram), żeby mierzyć skuteczność naszych reklam i pokazywać je osobom zainteresowanym Planerem. ' +
      'Bez zgody strona działa tak samo. Szczegóły w <a href="/polityka-prywatnosci.html#cookies">polityce prywatności</a>.</p>' +
      '<div class="b"><button type="button" class="no">Tylko niezbędne</button><button type="button" class="ok">Akceptuję</button></div>';
    d.querySelector('.ok').onclick = function () { set('granted'); d.remove(); loadPixel(); };
    d.querySelector('.no').onclick = function () { set('denied'); d.remove(); };
    document.body.appendChild(d);
  }

  // Link „Ustawienia cookies” (np. w stopce) ponownie otwiera baner
  window.pgCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    ['_fbp', '_fbc'].forEach(function (n) { document.cookie = n + '=; Max-Age=0; path=/; domain=.' + location.hostname; document.cookie = n + '=; Max-Age=0; path=/'; });
    if (loaded) { location.reload(); return; }
    banner();
  };

  function start() { var c = get(); if (c === 'granted') loadPixel(); else if (c !== 'denied') banner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
