import { useRef } from 'react';
import { Check } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { skills, strengths, tools } from '../data';

const Skills = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set('.skill-fill', { scaleX: 1 });
        return;
      }
      gsap.utils.toArray<HTMLElement>('.skill-row').forEach((row) => {
        gsap.fromTo(
          row.querySelector('.skill-fill'),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%' } }
        );
      });
      gsap.from('.tool-pill', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.tool-cloud', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="skills" className="bg-panel py-28 md:py-40">
      <div className="container-x">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6">Skills &amp; technologies</p>
            <h2 className="heading text-5xl md:text-7xl">
              My <span className="gradient-text">toolkit</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-haze">A comprehensive toolkit for building modern web and mobile applications.</p>
        </div>

        <div className="grid gap-20 lg:grid-cols-2">
          <ul className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <li key={s.name} className="skill-row group py-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="font-display text-lg font-bold transition group-hover:translate-x-2">{s.name}</span>
                  <span className="font-display text-sm tabular-nums text-haze">{s.level}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-line">
                  <div className="skill-fill h-full origin-left rounded-full bg-gradient-to-r from-violet to-aqua" style={{ width: `${s.level}%` }} />
                </div>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="heading mb-8 text-2xl">Tools &amp; platforms</h3>
            <div className="tool-cloud flex flex-wrap gap-3">
              {tools.map((t) => (
                <span key={t} className="tool-pill cursor-default rounded-full border border-line px-5 py-2.5 text-haze transition hover:border-violet hover:bg-violet/10 hover:text-white">
                  {t}
                </span>
              ))}
            </div>

            <h3 className="heading mb-6 mt-16 text-2xl">What I bring</h3>
            <ul className="space-y-4">
              {strengths.map((s) => (
                <li key={s} className="flex items-start gap-3 text-haze">
                  <span className="mt-0.5 rounded-full bg-violet/15 p-1 text-violet">
                    <Check size={14} />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
