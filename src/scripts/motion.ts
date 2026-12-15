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

  const ease = 'expo.out';

  // Reveal de blocos ao entrar na tela (hierarquia de leitura)
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => {
      gsap.fromTo(els, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.08, overwrite: true, clearProps: 'transform,opacity' });
      els.forEach((el) => el.classList.add('is-in'));
    },
  });

  // Stagger nos grupos de cards
  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
    const items = Array.from(group.children) as HTMLElement[];
    gsap.fromTo(items, { opacity: 0, y: 28 }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease,
      stagger: 0.09,
      clearProps: 'transform,opacity',
      immediateRender: true,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    });
    items.forEach((el) => el.classList.add('is-in'));
  });

  // Hero: leão sobe e cresce levemente no scroll, texto se afasta
  const heroLion = document.querySelector('[data-parallax]');
  if (heroLion) {
    gsap.to(heroLion, {
      yPercent: -10,
      scale: 1.06,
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

  // Leão acompanha o ponteiro (desktop)
  const tilt = document.querySelector<HTMLElement>('[data-lion-tilt]');
  if (tilt && window.matchMedia('(pointer: fine)').matches) {
    const rx = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    const ry = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const tx = gsap.quickTo(tilt, 'x', { duration: 0.9, ease: 'power3.out' });
    gsap.set(tilt, { transformPerspective: 900 });
    document.querySelector('#inicio')?.addEventListener('pointermove', (e) => {
      const ev = e as PointerEvent;
      const nx = ev.clientX / window.innerWidth - 0.5;
      const ny = ev.clientY / window.innerHeight - 0.5;
      rx(nx * 14);
      ry(-ny * 10);
      tx(nx * 18);
    });
  }

  // Palavras alternando no título (mostra para quem é o serviço)
  const rotator = document.querySelector<HTMLElement>('[data-rotator]');
  if (rotator) {
    const words = Array.from(rotator.children) as HTMLElement[];
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      const cur = words[i];
      i = (i + 1) % words.length;
      const next = words[i];
      cur.classList.add('rot-out');
      next.classList.remove('rot-hidden', 'rot-out');
      setTimeout(() => { cur.classList.remove('rot-out'); cur.classList.add('rot-hidden'); }, 800);
    }, 2600);
  }

  // Contadores (só números reais; placeholders ficam estáticos)
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const obj = { v: 0 };
    el.textContent = (0).toFixed(decimals).replace('.', ',');
    gsap.to(obj, {
      v: end,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = obj.v.toFixed(decimals).replace('.', ','); },
    });
  });

  // Estrelas acendendo em sequência
  gsap.utils.toArray<HTMLElement>('[data-stars]').forEach((wrap) => {
    gsap.from(wrap.children, {
      scale: 0.4,
      opacity: 0,
      duration: 0.7,
      ease: 'back.out(2)',
      stagger: 0.08,
      scrollTrigger: { trigger: wrap, start: 'top 90%', once: true },
    });
  });

  // Linha do "Como funciona" desenhando conforme o scroll (mostra a progressão)
  const line = document.querySelector<HTMLElement>('[data-steps-line]');
  if (line) {
    gsap.fromTo(line, { scaleX: 0, scaleY: 0 }, {
      scaleX: 1,
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 60%', scrub: 0.6 },
    });
  }
  gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 72%',
      onEnter: () => step.setAttribute('data-active', ''),
      onLeaveBack: () => step.removeAttribute('data-active'),
    });
  });

  // Botões magnéticos (só ponteiro fino, transform apenas)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.18);
        yTo((e.clientY - r.top - r.height / 2) * 0.25);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  // Recalcula depois das fontes
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
