/* Prompt Defender — "Prepare a prompt" frame.
   A 1:1 rebuild of the real Workspace.tsx prepare mode (sukhaanchal/prompt-defender):
   same markup + class names, design tokens copied into styles.css.
   Animated with a hand cursor: paste a draft -> click the highlighter (tooltip)
   -> select each sensitive detail -> pick a category -> it masks, until all
   five are hidden (matches the end-state reference). Built at the real 720px
   design width and scaled to fit. Static final frame for reduced-motion. */
(function () {
  var mounts = [].slice.call(document.querySelectorAll('[data-pd-prepare]'));
  if (!mounts.length) return;

  var upload = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M74.34,85.66a8,8,0,0,1,0-11.32l48-48a8,8,0,0,1,11.32,0l48,48a8,8,0,0,1-11.32,11.32L136,51.31V144a8,8,0,0,1-16,0V51.31L85.66,85.66A8,8,0,0,1,74.34,85.66ZM224,144a8,8,0,0,0-8,8v48H40V152a8,8,0,0,0-16,0v56a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V152A8,8,0,0,0,224,144Z"/></svg>';
  var download = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,152v56a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V152a8,8,0,0,1,16,0v56H208V152a8,8,0,0,1,16,0ZM122.34,141.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,114.69V24a8,8,0,0,0-16,0v90.69L90.34,90.34a8,8,0,0,0-11.32,11.32Z"/></svg>';
  var hl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>';
  var xic = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';
  var hand = '<svg class="cur-hand" viewBox="0 0 448 512">' +
    '<path fill="#fff" d="M128 40c0-22.1 17.9-40 40-40s40 17.9 40 40l0 148.2c8.5-7.6 19.7-12.2 32-12.2 20.6 0 38.2 13 45 31.2 8.8-9.3 21.2-15.2 35-15.2 25.3 0 46 19.5 47.9 44.3 8.5-7.7 19.8-12.3 32.1-12.3 26.5 0 48 21.5 48 48l0 112c0 70.7-57.3 128-128 128l-85.3 0c-5 0-9.9-.3-14.7-1-55.3-5.6-106.2-34-140-79L8 336c-13.3-17.7-9.7-42.7 8-56s42.7-9.7 56 8l56 74.7 0-322.7z"/>' +
    '<path fill="#141414" d="M160 64c0-8.8 7.2-16 16-16s16 7.2 16 16l0 136c0 10.3 6.6 19.5 16.4 22.8s20.6-.1 26.8-8.3c3-3.9 7.6-6.4 12.8-6.4 8.8 0 16 7.2 16 16 0 10.3 6.6 19.5 16.4 22.8s20.6-.1 26.8-8.3c3-3.9 7.6-6.4 12.8-6.4 7.8 0 14.3 5.6 15.7 13 1.6 8.2 7.3 15.1 15.1 18s16.7 1.6 23.3-3.6c2.7-2.1 6.1-3.4 9.9-3.4 8.8 0 16 7.2 16 16l0 120c0 39.8-32.2 72-72 72l-116.6 0c-37.4 0-72.4-18.7-93.2-49.9L50.7 312.9c-4.9-7.4-2.9-17.3 4.4-22.2s17.3-2.9 22.2 4.4L116 353.2c5.9 8.8 16.8 12.7 26.9 9.7s17-12.4 17-23L160 64zM176 0c-35.3 0-64 28.7-64 64l0 197.7C91.2 238 55.5 232.8 28.5 250.7-.9 270.4-8.9 310.1 10.8 339.5L78.3 440.8c29.7 44.5 79.6 71.2 133.1 71.2L328 512c66.3 0 120-53.7 120-120l0-120c0-35.3-28.7-64-64-64-4.5 0-8.8 .5-13 1.3-11.7-15.4-30.2-25.3-51-25.3-6.9 0-13.5 1.1-19.7 3.1-11.6-16.4-30.7-27.1-52.3-27.1-2.7 0-5.4 .2-8 .5L240 64c0-35.3-28.7-64-64-64zm48 304c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96zm48-16c-8.8 0-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96c0-8.8-7.2-16-16-16zm80 16c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 96c0 8.8 7.2 16 16 16s16-7.2 16-16l0-96z"/></svg>';

  var PREP = 'Draft a 7-day meal plan for Samuel Chen, age 54, who lives in Boston and has type 2 diabetes. His contact is (555) 012-3456 and his referring dietitian is Dr. Patel at Northwind Clinic. Keep sodium under 1500 mg.';
  var ITEMS = [
    { real: 'Samuel Chen', cat: 'Person', alias: '[Person A]' },
    { real: 'Boston', cat: 'Location', alias: '[Location A]' },
    { real: '(555) 012-3456', cat: 'Phone', alias: '[Phone A]' },
    { real: 'Dr. Patel', cat: 'Person', alias: '[Person B]' },
    { real: 'Northwind Clinic', cat: 'Organization', alias: '[Organization A]' }
  ];
  var CATS = ['Person', 'Client', 'Organization', 'Project', 'Location', 'Phone', 'Email', 'Address', 'ID', 'Sensitive'];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function bodyHTML() {
    var h = esc(PREP);
    ITEMS.forEach(function (r, i) { h = h.replace(esc(r.real), '<span class="pdp-tok" data-k="' + i + '">' + esc(r.real) + '</span>'); });
    return h;
  }
  function aliasText(n) { var o = PREP; for (var i = 0; i < n; i++) o = o.split(ITEMS[i].real).join(ITEMS[i].alias); return o; }
  function shareHTML(n) {
    return aliasText(n).split(/(\[[^\]]+\])/g).map(function (p) {
      return /^\[[^\]]+\]$/.test(p) ? '<span class="wp-alias">' + esc(p) + '</span>' : esc(p);
    }).join('');
  }
  function redHTML(n) {
    var h = '';
    for (var i = 0; i < n; i++) {
      var r = ITEMS[i];
      h += '<div class="wp-red-row"><span class="wp-red-alias">' + r.alias + '</span><span class="wp-red-arr">\u2190</span>' +
        '<span class="wp-red-real">' + esc(r.real) + '</span><span class="wp-red-cat">' + r.cat + '</span>' +
        '<button class="wp-red-x" tabindex="-1">' + xic + '</button></div>';
    }
    return h;
  }
  function menuHTML(k) {
    var r = ITEMS[k];
    var cats = CATS.map(function (c) { return '<button class="rd-cat' + (c === r.cat ? ' on' : '') + '">' + c + '</button>'; }).join('');
    return '<span class="rd-pop-lab">Mask \u201c' + esc(r.real) + '\u201d as</span><div class="rd-pop-cats">' + cats + '</div>';
  }

  var TPL =
    '<div class="pdv-screen"><div class="fp-panel ws">' +
      '<header class="fp-head"><h1>Workspace</h1><p>Bring in text or a document, make it safe to share, then take it to your AI tool.</p></header>' +
      '<div class="ws-tabrow"><div class="ws-modes">' +
        '<button class="ws-mode">Review &amp; clean</button>' +
        '<button class="ws-mode on">Prepare a prompt</button>' +
        '<button class="ws-mode">Summarise</button>' +
      '</div><div class="ws-actions">' +
        '<button class="pdp-ghostbtn">' + upload + ' Upload</button>' +
        '<button class="pdp-ghostbtn">Load example</button>' +
      '</div></div>' +
      '<div class="wp">' +
        '<div class="wp-head"><p class="wp-sub">Write your prompt with the real names and keys you\u2019d normally type \u2014 Prompt Defender swaps them for aliases so nothing private leaves this tab. Paste the AI\u2019s reply back to restore the real names.</p></div>' +
        '<div class="wp-steps">' +
          '<button class="wp-step on"><span class="wp-step-n">1</span> Prepare</button>' +
          '<span class="wp-step-sep"></span>' +
          '<button class="wp-step"><span class="wp-step-n">2</span> Restore the answer</button>' +
        '</div>' +
        '<div class="wp-panels">' +
          '<div class="wp-panel wp-draft wp-draft-rel">' +
            '<div class="wp-phead"><b>Your private draft</b><div class="wp-phead-tools">' +
              '<span class="wp-hl-wrap"><button class="wp-hl">' + hl + '</button><span class="wp-tip">Highlight a detail to mask it</span></span>' +
              '<span class="wp-tag">Original</span>' +
            '</div></div>' +
            '<div class="wp-text pdp-draft"><span class="wp-ph pdp-ph">Write or paste your prompt here\u2026</span><span class="pdp-body" hidden>' + bodyHTML() + '</span></div>' +
            '<div class="wp-pfoot"><span><span class="pdp-cc">0</span> / 100,000 characters</span></div>' +
            '<div class="rd-pop" hidden></div>' +
          '</div>' +
          '<div class="wp-panel wp-share">' +
            '<div class="wp-phead"><b>Ready to share</b><span class="wp-tag pink">Review before copying</span></div>' +
            '<div class="wp-text wp-out pdp-share"><span class="wp-ph pdp-share-ph">Your safeguarded prompt appears here\u2026</span></div>' +
            '<div class="wp-pfoot"><span>Copying never sends a message.</span><div class="wp-acts pdp-acts" hidden><button class="copybtn wp-copy">Copy</button><button class="pdp-ghostbtn wp-dl" aria-label="Download">' + download + '</button></div></div>' +
          '</div>' +
        '</div>' +
        '<div class="wp-redactions pdp-red" hidden><div class="wp-red-head"><b>Masked details</b><span class="pdp-red-count">0 hidden</span></div><div class="wp-red-rows pdp-red-rows"></div></div>' +
      '</div>' +
    '</div><span class="pdp-cursor">' + hand + '</span></div>';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  mounts.forEach(function (m) {
    m.innerHTML = TPL;
    var screen = m.querySelector('.pdv-screen');
    var panel = m.querySelector('.fp-panel');
    var q = function (s) { return m.querySelector(s); };
    var els = {
      ph: q('.pdp-ph'), body: q('.pdp-body'), cc: q('.pdp-cc'),
      share: q('.pdp-share'), sharePh: q('.pdp-share-ph'), acts: q('.pdp-acts'),
      red: q('.pdp-red'), redRows: q('.pdp-red-rows'), redCount: q('.pdp-red-count'),
      hlBtn: q('.wp-hl'), tip: q('.wp-tip'), draftRel: q('.wp-draft-rel'),
      draftText: q('.pdp-draft'), menu: q('.rd-pop'), cursor: q('.pdp-cursor')
    };
    var toks = [].slice.call(m.querySelectorAll('.pdp-tok'));
    var k = 1;

    function dpos(el, parent) {
      var pr = (parent || screen).getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return { x: (r.left - pr.left) / k, y: (r.top - pr.top) / k, w: r.width / k, h: r.height / k };
    }
    function moveCursorTo(el) {
      if (!el) return;
      var p = dpos(el);
      els.cursor.style.left = (p.x + p.w * 0.32) + 'px';
      els.cursor.style.top = (p.y + p.h * 0.30) + 'px';
    }

    function clearSel() { toks.forEach(function (t) { t.classList.remove('sel'); }); }

    function renderShare(n) {
      if (n === 0 && !shown.pasted) { els.share.innerHTML = ''; els.share.appendChild(els.sharePh); els.sharePh.hidden = false; return; }
      els.share.innerHTML = shareHTML(n);
    }
    var shown = { pasted: false };

    // ---- step handlers ----
    function sEmpty() {
      shown.pasted = false;
      els.body.hidden = true; els.ph.hidden = false; els.cc.textContent = '0';
      els.sharePh.hidden = false; els.share.innerHTML = ''; els.share.appendChild(els.sharePh);
      els.acts.hidden = true; els.red.hidden = true; els.redRows.innerHTML = ''; els.redCount.textContent = '0 hidden';
      els.hlBtn.classList.remove('on'); els.draftText.classList.remove('hl-on'); els.draftRel.classList.remove('hl');
      els.tip.classList.remove('show'); els.menu.hidden = true; clearSel();
      els.cursor.style.left = '372px'; els.cursor.style.top = '452px';
    }
    function sPaste() {
      shown.pasted = true;
      els.ph.hidden = true; els.body.hidden = false; els.cc.textContent = String(PREP.length);
      els.sharePh.hidden = true; els.share.innerHTML = shareHTML(0); els.acts.hidden = false;
    }
    function sToHl() { els.tip.classList.add('show'); moveCursorTo(els.hlBtn); }
    function sHlOn() {
      els.tip.classList.remove('show');
      els.hlBtn.classList.add('on'); els.draftText.classList.add('hl-on'); els.draftRel.classList.add('hl');
    }
    function sSelect(kk) {
      els.menu.hidden = true; clearSel();
      var tok = toks[kk]; if (!tok) return;
      tok.classList.add('sel');
      els.menu.innerHTML = menuHTML(kk); els.menu.hidden = false;
      // position menu under the token, within the draft panel
      var tp = dpos(tok, els.draftRel);
      var panelW = els.draftRel.getBoundingClientRect().width / k;
      var left = Math.max(10, Math.min(tp.x, panelW - 210));
      els.menu.style.left = left + 'px';
      els.menu.style.top = (tp.y + tp.h + 7) + 'px';
      // move cursor onto the chosen category button
      var onBtn = els.menu.querySelector('.rd-cat.on');
      moveCursorTo(onBtn || els.menu);
    }
    function sApply(kk) {
      els.menu.hidden = true; clearSel();
      var n = kk + 1;
      renderShare(n); els.red.hidden = false; els.redRows.innerHTML = redHTML(n);
      els.redCount.textContent = n + ' hidden';
    }
    function sHold() { els.menu.hidden = true; clearSel(); els.cursor.style.left = '372px'; els.cursor.style.top = '452px'; }

    var STEPS = [
      [sEmpty, 1200], [sPaste, 1500], [sToHl, 1000], [sHlOn, 850]
    ];
    for (var j = 0; j < ITEMS.length; j++) {
      (function (jj) { STEPS.push([function () { sSelect(jj); }, 900]); STEPS.push([function () { sApply(jj); }, 700]); })(j);
    }
    STEPS.push([sHold, 3200]);

    var Hfinal = 0;
    function layout() {
      var W = 720;
      if (!Hfinal) Hfinal = panel.offsetHeight || 600;
      var cw = m.clientWidth, ch = m.clientHeight;
      k = Math.min(cw / W, ch / Hfinal); if (!k || !isFinite(k)) { k = 1; return; }
      screen.style.setProperty('--k', k);
      screen.style.setProperty('--ox', ((cw - W * k) / 2) + 'px');
      screen.style.setProperty('--oy', ((ch - Hfinal * k) / 2) + 'px');
    }

    function measureFinal(done) {
      // render the tallest state so the fitted scale accounts for everything
      sPaste(); sApply(ITEMS.length - 1); els.hlBtn.classList.add('on');
      requestAnimationFrame(function () { Hfinal = panel.offsetHeight || 600; layout(); done && done(); });
    }

    if (reduce) {
      measureFinal(function () { /* leave final state shown */ });
      return;
    }

    var i = 0, timer = null, running = false;
    function tick() { var s = STEPS[i]; s[0](); i = (i + 1) % STEPS.length; timer = window.setTimeout(tick, s[1]); }
    function start() { if (running) return; running = true; i = 0; tick(); }
    function stop() { running = false; window.clearTimeout(timer); sEmpty(); }

    measureFinal(function () { sEmpty(); });
    window.addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(layout); }
    var rt; window.addEventListener('resize', function () { window.clearTimeout(rt); rt = window.setTimeout(layout, 150); });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.25 });
      io.observe(m);
    } else { start(); }
  });
})();
