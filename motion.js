/*
  Page motion, like the Luno template:
  - The first screen's entrance is pure CSS (styles.css), so nothing flickers.
  - Things further down glide up as you scroll to them (images only move, text also fades).
  - No exit fade: the old page stays put until the new one is ready (CSS view transitions).
*/
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sel = '.work .card, .gallery figure, .posts > li, .is-page section.block, .article section';
  const below = [...document.querySelectorAll(sel)].filter((el) => el.getBoundingClientRect().top > innerHeight);
  below.forEach((el) => el.classList.add('reveal'));
  const show = (el) => { el.classList.add('in'); io.unobserve(el); };
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show(e.target)), { rootMargin: '0px 0px -5% 0px' });
  below.forEach((el) => io.observe(el));
  // Safety net: anything on screen is always shown
  const net = () => below.forEach((el) => { if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight) show(el); });
  let t; addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(net, 400); }, { passive: true });
})();
