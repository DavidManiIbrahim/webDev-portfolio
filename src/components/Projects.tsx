import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { projects, storeLinks } from '../data';
import Link from './Link';
import ProjectCard from './ProjectCard';
import StoreLogo from './StoreLogo';

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);
const preview = others.slice(0, 6);

const Projects = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('.feat').forEach((card) => {
        const img = card.querySelector('.feat-img');
        gsap.fromTo(
          card.querySelector('.feat-media'),
          { clipPath: 'inset(18% 10% 18% 10% round 28px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: card, start: 'top 90%', end: 'top 30%', scrub: true } }
        );
        gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.05, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(card.querySelectorAll('.feat-copy > *'), {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 60%' },
        });
      });
      gsap.utils.toArray<HTMLElement>('.card').forEach((c, i) => {
        gsap.from(c, { y: 60, opacity: 0, duration: 0.8, delay: (i % 3) * 0.08, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: c, start: 'top 92%' } });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="projects" className="py-28 md:py-40">
      <div className="container-x">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6">{projects.length} projects</p>
            <h2 className="reveal heading text-5xl md:text-7xl">
              Featured <span className="gradient-text">projects</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-haze">A showcase of my recent work and technical capabilities, from e-commerce to records management.</p>
        </div>

        <div className="space-y-28 md:space-y-40">
          {featured.map((p, i) => (
            <article key={p.title} className="feat grid items-center gap-10 lg:grid-cols-12">
              <a
                href={p.liveUrl || p.playStoreUrl || p.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className={`feat-media group relative block aspect-[16/10] overflow-hidden rounded-[28px] bg-panel lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}
              >
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="feat-img h-full w-full object-cover" />
                <span className="absolute right-5 top-5 flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-fg text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight />
                </span>
              </a>
              <div className={`feat-copy lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                <span className="font-display text-sm text-haze">0{i + 1} / 0{featured.length}</span>
                <h3 className="heading mt-4 text-3xl md:text-5xl">{p.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-haze">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-haze">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      Live demo <ArrowUpRight size={18} />
                    </a>
                  )}
                  {storeLinks(p).map((s) => (
                    <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <StoreLogo name={s.name} /> {s.name}
                    </a>
                  ))}
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                      <Github size={18} /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-40">
          <h3 className="reveal heading mb-12 text-3xl md:text-5xl">
            More <span className="gradient-text">projects</span>
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {preview.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <Link href="/projects" className="btn-primary shine group !px-8 !py-4 text-lg">
              View more projects <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
