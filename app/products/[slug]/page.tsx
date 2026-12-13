import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Action } from '@/components/site';
import { FabricCard } from '@/components/fabric-card';
import { Visual } from '@/components/visual';
import { categoryName, fabrics, findFabric, validateCatalogue } from '@/lib/catalogue';
import { enquiryPath } from '@/lib/paths';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  validateCatalogue();
  return fabrics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fabric = findFabric((await params).slug);
  return fabric ? { title: fabric.name, description: fabric.description } : { title: 'Fabric unavailable' };
}

const colorSwatches: Record<string, string> = {
  Forest: '#294941', Chalk: '#ebe8df', 'Pale blue': '#a8bdce', Camel: '#a37c53', Ink: '#203141',
  Olive: '#636447', Ivory: '#ece1cf', 'Mist blue': '#c1ced4', Sand: '#ceb48e',
  Burgundy: '#673745', Onyx: '#252626', Petal: '#d4aeb5', Champagne: '#d1af76', Pearl: '#e8dfcf',
  Midnight: '#242c47', Charcoal: '#444545', Plum: '#513f55', Navy: '#253956', Rust: '#9c513d',
  Juniper: '#405b4d', Cream: '#eee5d5', Mushroom: '#a69686', Graphite: '#575755',
  'Dusty rose': '#ae7d78', Putty: '#bfae9b', Slate: '#6a7882', Oatmeal: '#cab89b',
  Stone: '#9b9184', Clay: '#aa6d57', Sage: '#85917f', White: '#fff', Steel: '#73858b',
  Moss: '#77784d', Flax: '#b5a480', Indigo: '#3a465e',
};

export default async function Product({ params }: Props) {
  const fabric = findFabric((await params).slug);
  if (!fabric) notFound();

  const related = fabrics.filter((entry) => entry.category === fabric.category && entry.slug !== fabric.slug);
  const specs = [
    ['Composition', fabric.composition],
    ['Weight', `${fabric.gsm} g/m²`],
    ['Width', `${fabric.width} cm`],
    ['Illustrative MOQ', `${fabric.moq} m`],
    ['Finish', fabric.finish],
  ] as const;

  return (
    <>
      <div className="wrap product-detail">
        <Link href="/products/" className="back-link" prefetch={false}><ArrowLeft size={17} aria-hidden="true" /> Back to fabrics</Link>
        <div className="detail-grid">
          <figure className="detail-media">
            <Visual file={fabric.slug} alt={fabric.alt} sizes="(max-width: 767px) 92vw, 50vw" priority />
            <figcaption>Generated fabric concept</figcaption>
          </figure>
          <div className="detail-copy">
            <p className="eyebrow">{categoryName(fabric.category)}</p>
            <h1>{fabric.name}</h1>
            <p className="detail-description">{fabric.description}</p>
            <h2 className="subheading">Illustrative specifications</h2>
            <dl className="specs">{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <h2 className="subheading">Sample colors</h2>
            <ul className="swatches">
              {fabric.colors.map((color) => <li key={color}><span style={{ backgroundColor: colorSwatches[color] }} aria-hidden="true" />{color}</li>)}
            </ul>
            <h2 className="subheading">Suggested applications</h2>
            <p>{fabric.applications.join(' · ')}</p>
            <Action href={enquiryPath(fabric.slug)}>Start a demo enquiry</Action>
            <p className="detail-note">Sample specifications for this portfolio demo. No live stock or pricing.</p>
          </div>
        </div>
      </div>
      <section className="sand-section section">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">{categoryName(fabric.category)}</p><h2>Related fabrics</h2></div></div>
          <div className="card-grid">{related.map((entry) => <FabricCard key={entry.slug} fabric={entry} />)}</div>
        </div>
      </section>
    </>
  );
}
