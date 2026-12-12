const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && window.gsap) {
  const intro = document.querySelectorAll('main h1, main > section:first-child p, main > section:first-child a, main > section:first-child > div:last-child');
  gsap.from(intro, { opacity: 0, y: 24, duration: 0.75, stagger: 0.11, ease: 'power2.out', clearProps: 'all' });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      gsap.fromTo(entry.target, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'all' });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('[data-story-reveal]').forEach((element) => {
      gsap.from(element, { y: 40, opacity: 0, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
    });
    gsap.to('[data-parallax]', { y: -35, ease: 'none',
      scrollTrigger: { trigger: '[data-parallax]', start: 'top bottom', end: 'bottom top', scrub: true } });
    const panel = document.querySelector('#story-panel');
    if (panel) {
      gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 15%', end: '+=55%', scrub: 1, pin: true, invalidateOnRefresh: true } })
        .fromTo('.story-orbit', { rotation: -25, scale: 0.8 }, { rotation: 45, scale: 1.1 }, 0)
        .fromTo('.scroll-line', { scaleX: 0 }, { scaleX: 1 }, 0);
    }
  }
}

if (!reducedMotion) {
  import('https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm').then(({ animate, hover }) => {
    hover('[data-motion]', (element) => {
      animate(element, { scale: 1.035 }, { duration: 0.18, easing: 'ease-out' });
      return () => animate(element, { scale: 1 }, { duration: 0.22, easing: 'ease-out' });
    });
    document.querySelectorAll('[data-motion]').forEach((element) => {
      element.addEventListener('pointerdown', () => animate(element, { scale: 0.97 }, { duration: 0.1 }));
      element.addEventListener('pointerup', () => animate(element, { scale: 1 }, { duration: 0.2 }));
    });
  }).catch(() => {});
}
