/*
  Design story reels: one short reel per project.
  Used on the home page (the small video bubble, bottom right) and on every project page ("Watch the story").

  TO ADD A REEL VIDEO: put the .mp4 in /assets and set `video` for that project below,
  e.g. video: 'assets/prompt-defender.mp4'. Paths are from the site's root folder.
  `image` is shown while a project has no video yet. Without a video, the reel shows a placeholder frame.
*/
const STORY_REELS = [
  { id: 'prompt-defender',    title: 'Prompt Defender',    line: 'AI security, designed for people', page: 'prompt-defender/', video: 'assets/prompt-defender.mp4' },
  { id: 'purecipher',         title: 'PureCipher',         line: 'Website branding & revamp', page: 'purecipher/', video: 'assets/design-story.mp4' },
  { id: 'mareechi',           title: 'Mareechi',           line: 'A Vedic astrology app', page: 'mareechi/', video: 'assets/design-story.mp4' },
  { id: 'compra-surveys',     title: 'Compra Surveys',     line: 'Designing feedback that people finish', page: 'compra-surveys/', video: 'assets/design-story.mp4' },
  { id: 'compra-memberships', title: 'Compra Memberships', line: 'A calmer way to belong', page: 'compra-memberships/', video: 'assets/design-story.mp4' },
  { id: 'phyfarm',            title: 'PhyFarm',            line: 'v1 of a fertigation system, built from field research', page: 'phyfarm/', video: 'assets/design-story.mp4' },
];

(() => {
  const root = new URL('.', document.currentScript.src);          // the site's root folder
  const at = (p) => new URL(p, root).href;
  const here = location.href.split(/[?#]/)[0];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = STORY_REELS;
  const icon = {
    play: '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    next: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    muted: '<svg class="ic-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sound: '<svg class="ic-sound" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    up: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 15l6-6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- the full-screen viewer ----------
  const dlg = document.createElement('dialog');
  dlg.className = 'story-viewer';
  dlg.setAttribute('aria-label', 'Design stories');
  dlg.innerHTML = `
    <div class="reel-scroller"></div>
    <div class="reel-dots" aria-hidden="true"></div>
    <div class="story-controls">
      <button type="button" class="story-btn" data-act="mute" aria-label="Mute">${icon.muted}${icon.sound}</button>
      <button type="button" class="story-btn" data-act="close" aria-label="Close">${icon.close}</button>
    </div>
    <div class="reel-nav">
      <button type="button" class="story-btn" data-act="prev" aria-label="Previous reel">${icon.up}</button>
      <button type="button" class="story-btn" data-act="next" aria-label="Next reel">${icon.down}</button>
    </div>`;
  document.body.appendChild(dlg);
  const scroller = dlg.querySelector('.reel-scroller');
  const dotsBox = dlg.querySelector('.reel-dots');
  const muteBtn = dlg.querySelector('[data-act=mute]');
  const prevBtn = dlg.querySelector('[data-act=prev]');
  const nextBtn = dlg.querySelector('[data-act=next]');
  let reels = [], dots = [], current = 0, muted = false, onClose = null;

  const reelHTML = (r) => {
    const onItsPage = at(r.page) === here;
    // Inside a project page you're already on the project, so no button; from the home page, link to it
    const cta = onItsPage ? '' : `<a class="story-cta" href="${at(r.page)}">See the project ${icon.next}</a>`;
    const media = r.video ? `<video src="${at(r.video)}" loop playsinline preload="none"></video>`
      : `${r.image ? `<img src="${at(r.image)}" alt="" loading="lazy">` : ''}<div class="story-ph"><span class="story-ph-play">${icon.play}</span><span>Reel placeholder · 9:16</span></div>`;
    return `<section class="reel" aria-label="${esc(r.title)}">
      <div class="story-frame">${media}<div class="story-caption"><b>${esc(r.title)}</b><span>${esc(r.line)}</span></div></div>
      ${cta}</section>`;
  };
  const vidOf = (i) => reels[i] && reels[i].querySelector('video');
  const setMuted = (m) => {
    muted = m;
    reels.forEach((_, i) => { const v = vidOf(i); if (v) v.muted = m; });
    dlg.classList.toggle('is-muted', m);
    muteBtn.setAttribute('aria-label', m ? 'Unmute' : 'Mute');
  };
  const activate = (i) => {
    current = i;
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === reels.length - 1;
    if (document.activeElement === prevBtn && prevBtn.disabled) nextBtn.focus();
    if (document.activeElement === nextBtn && nextBtn.disabled) prevBtn.focus();
    reels.forEach((_, k) => {
      const v = vidOf(k); if (!v) return;
      if (k === i && dlg.open) { v.currentTime = 0; v.play().catch(() => { setMuted(true); v.play(); }); }
      else v.pause();
    });
  };
  const goTo = (i) => {
    i = Math.max(0, Math.min(reels.length - 1, i));
    reels[i].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { const i = reels.indexOf(e.target); if (i !== -1 && i !== current) activate(i); } });
  }, { root: scroller, threshold: 0.6 });

  // Open the viewer with a list of reels, starting at `start`
  const open = (list, start = 0, closed = null) => {
    io.disconnect();
    scroller.innerHTML = list.map(reelHTML).join('');
    reels = [...scroller.querySelectorAll('.reel')];
    dotsBox.innerHTML = '';
    dots = reels.length > 1 ? reels.map(() => dotsBox.appendChild(document.createElement('span'))) : [];
    dlg.classList.toggle('is-single', reels.length < 2);
    reels.forEach((r) => io.observe(r));
    scroller.querySelectorAll('.story-cta').forEach((a) => a.addEventListener('click', () => dlg.close()));
    onClose = closed;
    var bub = document.querySelector('.story-bubble'); if (bub) bub.classList.add('is-hidden');
    dlg.showModal();
    scroller.scrollTop = reels[start] ? reels[start].offsetTop : 0;
    setMuted(false);                       // opened by a click, so sound is allowed
    activate(start);
  };

  dlg.addEventListener('close', () => {
    reels.forEach((_, k) => { const v = vidOf(k); if (v) v.pause(); });
    var bub = document.querySelector('.story-bubble'); if (bub) bub.classList.remove('is-hidden');
    if (onClose) onClose();
  });
  muteBtn.addEventListener('click', () => setMuted(!muted));
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  dlg.querySelector('[data-act=close]').addEventListener('click', () => dlg.close());
  // Mouse wheel / trackpad: one swipe = one reel.
  // A trackpad swipe adds up small scroll steps until they pass a short distance, then moves one reel.
  // Its "momentum" afterwards only ever gets weaker, so it is ignored; a fresh swipe gets stronger
  // again (or comes after a pause), so it always counts, even while the old momentum is still going.
  let locked = false, acc = 0, lastAbs = 0, lastTime = 0, lastMove = 0;
  scroller.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = performance.now(), d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY, abs = Math.abs(d);
    const pause = now - lastTime > 180;
    const stronger = abs > lastAbs * 1.5 + 3;
    if (pause) acc = 0;
    if (locked && now - lastMove > 350 && (pause || stronger)) { locked = false; acc = 0; }
    lastAbs = abs; lastTime = now;
    if (locked) return;
    acc += d;
    if (Math.abs(acc) < 24) return;
    goTo(current + (acc > 0 ? 1 : -1));
    locked = true; lastMove = now; acc = 0;
  }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (!dlg.open) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(current - 1); }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target === scroller || e.target.classList.contains('reel')) dlg.close(); });

  // ---------- home page: the small looping bubble opens every reel ----------
  const bubble = document.querySelector('.story-bubble');
  if (bubble) {
    const bubbleVid = bubble.querySelector('video');
    if (reduceMotion) { bubbleVid.removeAttribute('autoplay'); bubbleVid.pause(); }
    bubble.addEventListener('click', () => {
      bubbleVid.pause();
      open(all, 0, () => { if (!reduceMotion) bubbleVid.play().catch(() => {}); bubble.focus(); });
    });
  }

  // ---------- project pages: <button data-story="project-id"> opens that project's reel ----------
  document.querySelectorAll('[data-story]').forEach((btn) => {
    const reel = STORY_REELS.find((r) => r.id === btn.dataset.story);
    if (!reel) return;
    btn.addEventListener('click', () => open([reel], 0, () => btn.focus()));
  });
})();
