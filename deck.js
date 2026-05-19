// Screen-only keyboard navigation. Print ignores all of this.
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (slides.length === 0) return;

  function scrollTo(i) {
    const idx = Math.max(0, Math.min(slides.length - 1, i));
    slides[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function currentIndex() {
    const y = window.scrollY + window.innerHeight / 3;
    let best = 0, bestDist = Infinity;
    slides.forEach((el, i) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const dist = Math.abs(top - y);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    return best;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      scrollTo(currentIndex() + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      scrollTo(currentIndex() - 1);
    } else if (e.key === 'Home') {
      scrollTo(0);
    } else if (e.key === 'End') {
      scrollTo(slides.length - 1);
    }
  });
})();
