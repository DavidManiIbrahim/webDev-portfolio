import { Sparkle } from 'lucide-react';
import { tools } from '../data';

const words = ['React', 'TypeScript', 'Next.js', 'React Native', 'Tailwind', ...tools];

const Marquee = () => (
  <div className="relative -rotate-1 overflow-hidden border-y border-line bg-gradient-to-r from-violet-deep/40 via-ink to-aqua/10 py-5" aria-label="Technologies I use">
    <div className="flex w-max animate-marquee gap-8">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-8 font-display text-2xl font-bold uppercase tracking-tight text-white/80 md:text-4xl" aria-hidden={i >= words.length}>
          {w}
          <Sparkle size={20} className="text-violet" />
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
