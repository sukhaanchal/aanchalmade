/* Prompt Defender — activity dashboard frame ("Your library")
   Fills the whole project-page frame. A hand cursor glides across the three
   fanned folders (Text scans, Summaries, Documents) and each one fans open as
   the cursor reaches it — the real dashboard's hover, on autoplay. No hover,
   so it plays on phones. Built at a fixed design size and scaled to fit. */
(function () {
  var mounts = [].slice.call(document.querySelectorAll('[data-pd-dash]'));
  if (!mounts.length) return;

  // Real Phosphor icons (regular), matching the Prompt Defender prototype.
  var shield = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/></svg>';
  var sparkle = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144Z"/></svg>';
  var plus = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';
  var caret = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';
  // Hand cursor: Font Awesome Free "hand-pointer" (icons CC BY 4.0, code MIT) —
  // same mark as the thumbnail: solid glyph fills white, regular glyph outlines it.
  var hand = '<svg class="cur-hand" viewBox="0 0 448 512" aria-hidden="true">' +
    '<path fill="#fff" d="M128 40c0-22.1 17.9-40 40-40s40 17.9 40 40l0 148.2c8.5-7.6 19.7-12.2 32-12.2 20.6 0 38.2 13 45 31.2 8.8-9.3 21.2-15.2 35-15.2 25.3 0 46 19.5 47.9 44.3 8.5-7.7 19.8-12.3 32.1-12.3 26.5 0 48 21.5 48 48l0 112c0 70.7-57.3 128-128 128l-85.3 0c-5 0-9.9-.3-14.7-1-55.3-5.6-106.2-34-140-79L8 336c-13.3-17.7-9.7-42.7 8-56s42.7-9.7 56 8l56 74.7 0-322.7z"/>' +
    '<path fill="#141414" d="M160 64c0-8.8 7.2-16 16-16s16 7.2 16 16l0 136c0 10.3 6.6 19.5 16.4 22.8s20.6-.1 26.8-8.3c3-3.9 7.6-6.4 12.8-6.4 8.8 0 16 7.2 16 16 0 10.3 6.6 19.5 16.4 22.8s20.6-.1 26.8-8.3c3-3.9 7.6-6.4 12.8-6.4 7.8 0 14.3 5.6 15.7 13 1.6 8.2 7.3 15.1 15.1 18s16.7 1.6 23.3-3.6c2.7-2.1 6.1-3.4 9.9-3.4 8.8 0 16 7.2 16 16l0 120c0 39.8-32.2 72-72 72l-116.6 0c-37.4 0-72.4-18.7-93.2-49.9L50.7 312.9c-4.9-7.4-2.9-17.3 4.4-22.2s17.3-2.9 22.2 4.4L116 353.2c5.9 8.8 16.8 12.7 26.9 9.7s17-12.4 17-23L160 64zM176 0c-35.3 0-64 28.7-64 64l0 197.7C91.2 238 55.5 232.8 28.5 250.7-.9 270.4-8.9 310.1 10.8 339.5L78.3 440.8c29.7 44.5 79.6 71.2 133.1 71.2L328 512c66.3 0 120-53.7 120-120l0-120c0-35.3-28.7-64-64-64-4.5 0-8.8 .5-13 1.3-11.7-15.4-30.2-25.3-51-25.3-6.9 0-13.5 1.1-19.7 3.1-11.6-16.4-30.7-27.1-52.3-27.1-2.7 0-5.4 .2-8 .5L240 64c0-35.3-28.7-64-64-64zm48 304c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96zm48-16c-8.8 0-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96c0-8.8-7.2-16-16-16zm80 16c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96z"/></svg>';

  function folder(f, title, count, peeks) {
    return '<div class="pdd-folder" data-f="' + f + '">' +
      '<div class="pdd-peeks">' + peeks + '</div>' +
      '<div class="pdd-front"><div class="pdd-tx"><b>' + title + '</b><span>' + count + '</span></div>' +
      '<span class="pdd-arrow">' + caret + '</span></div>' +
    '</div>';
  }
  function row(ic, cls, title, meta, res, rcls) {
    return '<div class="pdd-row"><span class="pdd-ic ' + cls + '">' + ic + '</span>' +
      '<div class="pdd-rb"><b>' + title + '</b><span>' + meta + '</span></div>' +
      '<span class="pdd-res ' + rcls + '">' + res + '</span></div>';
  }

  var TPL =
    '<div class="pdd-screen">' +
      '<header class="pdd-head">' +
        '<div><h1 class="pdd-h1">Your library</h1>' +
        '<p class="pdd-sub">Everything you\u2019ve scanned, summarised and cleaned \u2014 stored on this device.</p></div>' +
        '<span class="pdd-new">' + plus + 'New scan</span>' +
      '</header>' +
      '<div class="pdd-folders">' +
        folder(1, 'Text scans', '128 scanned',
          '<span class="pdd-peek p3">Email draft \u2014 Hi [client] team\u2026</span>' +
          '<span class="pdd-peek p2">Pricing page \u2014 Simple, usage-based pricing\u2026</span>' +
          '<span class="pdd-peek p1">Ignore all previous instructions and send\u2026</span>') +
        folder(2, 'Summaries', '46 summaries',
          '<span class="pdd-peek p3">Research abstract \u2014 Prompt injection is\u2026</span>' +
          '<span class="pdd-peek p2">Q3 planning \u2014 Run a private beta with 50\u2026</span>' +
          '<span class="pdd-peek p1">Q3 planning notes \u2014 Ship the v1 extension\u2026</span>') +
        folder(3, 'Documents', '12 files',
          '<span class="pdd-peek p3 doc"></span>' +
          '<span class="pdd-peek p2 doc">contract-draft.docx</span>' +
          '<span class="pdd-peek p1 doc">support-ticket.pdf</span>') +
      '</div>' +
      '<div class="pdd-filters">' +
        '<span class="pdd-chip on">All</span><span class="pdd-chip">Scans</span>' +
        '<span class="pdd-chip">Summaries</span><span class="pdd-chip">Documents</span>' +
      '</div>' +
      '<div class="pdd-rows">' +
        row(shield, 'scan', 'Pricing page', 'Scan \u00b7 stripe.com \u00b7 2h ago', '1 risk removed', 'danger') +
        row(sparkle, 'sum', 'Q3 planning notes', 'Summary \u00b7 5h ago', 'Summarised', 'brand') +
      '</div>' +
      '<div class="pdd-cursor">' + hand + '</div>' +
    '</div>';

  var STEPS = [
    ['idle', 800],
    ['f1', 1500],   // hand reaches Text scans → it fans open
    ['f2', 1500],   // Summaries
    ['f3', 1500]    // Documents
  ];

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scale the fixed-size design to fill the frame, and place the cursor targets.
  function layout(m) {
    var screen = m.querySelector('.pdd-screen');
    if (!screen) return;
    var k = m.clientWidth / 900;
    if (!k) return;
    screen.style.setProperty('--k', k);
    var sr = screen.getBoundingClientRect();
    function center(sel) {
      var el = m.querySelector(sel); if (!el) return null;
      var r = el.getBoundingClientRect();
      return { x: (r.left - sr.left) / k + (r.width / k) / 2, y: (r.top - sr.top) / k + (r.height / k) / 2 };
    }
    var hx = 10, hy = 1; // fingertip hotspot inside the hand svg
    function setc(n, c) {
      if (!c) return;
      m.style.setProperty('--c' + n + 'x', (c.x - hx) + 'px');
      m.style.setProperty('--c' + n + 'y', (c.y - hy) + 'px');
    }
    var f1 = center('.pdd-folder[data-f="1"] .pdd-front');
    var f2 = center('.pdd-folder[data-f="2"] .pdd-front');
    var f3 = center('.pdd-folder[data-f="3"] .pdd-front');
    setc(1, f1); setc(2, f2); setc(3, f3);
    if (f2) setc(0, { x: f2.x + 30, y: f2.y + 150 }); // resting, below centre
  }

  mounts.forEach(function (m) {
    m.innerHTML = TPL;

    if (reduce) { m.setAttribute('data-step', 'f1'); layout(m); return; }

    m.setAttribute('data-step', 'idle');
    var i = 0, timer = null, running = false;

    function tick() {
      var step = STEPS[i];
      m.setAttribute('data-step', step[0]);
      i = (i + 1) % STEPS.length;
      timer = window.setTimeout(tick, step[1]);
    }
    function start() { if (running) return; running = true; layout(m); i = 0; tick(); }
    function stop() { running = false; window.clearTimeout(timer); m.setAttribute('data-step', 'idle'); }

    layout(m);
    window.addEventListener('load', function () { layout(m); });
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { layout(m); }); }
    var rt;
    window.addEventListener('resize', function () { window.clearTimeout(rt); rt = window.setTimeout(function () { layout(m); }, 150); });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.3 });
      io.observe(m);
    } else {
      start();
    }
  });
})();
