/* The hover scramble on call-to-action buttons.
 *
 * This behaviour was written inline on the homepage, inside a component's
 * render method, so it existed on exactly one page and every other page's
 * buttons sat inert. It is the same effect, lifted out so all pages can share
 * it: hold briefly, then reveal the label left to right out of noise.
 *
 * Elements opt in with class="scramble-text". The label is read from
 * textContent, so an element that contains markup (an icon, a nested span)
 * must not use it -- it would be flattened to text on first hover.
 */
(function () {
  'use strict';

  var CHARS = '!@#$%&*<>?/\\:;=+-ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  var TOTAL = 30;    /* frames */
  var HOLD = 6;      /* frames of pure noise before the reveal begins */
  var STEP = 24;     /* ms per frame */

  /* Someone who has asked for less motion gets the button without the
     animation rather than no button. */
  function reduced() {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) { return false; }
  }

  function wire(el) {
    el.dataset.scrambleReady = '1';
    var original = el.textContent;
    var frame = 0, timer = null, playing = false;

    function tick() {
      var revealFrames = TOTAL - HOLD;
      var revealCount = frame < HOLD
        ? 0
        : Math.floor(((frame - HOLD) / revealFrames) * original.length);
      var out = '';
      for (var i = 0; i < original.length; i++) {
        var c = original[i];
        if (c === ' ') { out += ' '; continue; }
        out += i < revealCount ? c : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
      frame++;
      if (frame <= TOTAL) { timer = setTimeout(tick, STEP); }
      else { el.textContent = original; playing = false; }
    }

    el.addEventListener('mouseenter', function () {
      if (playing || reduced()) return;
      playing = true; frame = 0;
      if (timer) clearTimeout(timer);
      tick();
    });
    el.addEventListener('mouseleave', function () {
      if (timer) clearTimeout(timer);
      el.textContent = original;
      playing = false;
    });
  }

  function setup() {
    var els = document.querySelectorAll('.scramble-text:not([data-scramble-ready])');
    for (var i = 0; i < els.length; i++) wire(els[i]);
  }

  /* Most pages render their content from a component runtime that mounts after
     parse and rebuilds the tree, discarding the parsed nodes along with their
     listeners. So wiring once is not enough, and watching document.body is not
     enough either: the runtime replaces the body, which leaves an observer
     attached to a detached node that never fires again. document.documentElement
     survives, and the interval is the backstop for anything the observer misses
     -- that is what the homepage's own copy has always relied on. */
  function start() {
    setup();
    if (window.MutationObserver) {
      new MutationObserver(setup).observe(document.documentElement, {
        childList: true, subtree: true,
      });
    }
    setInterval(setup, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
