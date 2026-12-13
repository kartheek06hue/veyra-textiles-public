import type { Metadata } from 'next';
import { Boxes, CheckCircle2, Layers3, SlidersHorizontal, Truck } from 'lucide-react';
import { EnquiryBand } from '@/components/site';
import { Visual } from '@/components/visual';

export const metadata: Metadata = { title: 'Manufacturing', description: 'An illustrated workflow covering material selection, weaving, finishing, inspection and dispatch.' };

const stages = [
  { icon: Boxes, title: 'Material selection', text: 'Choose fiber, yarn and weave structure around end use, target weight and the feel of the sample.' },
  { icon: Layers3, title: 'Weaving', text: 'Set warp and weft to the agreed construction. Review the first length for weave appearance and width.' },
  { icon: SlidersHorizontal, title: 'Finishing', text: 'Choose preparation, coloration and finishing steps for the intended hand and shade, then compare with the reference swatch.' },
  { icon: CheckCircle2, title: 'Inspection', text: 'Check representative lengths for shade variation, surface defects, usable width and weight.' },
  { icon: Truck, title: 'Packing & dispatch', text: 'Identify rolls and lots, record measured lengths, and prepare the packed fabric for handover.' },
];

export default function Manufacturing() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap"><p className="eyebrow">Manufacturing</p><h1>From yarn to finished fabric</h1><p>An illustrative mill workflow for woven fabrics, from choosing the fiber to preparing rolls for dispatch.</p></div>
      </section>
      <section className="wrap section manufacturing-body" aria-label="Illustrative manufacturing workflow">
        <figure className="editorial-media manufacturing-media">
          <Visual file="mill" alt="Cream warp threads entering the reed of a loom in an illustrative textile mill" sizes="(max-width: 767px) 92vw, 55vw" priority wide />
          <figcaption>Generated weaving concept · Fictional mill</figcaption>
        </figure>
        <div>
          <p className="eyebrow">The workflow</p><h2>Five stages of production</h2>
          <ol className="process-list">{stages.map(({ icon: Icon, title, text }) => (
            <li key={title}><span className="process-icon"><Icon size={21} aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>
          ))}</ol>
        </div>
      </section>
      <EnquiryBand />
    </>
  );
}
