/*
  "My monthly favorites" — the little record player on the About page.

  HOW IT WORKS: each song shows album art on a record. Click the record to play
  a 30-second preview; the record spins while it plays. The arrows underneath
  skip to the previous / next song, like Apple Music.

  TO CHANGE THE SONGS: tell Aanchal's helper the song name + artist. The album
  art and a short preview clip get saved into /assets/music automatically, then
  this list is updated. 3 to 5 songs looks best. The first one shows on load.
  These four are examples — swap them for your real favorites.
*/
const FAVS = [
  { title: 'Texas Sun',                 artist: 'Khruangbin & Leon Bridges', art: 'assets/music/texas-sun.jpg',     audio: 'assets/music/texas-sun.m4a' },
  { title: 'Pink + White',              artist: 'Frank Ocean',               art: 'assets/music/pink-white.jpg',    audio: 'assets/music/pink-white.m4a' },
  { title: 'Tadow',                     artist: 'Masego',                    art: 'assets/music/tadow.jpg',         audio: 'assets/music/tadow.m4a' },
  { title: 'Electric Feel (Justice Remix)', artist: 'MGMT',                  art: 'assets/music/electric-feel.jpg', audio: 'assets/music/electric-feel.m4a' },
];

(function () {
  const mount = document.querySelector('[data-music]');
  if (!mount || !FAVS.length) return;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  const prevIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14l-11-7z" fill="currentColor"/></svg>';
  const nextIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z" fill="currentColor"/></svg>';

  const controls = FAVS.length > 1 ? `
    <div class="fav-ctrls">
      <button class="fav-nav" id="recPrev" aria-label="Previous song">${prevIcon}</button>
      <button class="fav-nav" id="recNext" aria-label="Next song">${nextIcon}</button>
    </div>` : '';

  mount.innerHTML = `
    <button class="record is-paused" id="recBtn" aria-label="Play">
      <img class="record-art" src="${esc(FAVS[0].art)}" alt="" draggable="false">
      <span class="arm" aria-hidden="true"></span>
      <span class="record-btn" aria-hidden="true">${playIcon}</span>
    </button>
    <p class="now-track"><b id="recTitle">${esc(FAVS[0].title)}</b><span id="recArtist">${esc(FAVS[0].artist)}</span></p>
    ${controls}`;

  const rec = mount.querySelector('#recBtn');
  const art = mount.querySelector('.record-art');
  const btn = mount.querySelector('.record-btn');
  const titleEl = mount.querySelector('#recTitle');
  const artistEl = mount.querySelector('#recArtist');

  const audio = new Audio();
  audio.preload = 'none';
  let cur = 0;

  const setPlaying = (on) => {
    rec.classList.toggle('is-playing', on);
    rec.classList.toggle('is-paused', !on);
    btn.innerHTML = on ? pauseIcon : playIcon;
    rec.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + FAVS[cur].title);
  };

  const load = (i) => {
    cur = (i + FAVS.length) % FAVS.length;
    const t = FAVS[cur];
    art.src = t.art;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    audio.src = t.audio;
  };

  const play = () => { audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); };

  rec.addEventListener('click', () => {
    if (audio.paused) { if (!audio.src) load(cur); play(); }
    else { audio.pause(); setPlaying(false); }
  });

  const prev = mount.querySelector('#recPrev');
  const next = mount.querySelector('#recNext');
  if (prev) prev.addEventListener('click', () => { load(cur - 1); play(); });
  if (next) next.addEventListener('click', () => { load(cur + 1); play(); });

  audio.addEventListener('ended', () => setPlaying(false));
  audio.addEventListener('pause', () => setPlaying(false));
})();
