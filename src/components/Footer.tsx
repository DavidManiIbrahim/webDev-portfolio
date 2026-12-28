import { useRef } from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { useRouter } from '../lib/router';
import Link from './Link';
import Logo from './Logo';
import { callLink, profile, socials, whatsappLink } from '../data';
import SocialLogo from './SocialLogo';
import WhatsAppLogo from './WhatsAppLogo';

const Footer = () => {
  const root = useRef<HTMLElement>(null);
  const { path } = useRouter();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.foot-char', {
        yPercent: 120,
        rotation: (i) => (i % 2 ? 25 : -25),
        ease: 'back.out(1.6)',
        stagger: 0.06,
        scrollTrigger: { trigger: '.foot-name', start: 'top 100%', end: 'bottom 88%', scrub: 0.8 },
      });
    },
    { scope: root, dependencies: [path], revertOnUpdate: true }
  );

  return (
  <footer ref={root} className="overflow-hidden border-t border-line pt-16">
    <div className="container-x">
      <div className="flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="heading text-3xl md:text-5xl">Have an idea?</p>
          <p className="mt-3 text-lg text-haze">You can reach out to me on WhatsApp or call.</p>
          <div className="mb-8 mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary shine">
              <WhatsAppLogo /> WhatsApp
            </a>
            <a href={callLink} className="btn-ghost">
              <Phone size={18} /> Call {profile.phone}
            </a>
          </div>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-lg text-haze transition hover:text-violet">
            <Mail size={18} /> {profile.email}
          </a>
        </div>
        <div className="flex items-start gap-6 text-sm text-haze">
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-fg">
              <SocialLogo name={s.name} /> {s.name}
            </a>
          ))}
          <Link href="/projects" className="transition hover:text-fg">
            All projects
          </Link>
          <a href="#home" className="inline-flex items-center gap-1 transition hover:text-fg">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="foot-name mt-16 select-none pb-6 text-center text-[17vw] text-fg/[0.12] xl:text-[14rem]">
        <Logo charClassName="foot-char" />
      </div>
      <div className="flex flex-col justify-between gap-2 border-t border-line py-6 text-sm text-haze md:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and developed with React, Tailwind &amp; GSAP</span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
