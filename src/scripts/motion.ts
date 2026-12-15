import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initUI } from './ui';

declare global {
  interface Window { __motionReady?: boolean }
}

export function init() {
  window.__motionReady = true;
  initUI();
  gsap.registerPlugin(ScrollTrigger);

  // Scroll suave (Lenis) sincronizado com o ticker do GSAP
  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Âncoras internas passam pelo Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.2 });
      history.replaceState(null, '', id);
    });
  });

  // Hero: marca d'água do leão desce devagar no scroll, texto se afasta
  const heroLion = document.querySelector('[data-parallax]');
  if (heroLion) {
    gsap.to(heroLion, {
      yPercent: 12,
      rotate: -4,
      ease: 'none',
      scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  const heroText = document.querySelector('[data-hero-text]');
  if (heroText) {
    gsap.to(heroText, {
      yPercent: -12,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  // Recalcula depois das fontes
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
