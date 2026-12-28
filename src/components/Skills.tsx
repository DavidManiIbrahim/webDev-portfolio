import { CSSProperties, useRef } from 'react';
import { Check } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { skills, strengths, tools } from '../data';
import ToolLogo from './ToolLogo';

const Skills = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set('.skill-fill', { scaleX: 1 });
        return;
      }
      gsap.utils.toArray<HTMLElement>('.skill-row').forEach((row, i) => {
        const scrollTrigger = { trigger: row, start: 'top 92%' };
        const num = row.querySelector<HTMLElement>('.skill-num')!;
        const n = { v: 0 };
        gsap.from(row, { y: 50, opacity: 0, scale: 0.9, duration: 0.7, delay: (i % 4) * 0.08, ease: 'back.out(1.6)', scrollTrigger });
        gsap.to(n, { v: Number(num.dataset.value), duration: 1.3, ease: 'power2.out', scrollTrigger, onUpdate: () => (num.textContent = String(Math.round(n.v))) });
        gsap.fromTo(
          row.querySelector('.skill-fill'),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%' } }
        );
      });
      // The pills have CSS transitions, so say where to end: reading it from the page can catch them half faded.
      gsap.fromTo('.tool-pill', { y: 20, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.04,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.tool-cloud', start: 'top 85%' },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="skills" className="bg-panel/60 py-28 md:py-40">
      <div className="container-x">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6">Skills &amp; technologies</p>
            <h2 className="reveal heading text-5xl md:text-7xl">
              My <span className="gradient-text">toolkit</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-haze">A comprehensive toolkit for building modern web and mobile applications.</p>
        </div>

        <div className="grid gap-20 lg:grid-cols-2">
          <ul className="grid grid-cols-3 content-start gap-2.5 sm:grid-cols-4">
            {skills.map((s, i) => (
              <li key={s.name} className="skill-row">
                <div className="tilt group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink p-3 sm:p-3.5 hover:border-violet/50">
                  <div className="float flex w-max gap-2" style={{ '--i': i } as CSSProperties}>
                    {s.name.split(' / ').map((n) => (
                      <ToolLogo key={n} name={n} className="h-6 w-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                    ))}
                  </div>
                  <p className="mt-4 font-display text-2xl sm:text-3xl font-black tabular-nums">
                    <span className="skill-num" data-value={s.level}>{s.level}</span>
                    <span className="gradient-text">%</span>
                  </p>
                  <p className="mb-3 mt-1 flex-1 text-xs leading-snug text-haze">{s.name}</p>
                  <div className="h-1 overflow-hidden rounded-full bg-line">
                    <div className="skill-fill shine h-full origin-left rounded-full bg-gradient-to-r from-violet to-aqua" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="reveal heading mb-8 text-2xl">Tools &amp; platforms</h3>
            <div className="tool-cloud flex flex-wrap gap-3">
              {tools.map((t) => (
                <span key={t} className="tool-pill group/pill inline-flex cursor-default items-center gap-2.5 rounded-full border border-line px-5 py-2.5 text-haze transition hover:border-violet hover:bg-violet/10 hover:text-fg">
                  <ToolLogo name={t} className="h-5 w-5 transition-transform duration-500 group-hover/pill:rotate-[360deg] group-hover/pill:scale-125" />
                  {t}
                </span>
              ))}
            </div>

            <h3 className="reveal heading mb-6 mt-16 text-2xl">What I bring</h3>
            <ul className="space-y-4">
              {strengths.map((s) => (
                <li key={s} className="rise flex items-start gap-3 text-haze">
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
