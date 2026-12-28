import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Github, Mail } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { profile, socials } from '../data';

const Hero = ({ ready }: { ready: boolean }) => {
  const root = useRef<HTMLElement>(null);
  const [role, setRole] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  useGSAP(
    (_ctx, contextSafe) => {
      let live = true;
      if (!ready) return;
      if (prefersReducedMotion()) {
        gsap.set('.hero-fade, .hero-name', { autoAlpha: 1 });
        return;
      }
      document.fonts.ready.then(contextSafe!(() => {
        if (!live) return;
        // Split the plain line into letters; the gradient line is split into words that each carry the
        // gradient, because background-clip text does not reach letters inside their own boxes.
        const first = SplitText.create('.hero-line-1', { type: 'words,chars', mask: 'chars' });
        const second = SplitText.create('.hero-line-2', { type: 'words', mask: 'words', wordsClass: 'gradient-text' });
        gsap.set('.hero-name', { autoAlpha: 1 });
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(first.chars, { yPercent: 120, duration: 1.2, stagger: 0.025 })
          .from(second.words, { yPercent: 120, duration: 1.2 }, 0.25)
          .fromTo('.hero-fade', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, '-=0.8')
          .from('.hero-photo', { clipPath: 'inset(100% 0 0 0)', scale: 1.15, duration: 1.4 }, '-=1.1');
      }));

      gsap.to('.hero-name', {
        yPercent: -25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      return () => {
        live = false;
      };
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section ref={root} id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-violet/25 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-aqua/15 blur-[140px]" />

      <div className="container-x relative">
        <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="hero-fade invisible max-w-xl">
            <p className="eyebrow mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for projects
            </p>
            <p className="text-2xl font-light text-white md:text-3xl">
              I'm a{' '}
              <span key={role} className="inline-block animate-[fadeIn_.6s_ease_both] font-display font-bold gradient-text">
                {profile.roles[role]}
              </span>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-haze">{profile.intro}</p>
          </div>

          <div className="hero-photo h-40 w-32 shrink-0 overflow-hidden rounded-2xl md:h-56 md:w-44">
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover grayscale transition duration-700 hover:grayscale-0" />
          </div>
        </div>

        <h1 className="hero-name heading invisible text-[13vw] uppercase md:text-[11.5vw]">
          <span className="hero-line-1 block">David Mani</span>
          <span className="hero-line-2 block">
            <span className="gradient-text">Ibrahim</span>
          </span>
        </h1>

        <div className="hero-fade invisible mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View my work <ArrowDownRight size={18} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost">
              <Mail size={18} /> Email me
            </a>
          </div>
          <div className="flex items-center gap-5 text-sm text-haze">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">
                {s.name === 'GitHub' && <Github size={16} />}
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
