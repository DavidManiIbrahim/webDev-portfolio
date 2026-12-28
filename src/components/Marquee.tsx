import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { Sparkle } from 'lucide-react';
import { tools } from '../data';
import ToolLogo from './ToolLogo';

const words = ['React', 'TypeScript', 'Next.js', 'React Native', 'Tailwind', ...tools];

/** Runs on its own, and speeds up with the scroll. */
const Marquee = () => {
  const strip = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const speed = { v: 1 };
    const set = () => strip.current?.getAnimations().forEach((a) => (a.playbackRate = speed.v));
    ScrollTrigger.create({
      onUpdate: (self) => {
        speed.v = Math.max(speed.v, 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5));
        gsap.to(speed, { v: 1, duration: 1.2, ease: 'power2.out', overwrite: true, onUpdate: set });
      },
    });
  });

  return (
  <div className="relative -rotate-1 overflow-hidden border-y border-line bg-gradient-to-r from-violet-deep/40 via-ink to-aqua/10 py-5" aria-label="Technologies I use">
    <div ref={strip} className="flex w-max animate-marquee gap-8">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-8 font-display text-2xl font-bold uppercase tracking-tight text-fg/80 md:text-4xl" aria-hidden={i >= words.length}>
          <ToolLogo name={w} className="h-7 w-7 md:h-9 md:w-9" />
          {w}
          <Sparkle size={20} className="text-violet" />
        </span>
      ))}
    </div>
  </div>
  );
};

export default Marquee;
