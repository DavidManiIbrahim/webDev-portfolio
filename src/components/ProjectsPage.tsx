import { CSSProperties, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { Platform, platformsOf, projects, thumb } from '../data';
import Link from './Link';
import ProjectCard from './ProjectCard';

const filters: ('All' | Platform)[] = ['All', 'Web', 'Mobile', 'Desktop'];
const matching = (f: (typeof filters)[number]) => projects.filter((p) => f === 'All' || platformsOf(p).includes(f));

const ProjectsPage = () => {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const list = matching(filter);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.stack', { x: 260, y: -60, rotation: 40, scale: 0.4, opacity: 0, duration: 1.1, delay: 0.35, stagger: 0.12, ease: 'back.out(1.4)' });
      gsap.to('.stack', { yPercent: (i) => -50 - i * 45, ease: 'none', scrollTrigger: { start: 0, end: 700, scrub: 0.5 } });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set('.card', { opacity: 0, y: 50 });
      ScrollTrigger.batch('.card', {
        start: 'top 95%',
        once: true,
        onEnter: (cards) => gsap.to(cards, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'all' }),
      });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <section ref={root} id="home" className="relative min-h-screen overflow-hidden pb-28 pt-36 md:pb-40 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 drift h-[36rem] w-[36rem] rounded-full bg-violet/20 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[4%] top-28 hidden h-80 w-[34rem] lg:block">
        {projects.slice(0, 4).map((p, i) => (
          <div key={p.title} className="stack absolute" style={{ left: `${[0, 42, 14, 56][i]}%`, top: `${[4, 0, 50, 44][i]}%` }}>
            <div className="float" style={{ '--i': i * 1.7 } as CSSProperties}>
              <img src={thumb(p)} alt="" className="aspect-[16/10] w-56 rounded-xl border border-fg/15 object-cover object-top shadow-2xl shadow-black/30" style={{ rotate: `${[-7, 5, 4, -5][i]}deg` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="container-x relative">
        <Link href="/#projects" className="group mb-10 inline-flex items-center gap-2 text-haze transition hover:text-fg">
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" /> Back to home
        </Link>
        <h1 className="reveal heading text-6xl md:text-8xl">
          All <span className="gradient-text">projects</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-haze">Everything on show, from apps in the stores to client websites and personal projects.</p>

        <div className="mb-12 mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects by platform">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                f === filter ? 'border-fg bg-fg text-ink' : 'border-line text-haze hover:border-violet hover:text-fg'
              }`}
            >
              {f} <span className="ml-1 tabular-nums opacity-60">{matching(f).length}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} projects
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
