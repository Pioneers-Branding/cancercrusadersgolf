/*
 * Cookie consent (DPDP Act 2023).
 * Analytics / advertising scripts are written in the HTML as
 *   <script type="text/plain" data-consent="analytics" [data-src="..."]>
 * and are only executed after the visitor clicks "Accept".
 * Any element with class "js-cookie-settings" reopens the banner.
 */
(function () {
  var KEY = 'ccgc_cookie_consent';
  var activated = false;

  function getChoice() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) { /* storage unavailable */ }
  }

  function activateScripts() {
    if (activated) return;
    activated = true;
    var blocked = document.querySelectorAll('script[type="text/plain"][data-consent="analytics"]');
    for (var i = 0; i < blocked.length; i++) {
      var old = blocked[i];
      var s = document.createElement('script');
      var src = old.getAttribute('data-src');
      if (src) {
        s.src = src;
        s.async = true;
      } else {
        s.text = old.text;
      }
      old.parentNode.insertBefore(s, old);
      old.parentNode.removeChild(old);
    }
  }

  function removeBanner() {
    var b = document.getElementById('cookie-banner');
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById('cookie-banner')) return;
    var b = document.createElement('div');
    b.id = 'cookie-banner';
    b.className = 'cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML =
      '<p>We use essential cookies to run this website. With your permission, we also use analytics and advertising cookies ' +
      '(Google Analytics, Google Ads, Meta Pixel) to understand site usage. You can change your choice at any time via ' +
      '"Cookie Settings" in the footer. See our <a href="privacy-policy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-reject">Reject</button>' +
      '<button type="button" class="cookie-accept">Accept</button>' +
      '</div>';
    document.body.appendChild(b);
    b.querySelector('.cookie-accept').onclick = function () {
      setChoice('accepted');
      removeBanner();
      activateScripts();
    };
    b.querySelector('.cookie-reject').onclick = function () {
      var hadAccepted = activated;
      setChoice('rejected');
      removeBanner();
      // Trackers already loaded on this page can only be stopped by reloading.
      if (hadAccepted) window.location.reload();
    };
  }

  function init() {
    var choice = getChoice();
    if (choice === 'accepted') {
      activateScripts();
    } else if (choice !== 'rejected') {
      showBanner();
    }
    var links = document.querySelectorAll('.js-cookie-settings');
    for (var i = 0; i < links.length; i++) {
      links[i].onclick = function (e) {
        e.preventDefault();
        showBanner();
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
