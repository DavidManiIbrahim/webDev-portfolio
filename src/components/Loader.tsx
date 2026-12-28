import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

const Loader = ({ onDone }: { onDone: () => void }) => {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      gsap
        .timeline({ onComplete: onDone })
        .from('.loader-word', { yPercent: 110, duration: 0.7, ease: 'power3.out', stagger: 0.08 })
        .to(counter, {
          v: 100,
          duration: 1.4,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        }, 0)
        .to('.loader-bar', { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0)
        .to('.loader-word', { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.05 })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.15');
    },
    { scope: root }
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 md:p-10" aria-hidden="true">
      <div className="flex justify-between text-sm text-haze">
        <span>Portfolio © {new Date().getFullYear()}</span>
        <span>Loading experience</span>
      </div>
      <div className="flex gap-4 overflow-hidden font-display text-5xl font-extrabold md:text-8xl">
        <span className="loader-word inline-block">Mani</span>
        <span className="loader-word inline-block gradient-text">.dev</span>
      </div>
      <div>
        <span ref={count} className="font-display text-7xl font-black tabular-nums text-white/90 md:text-[10rem]">000</span>
        <div className="loader-bar mt-4 h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-aqua" />
      </div>
    </div>
  );
};

export default Loader;
