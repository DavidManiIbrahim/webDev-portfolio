import { AnchorHTMLAttributes, MouseEvent } from 'react';
import { useRouter } from '../lib/router';

/** A link inside the site. Sections of the page already open scroll; anything else changes page. */
const Link = ({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => {
  const { path, navigate } = useRouter();
  const [page, hash] = href.split('#');
  const samePage = (page || '/') === path;

  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (samePage && hash) return;
    e.preventDefault();
    if (samePage) window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate(href);
  };

  return <a href={samePage && hash ? `#${hash}` : href} onClick={click} {...rest} />;
};

export default Link;
