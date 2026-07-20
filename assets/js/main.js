// marketingcallboy.de

// Mobiles Menü
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var open = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }
})();

// Cookie-Hinweis (rein technisch, kein Tracking)
(function () {
  var KEY = 'mcb_cookie_ok';
  var banner = document.getElementById('cookie-banner');
  if (!banner) return;
  var stored;
  try { stored = window.localStorage.getItem(KEY); } catch (e) { stored = null; }
  if (!stored) {
    banner.classList.add('show');
  }
  var accept = document.getElementById('cookie-accept');
  if (accept) {
    accept.addEventListener('click', function () {
      try { window.localStorage.setItem(KEY, '1'); } catch (e) {}
      banner.classList.remove('show');
    });
  }
})();

// Jahr im Footer
(function () {
  var y = document.querySelectorAll('.js-year');
  var now = new Date().getFullYear();
  y.forEach(function (el) { el.textContent = now; });
})();
