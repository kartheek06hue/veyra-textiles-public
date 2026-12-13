import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Layers3, ScanLine } from 'lucide-react';
import { Action, EnquiryBand, TextLink } from '@/components/site';
import { FabricCard } from '@/components/fabric-card';
import { Visual } from '@/components/visual';
import { categories, fabrics } from '@/lib/catalogue';

const featured = [fabrics[0], fabrics[4], fabrics[9]];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span />Surat, India · Textile concept</p>
          <h1>Woven for<br />possibilities<span>.</span></h1>
          <p className="hero-description">Explore woven fabrics for fashion brands, garment makers and wholesale buyers.</p>
          <div className="actions">
            <Action href="/products/" tone="light">Explore fabrics</Action>
            <Action href="/contact/" tone="ghost">Demo enquiry</Action>
          </div>
        </div>
        <div className="hero-media">
          <Visual file="hero" alt="Textile rolls in sand, brown and forest green" sizes="(max-width: 767px) 100vw, 55vw" priority wide />
          <a href="#collection" className="hero-scroll" aria-label="Scroll to featured fabrics"><ArrowDownRight size={21} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="section wrap" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow">The fabric library</p><h2>Featured fabrics</h2></div>
          <TextLink href="/products/">View full catalogue</TextLink>
        </div>
        <div className="card-grid">{featured.map((fabric) => <FabricCard key={fabric.slug} fabric={fabric} />)}</div>
      </section>
      <section className="section sand-section">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">Browse by fiber</p><h2>Fabric families</h2></div></div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link href={`/products/?category=${category.id}`} prefetch={false} key={category.id} className="category-link">
                <div><h3>{category.name}</h3><p>{category.description}</p></div>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap home-process">
        <figure className="editorial-media">
          <Visual file="mill" alt="Illustrative loom with cream warp threads passing through its reed" sizes="(max-width: 767px) 92vw, 50vw" wide />
          <figcaption>Generated concept image · Weaving</figcaption>
        </figure>
        <div className="editorial-copy">
          <p className="eyebrow">Manufacturing</p>
          <h2>From yarn to finished fabric</h2>
          <p>Follow an example of how woven fabrics move through material selection, weaving, finishing, inspection and dispatch.</p>
          <TextLink href="/manufacturing/">Explore the process</TextLink>
        </div>
      </section>
      <section className="section border-top">
        <div className="wrap sourcing">
          <div><p className="eyebrow">Sourcing &amp; quality</p><h2>What we look for in a fabric</h2></div>
          <div className="sourcing-point"><Layers3 aria-hidden="true" /><h3>Fit for the garment</h3><p>Start with end use, then compare fiber, weight, width and finish.</p></div>
          <div className="sourcing-point"><ScanLine aria-hidden="true" /><h3>Checks before dispatch</h3><p>Review shade, dimensions and surface consistency against an approved reference.</p></div>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
