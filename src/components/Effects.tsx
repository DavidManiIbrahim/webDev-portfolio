import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useRouter } from '../lib/router';

/** Effects shared by every page: reading progress, titles that wipe in, buttons that lean to the mouse, cards that tilt. */
const Effects = () => {
  const { path } = useRouter();
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, clipPath: 'inset(0% -5% 100% -5%)' },
          { y: 0, clipPath: 'inset(-20% -5% -25% -5%)', duration: 1.1, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%' } }
        );
      });
      gsap.utils.toArray<HTMLElement>('.eyebrow').forEach((el) => {
        if (el.children.length) return;
        gsap.from(el, { duration: 1.4, ease: 'none', scrambleText: { text: '', chars: '01<>/{}#*', speed: 0.5 }, scrollTrigger: { trigger: el, start: 'top 92%' } });
      });
      gsap.utils.toArray<HTMLElement>('.rise').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });
    },
    { dependencies: [path], revertOnUpdate: true }
  );

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) return;
    let button: HTMLElement | null = null;
    let card: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const target = e.target as HTMLElement;

      const nextButton = target.closest<HTMLElement>('.btn-primary, .btn-ghost');
      if (button && button !== nextButton) gsap.to(button, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)', overwrite: true });
      button = nextButton;
      if (button) {
        const b = button.getBoundingClientRect();
        gsap.to(button, { x: (e.clientX - b.left - b.width / 2) * 0.2, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 0.4, ease: 'power3.out', overwrite: true });
      }

      const nextCard = target.closest<HTMLElement>('.tilt');
      if (card && card !== nextCard) ['--rx', '--ry'].forEach((v) => card!.style.setProperty(v, '0deg'));
      card = nextCard;
      if (card) {
        const b = card.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width;
        const y = (e.clientY - b.top) / b.height;
        card.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
        card.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  // Images and fonts change the page height after the scroll positions were measured.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return <div ref={bar} aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left scale-x-0 bg-gradient-to-r from-violet to-aqua" />;
};

export default Effects;
