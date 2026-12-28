import { useRef } from 'react';
import { Globe, Monitor, Smartphone } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import Logo from './Logo';

const screens = [
  { name: 'Mobile', Icon: Smartphone },
  { name: 'Web', Icon: Globe },
  { name: 'Desktop', Icon: Monitor },
];

/**
 * A screen that grows from phone to browser to desktop while the counter runs, then opens up into the site.
 * The frame is a hole: its huge shadow is what covers the page. A click or key press speeds it up.
 */
const Loader = ({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) => {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const sizes = [
        { width: Math.min(w * 0.42, 170), height: Math.min(h * 0.42, 330), borderRadius: 30 },
        { width: Math.min(w * 0.72, 460), height: Math.min(h * 0.36, 300), borderRadius: 18 },
        { width: Math.min(w * 0.86, 720), height: Math.min(h * 0.46, 400), borderRadius: 12 },
      ];
      const counter = { v: 0 };
      const morph = { duration: 0.6, ease: 'back.inOut(1.4)' };

      gsap.set('.loader-frame', { xPercent: -50, yPercent: -50, ...sizes[0] });
      gsap.set('.loader-name', { yPercent: 110 });

      const tl = gsap.timeline({ onComplete: onDone });
      tl.from('.loader-inner', { scale: 0, rotation: -120, duration: 0.8, ease: 'back.out(1.5)' }, 0)
        .from('.loader-char', { y: () => gsap.utils.random(-160, 160), x: () => gsap.utils.random(-120, 120), rotation: () => gsap.utils.random(-180, 180), scale: 0, opacity: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.05 }, 0.15)
        .to(counter, {
          v: 100,
          duration: 2.4,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
          },
        }, 0)
        .to('.loader-bar', { scaleX: 1, duration: 2.4, ease: 'power1.inOut' }, 0)
        .to('.loader-name-0', { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 0.2)
        .to('.loader-frame', { ...sizes[1], ...morph }, 0.9)
        .to('.loader-name-0', { yPercent: -110, duration: 0.35, ease: 'power3.in' }, 0.85)
        .to('.loader-name-1', { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 1.15)
        .to('.loader-frame', { ...sizes[2], ...morph }, 1.65)
        .to('.loader-name-1', { yPercent: -110, duration: 0.35, ease: 'power3.in' }, 1.6)
        .to('.loader-name-2', { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 1.9)
        .to('.loader-char', { y: -14, duration: 0.18, stagger: 0.03, yoyo: true, repeat: 1, ease: 'power2.out' }, 1.95)
        .addLabel('open', 2.55)
        .to('.loader-text', { opacity: 0, y: 24, duration: 0.35, ease: 'power2.in' }, 'open')
        .to('.loader-char', { scale: 4, opacity: 0, duration: 0.5, stagger: 0.02, ease: 'power2.in' }, 'open')
        .add(onReveal, 'open+=0.45')
        .to('.loader-inner', { opacity: 0, duration: 0.4 }, 'open+=0.4')
        .to('.loader-frame', { width: w * 1.05, height: h * 1.05, borderRadius: 0, borderColor: 'transparent', duration: 1, ease: 'expo.inOut' }, 'open+=0.2');

      const hurry = () => tl.timeScale(3);
      window.addEventListener('pointerdown', hurry);
      window.addEventListener('keydown', hurry);
      return () => {
        window.removeEventListener('pointerdown', hurry);
        window.removeEventListener('keydown', hurry);
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      <div className="loader-frame absolute left-1/2 top-[44%] border-2 border-violet/70 shadow-[0_0_0_200vmax_rgb(var(--ink))]" style={{ borderRadius: 30 }}>
        <div className="loader-inner absolute inset-0 overflow-hidden rounded-[inherit] bg-panel">
          <div className="absolute -inset-1/2 animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,rgb(var(--violet)/.55),transparent_30%,rgb(var(--aqua)/.5)_55%,transparent_80%,rgb(var(--violet)/.55))] blur-2xl" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-4xl text-fg md:text-5xl">
          <Logo charClassName="loader-char" />
        </div>
      </div>

      <div className="loader-text pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-10">
        <div className="flex items-end justify-between">
          <span ref={count} className="font-display text-7xl font-black leading-none tabular-nums text-fg/90 md:text-[9rem]">000</span>
          <div className="relative h-9 w-40 overflow-hidden md:h-12 md:w-56">
            {screens.map(({ name, Icon }, i) => (
              <span key={name} className={`loader-name loader-name-${i} absolute inset-0 flex items-center justify-end gap-3 font-display text-2xl font-bold text-fg md:text-4xl`}>
                <Icon className="h-6 w-6 text-aqua md:h-8 md:w-8" /> {name}
              </span>
            ))}
          </div>
        </div>
        <div className="loader-bar mt-5 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-violet to-aqua" />
      </div>
    </div>
  );
};

export default Loader;
