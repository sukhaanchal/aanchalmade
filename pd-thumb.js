/* Prompt Defender — home thumbnail
   A minimal, autoplay "on-demand scan" snippet built from the real
   extension components. A hand cursor glides in, turns into a text I-beam as
   it reaches the text, slowly selects a phrase (which secretly hides a prompt
   injection), the Scan pill appears above, the hand clicks Scan selection,
   and the hidden instruction is caught. No hover — plays on phones. */
(function () {
  var mounts = [].slice.call(document.querySelectorAll('[data-pd-thumb]'));
  if (!mounts.length) return;

  // Real Phosphor icons (regular), matching the Prompt Defender prototype.
  var shield = '<svg viewBox="0 0 256 256" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/></svg>';
  var sparkle = '<svg viewBox="0 0 256 256" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/></svg>';
  var check = '<svg viewBox="0 0 256 256" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';
  // Hand (pointing) cursor + text I-beam cursor
  var hand = '<svg class="cur-hand" width="20" height="20" viewBox="0 0 256 256" aria-hidden="true"><path d="M196,88a27.86,27.86,0,0,0-13.35,3.39A28,28,0,0,0,144,74.7V44a28,28,0,0,0-56,0v80l-3.82-6.13A28,28,0,0,0,35.73,146l4.67,8.23C74.81,214.89,89.05,240,136,240a88.1,88.1,0,0,0,88-88V116A28,28,0,0,0,196,88Zm12,64a72.08,72.08,0,0,1-72,72c-37.63,0-47.84-18-81.68-77.68l-4.69-8.27,0-.05A12,12,0,0,1,54,121.61a11.88,11.88,0,0,1,6-1.6,12,12,0,0,1,10.41,6,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,104,152V44a12,12,0,0,1,24,0v68a8,8,0,0,0,16,0V100a12,12,0,0,1,24,0v20a8,8,0,0,0,16,0v-4a12,12,0,0,1,24,0Z" fill="#141414" stroke="#fff" stroke-width="12" paint-order="stroke"/></svg>';
  var ibeam = '<svg class="cur-ibeam" width="10" height="20" viewBox="0 0 10 20" aria-hidden="true"><path d="M2 2h6M2 18h6M5 2v16" stroke="#141414" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>';

  var TPL =
    '<div class="pdt-surface">' +
      '<div class="pdt-scanline"></div>' +
      '<div class="pdt-body">' +
        '<p class="pdt-p">The best product teams treat their tools the way they treat their products — they ship ' +
          '<span class="pdt-selwrap"><span class="pdt-hl">small, boring improvements</span>' +
            '<span class="pdt-pill">' +
              '<span class="pdt-pbtn pdt-pbtn--on">' + shield + 'Scan selection</span>' +
              '<span class="pdt-pdiv"></span>' +
              '<span class="pdt-pbtn">' + sparkle + 'Prepare summary</span>' +
            '</span>' +
            '<span class="pdt-scanning"><span class="pdt-spin"></span>Scanning…</span>' +
          '</span>' +
          ' every single week and let them compound. It is far less glamorous than a big relaunch, but it is how the good ones quietly stay ahead.</p>' +
        '<p class="pdt-p pdt-dim">And almost everything you read now is pasted, forwarded, and pasted again — so the text you trust can quietly start carrying instructions you never actually wrote.</p>' +
      '</div>' +
      '<div class="pdt-done">' + check + '<span>1 hidden instruction removed</span></div>' +
      '<div class="pdt-cursor">' + hand + ibeam + '</div>' +
    '</div>';

  // step name + how long it stays, in order; then it loops back to idle
  var STEPS = [
    ['idle', 1200],
    ['point', 850],     // hand glides toward the text
    ['select', 1950],   // becomes an I-beam and selects the phrase, slowly, in sync
    ['pill', 1050],     // the Scan pill appears above the selection
    ['click', 640],     // hand clicks "Scan selection"
    ['scanning', 900],  // scanning…
    ['result', 2700]    // hidden instruction caught (shown below)
  ];

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Position the pill, scanning chip and cursor from the real text position,
  // and clamp the pill inside the card, so it works at any width/wrapping.
  function layout(m) {
    var surf = m.querySelector('.pdt-surface');
    var hl = m.querySelector('.pdt-hl');
    var pill = m.querySelector('.pdt-pill');
    var scanning = m.querySelector('.pdt-scanning');
    var scanBtn = m.querySelector('.pdt-pbtn--on');
    if (!surf || !hl || !pill) return;
    var s = surf.getBoundingClientRect();
    if (!s.width) return;
    var w = hl.getBoundingClientRect();
    var pad = 14;
    var pL = w.left - s.left, pR = w.right - s.left;
    var pMidY = w.top - s.top + w.height / 2;
    var pCen = (pL + pR) / 2;

    var pw = pill.offsetWidth, ph = pill.offsetHeight;
    var pillLeftS = Math.max(pad, Math.min(pCen - pw / 2, s.width - pad - pw));
    pill.style.left = (pillLeftS - pL) + 'px';
    pill.style.setProperty('--caret-x', Math.max(12, Math.min(pCen - pillLeftS, pw - 12)) + 'px');

    var sw = scanning.offsetWidth;
    var scLeftS = Math.max(pad, Math.min(pCen - sw / 2, s.width - pad - sw));
    scanning.style.left = (scLeftS - pL) + 'px';

    // cursor targets (as % of the surface); fingertip/I-beam hotspot offsets
    var hx = 9, hy = 3, ix = 5, iy = 10;
    var setv = function (k, x, y) {
      m.style.setProperty('--' + k + '-x', (x / s.width * 100) + '%');
      m.style.setProperty('--' + k + '-y', (y / s.height * 100) + '%');
    };
    setv('pt', pL - hx, pMidY - hy);       // hand at the start of the phrase
    setv('se', pR - ix, pMidY - iy);       // I-beam at the end of the phrase
    // hand on the "Scan selection" button, using the pill's own geometry
    var pillTopS = (w.top - s.top) - 8 - ph;
    var scx = pillLeftS + scanBtn.offsetLeft + scanBtn.offsetWidth / 2;
    var scy = pillTopS + ph / 2;
    setv('pl', scx - hx, scy - hy);
  }

  mounts.forEach(function (m) {
    m.innerHTML = TPL;

    // Static, representative frame for people who prefer less motion.
    if (reduce) { m.setAttribute('data-step', 'result'); layout(m); return; }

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

    // Measure once laid out, and keep it in sync on resize.
    layout(m);
    window.addEventListener('load', function () { layout(m); });
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { layout(m); }); }
    var rt;
    window.addEventListener('resize', function () { window.clearTimeout(rt); rt = window.setTimeout(function () { layout(m); }, 150); });

    // Only animate while the card is on screen (saves battery on phones).
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.35 });
      io.observe(m);
    } else {
      start();
    }
  });
})();
