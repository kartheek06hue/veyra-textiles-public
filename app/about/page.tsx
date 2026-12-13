import type { Metadata } from 'next';
import { Layers3, ListChecks, MessagesSquare } from 'lucide-react';
import { EnquiryBand, TextLink } from '@/components/site';
import { Visual } from '@/components/visual';

export const metadata: Metadata = { title: 'About Veyra', description: 'The fictional story and sourcing philosophy behind the Veyra Textiles demo.' };

const values = [
  { icon: Layers3, title: 'Start with the material', text: 'Choose a weave for the garment it needs to become. Weight, hand and drape each shape how a style wears.' },
  { icon: ListChecks, title: 'Make specifications useful', text: 'Record composition, width and finish together so sourcing teams can compare materials on the same terms.' },
  { icon: MessagesSquare, title: 'Work from a clear brief', text: 'Begin with the intended garment, quantity and finish, then agree on a sample reference before discussing a run.' },
];

export default function About() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap"><p className="eyebrow">About Veyra</p><h1>Fabric sourcing with the garment in mind</h1><p>Veyra is a fictional Surat textile supplier created to demonstrate how buyers can move from fabric discovery to a useful sourcing brief.</p></div>
      </section>
      <section className="section wrap home-process">
        <figure className="editorial-media">
          <Visual file="story" alt="Woven swatches, folded fabrics and a spool of yarn on a sampling bench" sizes="(max-width: 767px) 92vw, 50vw" wide priority />
          <figcaption>Generated concept image · Sampling bench</figcaption>
        </figure>
        <div className="editorial-copy">
          <p className="eyebrow">Our story</p><h2>From the sampling table</h2>
          <p>In Veyra’s fictional story, a small Surat sourcing team began by assembling fabric samples for local garment makers. The team organized its library around what buyers need to compare first, from a crisp shirting cotton to a fluid rayon for dresses.</p>
          <p>That idea guides this demo catalogue. Every sample specification connects the fabric to a possible use, so buyers can narrow the list and put together a more specific brief.</p>
          <TextLink href="/products/">Browse the fabric library</TextLink>
        </div>
      </section>
      <section className="section sand-section">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">Our approach</p><h2>How we work with buyers</h2></div></div>
          <div className="values-grid">{values.map(({ icon: Icon, title, text }) => <div key={title}><Icon aria-hidden="true" size={25} /><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
