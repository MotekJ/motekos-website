/* Motek OS: stronger, bounded parallax that preserves native scrolling. */
(() => {
  'use strict';
  const hero = document.querySelector('.home-page .hero');
  const copy = document.querySelector('.home-page .hero-copy');
  const philosophy = document.querySelector('.home-page #philosophy');
  if (!hero || !copy) return;
  const motion = window.matchMedia('(min-width: 801px) and (prefers-reduced-motion: no-preference)');
  let frame = null;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function reset() {
    copy.style.removeProperty('--hero-copy-shift');
    hero.style.removeProperty('--hero-backdrop-shift');
    if (philosophy) philosophy.style.removeProperty('--philosophy-backdrop-shift');
  }
  function render() {
    frame = null;
    if (!motion.matches) { reset(); return; }
    const rect = hero.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const distance = Math.max(0, -rect.top);
      const heroStyle = window.getComputedStyle(hero);
      const topPadding = parseFloat(heroStyle.paddingTop) || 0;
      const bottomPadding = parseFloat(heroStyle.paddingBottom) || 0;
      const available = Math.max(0, hero.clientHeight - topPadding - bottomPadding - copy.offsetHeight - 24);
      copy.style.setProperty('--hero-copy-shift', clamp(distance * .40, 0, Math.min(128, available)).toFixed(2) + 'px');
      hero.style.setProperty('--hero-backdrop-shift', clamp(distance * .14, 0, 56).toFixed(2) + 'px');
    }
    if (philosophy) {
      const panel = philosophy.getBoundingClientRect();
      if (panel.bottom > 0 && panel.top < window.innerHeight) {
        const progress = (window.innerHeight / 2 - panel.top - panel.height / 2) * .14;
        philosophy.style.setProperty('--philosophy-backdrop-shift', clamp(progress, -56, 56).toFixed(2) + 'px');
      }
    }
  }
  function schedule() {
    if (frame === null) frame = window.requestAnimationFrame(render);
  }
  function configure() {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    if (frame !== null) { window.cancelAnimationFrame(frame); frame = null; }
    if (motion.matches) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      schedule();
    } else reset();
  }
  motion.addEventListener('change', configure);
  window.addEventListener('pageshow', configure);
  configure();
})();

