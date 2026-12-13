import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Nav } from './nav';

export function Brand() {
  return (
    <Link href="/" className="brand" prefetch={false}>
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-name">VEYRA <span>TEXTILES</span></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap head-inner">
        <Brand />
        <Nav />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div><Brand /><p>Woven for possibilities.</p></div>
          <div className="footer-links">
            <Link href="/products/" prefetch={false}>Fabrics</Link>
            <Link href="/manufacturing/" prefetch={false}>Manufacturing</Link>
            <Link href="/about/" prefetch={false}>About</Link>
            <Link href="/contact/" prefetch={false}>Demo enquiries <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© Veyra Textiles</p>
          <p>Fictional textile supplier · Portfolio demonstration</p>
        </div>
      </div>
    </footer>
  );
}

export function Action({ href, children, tone = 'solid' }: {
  href: string;
  children: React.ReactNode;
  tone?: 'solid' | 'light' | 'outline' | 'ghost';
}) {
  return <Link href={href} prefetch={false} className={`action action-${tone}`}>{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-link" prefetch={false}>{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}

export function EnquiryBand() {
  return (
    <section className="enquiry-band">
      <div className="wrap band-inner">
        <div><p className="eyebrow">Fabric sourcing</p><h2>Have a fabric in mind?</h2><p>Explore how a fabric brief comes together with our demo enquiry.</p></div>
        <Action href="/contact/" tone="light">Start a demo enquiry</Action>
      </div>
    </section>
  );
}
