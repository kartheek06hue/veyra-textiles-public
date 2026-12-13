import type { Metadata } from 'next';
import { Catalogue } from '@/components/catalogue';
import { EnquiryBand } from '@/components/site';

export const metadata: Metadata = {
  title: 'Fabric catalogue',
  description: 'Browse twelve illustrative woven fabrics by fiber, weight and end use.',
};

export default function Products() {
  return (
    <>
      <header className="page-intro">
        <div className="wrap">
          <p className="eyebrow">The fabric library</p>
          <h1>Fabric catalogue</h1>
          <p>Compare fabric weights, finishes and suggested applications across four fiber families. All specifications are illustrative.</p>
        </div>
      </header>
      <Catalogue />
      <EnquiryBand />
    </>
  );
}
