/* Analytics consent.
 *
 * Google Analytics and Microsoft Clarity used to load on every page as the
 * document parsed, which set their cookies before the visitor had any say.
 * Clarity in particular records sessions, so it is not something to switch on
 * by default. Nothing here loads until someone chooses, the choice is
 * remembered, and declining means the tags are never requested at all rather
 * than loaded and told to behave.
 *
 * The notice says what it does in one line. Naming the vendors and spelling
 * out that nothing runs without consent belongs in the privacy policy, which
 * it links to; in a banner it reads as a system explaining itself.
 */
(function () {
  'use strict';

  var GA_ID = 'G-MP2RCP67NP';
  var CLARITY_ID = 'z992bceuor';
  var KEY = 'pc-analytics-consent';
  var GRANTED = 'granted';
  var DENIED = 'denied';

  /* Storage can throw outright in a private window or with site data blocked,
     so every read and write is guarded and the page works without it. The
     cost of a failed read is that the banner asks again next visit. */
  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* ignore */ }
  }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;

    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);

    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function el(tag, style, text) {
    var n = document.createElement(tag);
    if (style) n.setAttribute('style', style);
    if (text) n.textContent = text;
    return n;
  }

  var banner = null;
  function dismiss() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function decide(value) {
    write(value);
    dismiss();
    if (value === GRANTED) loadAnalytics();
  }

  var BTN = 'font-family:\'JetBrains Mono\',ui-monospace,monospace;font-size:11.5px;' +
            'font-weight:500;letter-spacing:0.07em;padding:10px 18px;border-radius:9px;' +
            'cursor:pointer;white-space:nowrap;line-height:1;';

  function showBanner() {
    banner = el('div', 'position:fixed;left:0;right:0;bottom:0;z-index:9998;' +
      'display:flex;justify-content:center;padding:14px 16px;' +
      'padding-bottom:calc(14px + env(safe-area-inset-bottom,0px));' +
      'pointer-events:none;');
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Analytics consent');

    var card = el('div', 'pointer-events:auto;display:flex;flex-wrap:wrap;' +
      'align-items:center;gap:14px 18px;max-width:880px;width:100%;' +
      'background:#ffffff;border:1px solid rgba(26,26,26,0.12);border-radius:14px;' +
      'box-shadow:0 8px 30px rgba(0,0,0,0.16);padding:16px 18px;box-sizing:border-box;');

    var copy = el('div', 'flex:1 1 320px;min-width:0;font-family:\'Inter\',system-ui,sans-serif;' +
      'font-size:13.5px;line-height:1.55;color:#1a1a1a;');
    copy.appendChild(document.createTextNode(
      'We use cookies to see how this site is used, including session recording. '));
    var link = el('a', 'color:#1567FE;text-decoration:underline;', 'Privacy policy');
    link.href = '/privacy';
    copy.appendChild(link);
    copy.appendChild(document.createTextNode('.'));

    var actions = el('div', 'display:flex;gap:10px;flex:0 0 auto;');

    var no = el('button', BTN + 'background:#ffffff;color:#1a1a1a;' +
      'border:1px solid rgba(26,26,26,0.22);', 'DECLINE');
    no.type = 'button';
    no.addEventListener('click', function () { decide(DENIED); });

    var yes = el('button', BTN + 'background:#1567FE;color:#ffffff;border:none;', 'ALLOW');
    yes.type = 'button';
    yes.addEventListener('click', function () { decide(GRANTED); });

    actions.appendChild(no);
    actions.appendChild(yes);
    card.appendChild(copy);
    card.appendChild(actions);
    banner.appendChild(card);
    document.body.appendChild(banner);
  }

  function start() {
    var stored = read();
    if (stored === GRANTED) { loadAnalytics(); return; }
    if (stored === DENIED) return;

    /* Global Privacy Control is a legally recognised opt-out signal in several
       US states. Treat it as a decline rather than asking again. */
    if (navigator.globalPrivacyControl === true) { write(DENIED); return; }

    showBanner();
  }

  /* Let the privacy policy offer a way back in, and give anyone a way to
     change their mind from the console. */
  window.pcConsent = {
    get: function () { return read(); },
    allow: function () { decide(GRANTED); },
    deny: function () { decide(DENIED); },
    reset: function () {
      try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      dismiss();
      if (document.body) showBanner();
    }
  };

  /* The privacy policy's "change your choice" control lives inside that
     page's component block, which is re-rendered by its own runtime and
     strips inline handlers. Delegating from the document survives that, and
     any later re-render. */
  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.getAttribute && el.getAttribute('data-pc-consent-reset') !== null) {
        e.preventDefault();
        window.pcConsent.reset();
        return;
      }
      el = el.parentNode;
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
