import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categoryName, type Fabric } from '@/lib/catalogue';
import { productPath } from '@/lib/paths';
import { Visual } from './visual';

export function FabricCard({ fabric }: { fabric: Fabric }) {
  return (
    <article className="fabric-card">
      <div className="fabric-image">
        <Visual file={fabric.slug} alt={fabric.alt} sizes="(max-width: 540px) 92vw, (max-width: 950px) 45vw, 400px" />
      </div>
      <div className="card-body">
        <div>
          <p className="eyebrow">{categoryName(fabric.category)}</p>
          <h3><Link href={productPath(fabric.slug)} prefetch={false}>{fabric.name}</Link></h3>
          <p className="fabric-summary">{fabric.gsm} g/m² <span aria-hidden="true">·</span> {fabric.width} cm wide</p>
        </div>
        <ArrowUpRight aria-hidden="true" size={20} />
      </div>
    </article>
  );
}
