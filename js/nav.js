/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — nav.js
 *   Shared navigation utilities — runs on every page.
 *   Sets the active nav button based on current page filename.
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  /* ── Mark active nav item ─────────────────────────────── */
  var page = window.location.pathname.split('/').pop() || 'index.html';

  var map = {
    'index.html':     'nav-home',
    'locations.html': 'nav-locations',
    'menu.html':      'nav-menu',
    'booking.html':   'nav-booking',
    'about.html':     'nav-about'
  };

  var activeId = map[page];
  if (activeId) {
    var btn = document.getElementById(activeId);
    if (btn) btn.classList.add('active');
  }

  /* ── Toast helper ─────────────────────────────────────── */
  window.showToast = function (msg, isError) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.style.background = isError
      ? '#333'
      : 'linear-gradient(135deg,#d4af37,#b8942e)';
    t.style.color = isError ? '#f5f5dc' : '#0f0f0f';
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 3200);
  };

})();
