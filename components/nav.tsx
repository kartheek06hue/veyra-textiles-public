'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useRef, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products/', label: 'Fabrics' },
  { href: '/manufacturing/', label: 'Manufacturing' },
  { href: '/about/', label: 'About' },
];

export function Nav() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const current = pathname.replace(/\/$/, '') || '/';

  return (
    <div className="nav-shell" onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false);
        toggle.current?.focus();
      }
    }}>
      <button className="menu-button" type="button" ref={toggle} aria-expanded={expanded} aria-controls="site-navigation" onClick={() => setExpanded(!expanded)}>
        {expanded ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        <span>{expanded ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="site-navigation" className="site-nav" data-expanded={expanded} aria-label="Main navigation">
        {links.map(({ href, label }) => {
          const path = href.replace(/\/$/, '') || '/';
          const active = current === path || (path !== '/' && current.startsWith(`${path}/`));
          return <Link key={href} href={href} aria-current={current === path ? 'page' : undefined} data-active={active} prefetch={false} onClick={() => setExpanded(false)}>{label}</Link>;
        })}
        <Link className="nav-enquiry" href="/contact/" aria-current={current === '/contact' ? 'page' : undefined} prefetch={false} onClick={() => setExpanded(false)}>Demo enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </nav>
    </div>
  );
}
