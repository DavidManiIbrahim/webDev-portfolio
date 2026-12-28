import { ArrowUpRight, Github } from 'lucide-react';
import { Project, storeLinks } from '../data';
import StoreLogo from './StoreLogo';

const ProjectCard = ({ project: p }: { project: Project }) => {
  const links = [...(p.liveUrl ? [{ name: 'Live demo', url: p.liveUrl }] : []), ...storeLinks(p)];
  return (
    <article className="card h-full">
      <div className="tilt group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel hover:border-violet/50">
        <div className="aspect-[16/10] overflow-hidden">
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="heading text-xl">{p.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-haze">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="rounded-full bg-fg/5 px-2.5 py-1 text-xs text-haze">
                {t}
              </span>
            ))}
          </div>
          {(links.length > 0 || p.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-5 text-sm">
              {links.map((l) => (
                <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium transition hover:text-violet">
                  {l.name === 'Live demo' ? (
                    <>
                      {l.name} <ArrowUpRight size={16} />
                    </>
                  ) : (
                    <>
                      <StoreLogo name={l.name} className="mr-1 h-4 w-4" /> {l.name}
                    </>
                  )}
                </a>
              ))}
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-haze transition hover:text-fg">
                  <Github size={16} /> Source
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
