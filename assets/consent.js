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
      '#pg-cc{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#fff;color:#2b2b2b;border-top:1px solid #d6d3d4;' +
      'box-shadow:0 -8px 24px rgba(0,0,0,.1);padding:10px 16px calc(10px + env(safe-area-inset-bottom));font:13px/1.4 inherit;font-family:inherit;' +
      'display:flex;gap:8px 20px;align-items:center;justify-content:center;flex-wrap:wrap}' +
      '#pg-cc p{margin:0;font-size:13px;line-height:1.4;max-width:640px}#pg-cc a{color:inherit;text-decoration:underline}' +
      '#pg-cc .b{display:flex;gap:8px}' +
      '#pg-cc button{cursor:pointer;border-radius:999px;min-height:40px;padding:6px 18px;font:inherit;font-size:14px;font-weight:600;border:1px solid #2b2b2b;background:#fff;color:#2b2b2b}' +
      '@media(max-width:700px){#pg-cc .b{width:100%}#pg-cc button{flex:1}body.pg-cc-on .sticky-buy{display:none!important}}';
    document.head.appendChild(s);
  }

  function banner() {
    if (document.getElementById('pg-cc')) return;
    css();
    var d = document.createElement('div'); d.id = 'pg-cc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Zgoda na pliki cookies');
    d.innerHTML =
      '<p>Za Twoją zgodą używamy Piksela Meta do pomiaru i wyświetlania reklam. <a href="/polityka-prywatnosci.html#cookies">Szczegóły</a></p>' +
      '<div class="b"><button type="button" class="no">Tylko niezbędne</button><button type="button" class="ok">Akceptuję</button></div>';
    function close() { d.remove(); document.body.classList.remove('pg-cc-on'); }
    d.querySelector('.ok').onclick = function () { set('granted'); close(); loadPixel(); };
    d.querySelector('.no').onclick = function () { set('denied'); close(); };
    document.body.appendChild(d); document.body.classList.add('pg-cc-on');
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
