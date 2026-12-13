import { Action } from '@/components/site';

export default function NotFound() {
  return (
    <section className="page-intro missing">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>The page may have moved. Browse the fabric catalogue or return to the Veyra homepage.</p>
        <div className="actions"><Action href="/products/">Browse fabrics</Action><Action href="/" tone="outline">Return home</Action></div>
      </div>
    </section>
  );
}
