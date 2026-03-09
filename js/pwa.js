/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — pwa.js
 *   • Registers the Service Worker
 *   • Handles the "Add to Home Screen" install prompt
 *   • Manages smooth page-transition animations
 *   • Adds iOS standalone meta helpers
 * ═══════════════════════════════════════════════════════════
 */

(function () {

  /* ── 1. Register Service Worker ───────────────────────── */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker
        .register('/sw.js')
        .then(function (reg) {
          console.log('[SW] Registered, scope:', reg.scope);
        })
        .catch(function (err) {
          console.warn('[SW] Registration failed:', err);
        });
    });
  }

  /* ── 2. Install Prompt (Add to Home Screen) ───────────── */
  var deferredPrompt = null;
  var installBanner  = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;

    /* Only show if not already installed */
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    if (localStorage.getItem('mc-install-dismissed')) return;

    showInstallBanner();
  });

  function showInstallBanner() {
    if (installBanner) return;

    installBanner = document.createElement('div');
    installBanner.id = 'install-banner';
    installBanner.innerHTML =
      '<div class="install-banner__inner">' +
        '<div class="install-banner__icon">&#10022;</div>' +
        '<div class="install-banner__text">' +
          '<strong>Add to Home Screen</strong>' +
          '<span>Install Maestro Club for the full app experience</span>' +
        '</div>' +
        '<button class="install-banner__btn" id="install-accept">Install</button>' +
        '<button class="install-banner__close" id="install-dismiss" aria-label="Dismiss">&times;</button>' +
      '</div>';

    document.body.appendChild(installBanner);

    /* Animate in */
    setTimeout(function () { installBanner.classList.add('visible'); }, 100);

    document.getElementById('install-accept').addEventListener('click', function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (result) {
        if (result.outcome === 'accepted') hideInstallBanner();
        deferredPrompt = null;
      });
    });

    document.getElementById('install-dismiss').addEventListener('click', function () {
      hideInstallBanner();
      localStorage.setItem('mc-install-dismissed', '1');
    });
  }

  function hideInstallBanner() {
    if (!installBanner) return;
    installBanner.classList.remove('visible');
    setTimeout(function () {
      if (installBanner && installBanner.parentNode) {
        installBanner.parentNode.removeChild(installBanner);
      }
      installBanner = null;
    }, 400);
  }

  /* ── 3. Page Transition: intercept nav links ──────────── */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href');

    /* Only intercept same-origin .html links */
    if (!href || href.indexOf('http') === 0) return;
    if (href.indexOf('.html') === -1 && href.indexOf('/html/') === -1) return;
    if (href.indexOf('tel:') === 0 || href.indexOf('mailto:') === 0) return;

    e.preventDefault();

    /* Slide out current page */
    var page = document.querySelector('.page');
    if (page) {
      page.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      page.style.opacity    = '0';
      page.style.transform  = 'translateY(10px)';
    }

    setTimeout(function () { window.location.href = href; }, 230);
  });

  /* ── 4. iOS Standalone Detection ─────────────────────── */
  var isIOS        = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var isStandalone = window.navigator.standalone === true;

  if (isIOS && !isStandalone && !localStorage.getItem('mc-ios-hint')) {
    /* Show a subtle iOS "add to home screen" hint after 3s */
    setTimeout(function () {
      var hint = document.createElement('div');
      hint.id  = 'ios-hint';
      hint.innerHTML =
        '<span>Tap &#9650; Share then <strong>"Add to Home Screen"</strong> to install</span>' +
        '<button onclick="this.parentNode.remove();localStorage.setItem(\'mc-ios-hint\',\'1\')">&times;</button>';
      document.body.appendChild(hint);
      setTimeout(function () { hint.classList.add('visible'); }, 50);
    }, 3000);
  }

})();
