/* ═══════════════════════════════════════════════════════
   PureCipher National Security Systems — Shared JS
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── ACTIVE NAV LINK ── */
  function initActiveNav() {
    var file = (window.location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (a) {
      var raw = a.getAttribute('href') || '';
      if (raw.indexOf('#') !== -1) return; // anchor links never mark page-level nav active
      var href = raw.split('#')[0];
      if (href === file || (file === '' && href === 'index.html')) {
        a.classList.add('is-active');
      }
    });
  }

  /* ── MOBILE NAV TOGGLE ── */
  function initMobileNav() {
    var btn = document.getElementById('nav-burger');
    var menu = document.getElementById('mobile-nav');
    if (!btn || !menu) return;
    function close() {
      menu.classList.remove('is-open');
      btn.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function open() {
      menu.classList.add('is-open');
      btn.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    btn.addEventListener('click', function () {
      menu.classList.contains('is-open') ? close() : open();
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  /* ── SCROLL REVEAL ── */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!window.IntersectionObserver) {
      els.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ── NAV BACKGROUND ON SCROLL ── */
  function initNavScroll() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    function update() {
      if (window.scrollY > 24) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ── NAV DROPDOWN (keyboard + mobile tap) ── */
  function initNavDropdown() {
    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
      var trigger = dd.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;
      function close() { dd.classList.remove('is-open'); }
      function handleOutside(e) {
        if (!dd.contains(e.target)) {
          close();
          document.removeEventListener('click', handleOutside);
        }
      }
      trigger.addEventListener('click', function (e) {
        if (window.matchMedia('(hover: none)').matches || window.innerWidth < 900) {
          e.preventDefault();
          var open = dd.classList.toggle('is-open');
          if (open) document.addEventListener('click', handleOutside);
          else document.removeEventListener('click', handleOutside);
        }
      });
      dd.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { close(); trigger.focus(); }
      });
    });
  }

  /* ── HERO SIGNAL FIELD — restrained monochrome node field, slow drift ── */
  function initHeroField() {
    var canvas = document.getElementById('hero-field');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ctx = canvas.getContext('2d');
    var W, H, pts, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var N = 46, DIST = 170;
    var rgb = canvas.dataset.constellationColor || '62,123,250';

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = Array.from({ length: N }, function () {
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12
        };
      });
    }

    var frame = 0;
    function draw() {
      frame++;
      if (frame % 2 === 0) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, W, H);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rgb + ',0.65)';
        ctx.fill();
      });
      for (var i = 0; i < N; i++) {
        for (var j = i + 1; j < N; j++) {
          var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < DIST) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - d / DIST) * 0.65) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();
  }

  /* ── PAGE SIGNAL FIELD — constellation placed on full document, scrolls with page ── */
  function initPageField() {
    var canvas = document.getElementById('page-field');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ctx = canvas.getContext('2d');
    var W, H, pts, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var DIST = 170;
    var rgb = canvas.dataset.constellationColor || '62,123,250';

    function resize() {
      W = window.innerWidth;
      H = Math.max(document.documentElement.scrollHeight, window.innerHeight);
      // Scale node count with page height to keep consistent visual density
      var N = Math.round(46 * (H / window.innerHeight));
      N = Math.max(46, Math.min(N, 140));
      canvas.style.height = H + 'px';
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = Array.from({ length: N }, function () {
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12
        };
      });
    }

    var frame = 0;
    function draw() {
      frame++;
      if (frame % 2 === 0) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, W, H);
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rgb + ',0.65)';
        ctx.fill();
      });
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < DIST) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - d / DIST) * 0.65) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('load', resize, { passive: true });
    draw();
  }

  /* ── HERO PARALLAX (subtle) ── */
  function initParallax() {
    if (window.matchMedia('(pointer:coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var layer = document.querySelector('[data-parallax]');
    if (!layer) return;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      layer.style.transform = 'translateY(' + (y * 0.18) + 'px)';
    }, { passive: true });
  }

  /* ── CONTACT FORM (client-side only — no backend wired yet) ── */
  function initContactForm() {
    var form = document.getElementById('nss-contact-form');
    if (!form) return;
    var success = document.getElementById('nss-form-success');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var required = form.querySelectorAll('[required]');
      var valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = 'var(--accent)';
        } else {
          field.style.borderColor = '';
        }
      });
      if (!valid) return;
      var btn = form.querySelector('button[type="submit"]');
      var original = btn.textContent;
      btn.textContent = 'Submitting…';
      btn.disabled = true;
      setTimeout(function () {
        form.style.display = 'none';
        if (success) success.style.display = 'block';
        btn.textContent = original;
        btn.disabled = false;
      }, 700);
    });
  }

  /* ── HOME TECH ACCORDION (hover/focus-driven, state decoupled from live geometry
     so a card resizing under a stationary cursor can never flicker its own hover) ── */
  function initTechAccordion() {
    var accordion = document.querySelector('.tech-accordion');
    if (!accordion) return;
    var cards = Array.prototype.slice.call(accordion.querySelectorAll('.tech-card'));
    if (!cards.length) return;

    function setActive(card) {
      cards.forEach(function (c) { c.classList.toggle('is-active', c === card); });
    }

    accordion.addEventListener('mouseover', function (e) {
      var card = e.target.closest('.tech-card');
      if (card) setActive(card);
    });
    accordion.addEventListener('mouseleave', function () { setActive(cards[0]); });

    accordion.addEventListener('focusin', function (e) {
      var card = e.target.closest('.tech-card');
      if (card) setActive(card);
    });
    accordion.addEventListener('focusout', function (e) {
      if (!accordion.contains(e.relatedTarget)) setActive(cards[0]);
    });

    setActive(cards[0]);
  }

  /* ── FOOTER YEAR ── */
  function initYear() {
    var el = document.getElementById('nss-year');
    if (el) el.textContent = new Date().getFullYear();
  }

  function init() {
    initActiveNav();
    initMobileNav();
    initNavDropdown();
    initReveal();
    initNavScroll();
    initPageField();
    initHeroField();
    initParallax();
    initContactForm();
    initTechAccordion();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
