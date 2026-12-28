import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-line/60 bg-ink/75 py-3 backdrop-blur-xl' : 'py-6'}`}>
      <nav className="container-x flex items-center justify-between">
        <a href="#home" className="font-display text-xl font-extrabold tracking-tight">
          Mani<span className="gradient-text">.</span>
        </a>

        <div className={`hidden items-center gap-1 rounded-full border border-line px-2 py-1.5 md:flex`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-4 py-1.5 text-sm text-haze transition hover:bg-white/10 hover:text-white">
              {item.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn-primary hidden !px-5 !py-2 text-sm md:inline-flex">
          Let's talk
        </a>

        <button className="relative z-50 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 transition-all duration-500 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        {navItems.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="heading border-b border-line py-4 text-5xl transition-all duration-500"
            style={{ transitionDelay: open ? `${i * 60}ms` : '0ms', transform: open ? 'none' : 'translateY(20px)' }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
};

export default Header;
