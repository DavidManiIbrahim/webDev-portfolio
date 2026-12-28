import { CSSProperties, useRef } from 'react';
import { Code, Palette, Zap } from 'lucide-react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { features, stats } from '../data';
import IdCard from './IdCard';

const icons = [Code, Palette, Zap];

const About = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      let live = true;
      if (prefersReducedMotion()) return;
      document.fonts.ready.then(contextSafe!(() => {
        if (!live) return;
        const split = SplitText.create('.about-statement', { type: 'words' });
        gsap.from(split.words, {
          opacity: 0.12,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
        });
      }));

      gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
        const target = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });

      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.feature-grid', start: 'top 85%' },
      });
      return () => {
        live = false;
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} id="about" className="overflow-x-clip py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-10">About me</p>

        <p className="about-statement heading max-w-6xl text-4xl !font-bold !leading-[1.1] md:text-6xl lg:text-7xl">
          I'm a software engineer building for web, mobile and desktop, <span className="gradient-text">blending clean code with creative design</span> so every
          interface feels effortless.
        </p>

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-[22rem_1fr] lg:gap-24">
          <IdCard />
          <div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-5xl font-black">
                  <span className="stat-num" data-value={s.value}>{s.value}</span>
                  <span className="gradient-text">{s.suffix}</span>
                </div>
                <p className="mt-2 text-sm text-haze">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-6 text-lg leading-relaxed text-haze">
            <p className="rise">
              I started my journey in web development during college, where I discovered my passion for creating beautiful and functional user interfaces.
              Since then, I've worked with startups and established companies, helping them bring their digital visions to life.
            </p>
            <p className="rise">
              I build web apps with React, mobile apps with React Native and Expo, and desktop apps with Electron, always staying up to date with the latest
              trends and best practices. When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or mentoring aspiring developers.
            </p>
          </div>
          </div>
        </div>

        <div className="feature-grid mt-24 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[i];
            return (
              <div key={f.title} className="feature-card group bg-ink p-8 transition-colors duration-500 hover:bg-panel md:p-10">
                <div className="mb-10 flex items-center justify-between">
                  <span className="float" style={{ '--i': i * 2 } as CSSProperties}>
                    <Icon className="h-9 w-9 text-violet transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-125" />
                  </span>
                  <span className="font-display text-sm text-haze">0{i + 1}</span>
                </div>
                <h3 className="heading mb-3 text-2xl">{f.title}</h3>
                <p className="leading-relaxed text-haze">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
