'use client';

import { useSyncExternalStore, useState } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { categories, categoryName, fabrics, type Category } from '@/lib/catalogue';
import { FabricCard } from './fabric-card';

type Filter = Category | 'all';

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

function initialCategory(): Filter {
  const value = new URLSearchParams(window.location.search).get('category');
  return categories.find(({ id }) => id === value)?.id ?? 'all';
}

export function Catalogue() {
  const linkedCategory = useSyncExternalStore(subscribe, initialCategory, (): Filter => 'all');
  const [category, setCategory] = useState<Filter>();
  const [query, setQuery] = useState('');
  const activeCategory = category ?? linkedCategory;
  const search = query.trim().toLowerCase();
  const results = fabrics.filter((fabric) => {
    if (activeCategory !== 'all' && activeCategory !== fabric.category) return false;
    const terms = [fabric.name, categoryName(fabric.category), fabric.composition, fabric.finish, ...fabric.applications];
    return terms.join(' ').toLowerCase().includes(search);
  });
  const narrowed = activeCategory !== 'all' || query !== '';

  function reset() {
    setCategory('all');
    setQuery('');
  }

  return (
    <section className="wrap catalogue section" aria-label="Browse fabrics">
      <div className="catalogue-controls">
        <div className="filter-set" role="group" aria-label="Fabric category">
          <button type="button" aria-pressed={activeCategory === 'all'} onClick={() => setCategory('all')}>All fabrics</button>
          {categories.map(({ id, name }) => <button key={id} type="button" aria-pressed={activeCategory === id} onClick={() => setCategory(id)}>{name}</button>)}
        </div>
        <label className="search-box">
          <Search size={20} aria-hidden="true" />
          <span className="sr-only">Search fabrics</span>
          <input type="search" placeholder="Search fabrics" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <div className="result-bar">
        <p role="status">{results.length} {results.length === 1 ? 'fabric' : 'fabrics'}</p>
        {narrowed && <button className="clear-button" type="button" onClick={reset}>Clear filters <X size={15} aria-hidden="true" /></button>}
      </div>
      {results.length > 0 ? (
        <div className="card-grid" aria-label="Fabric results">
          {results.map((fabric) => <FabricCard key={fabric.slug} fabric={fabric} />)}
        </div>
      ) : (
        <div className="empty-state">
          <SearchX size={32} aria-hidden="true" />
          <h2>No fabrics match your search</h2>
          <p>Try a different term or reset the catalogue to see all twelve fabrics.</p>
          <button className="action action-solid" type="button" onClick={reset}>Show all fabrics</button>
        </div>
      )}
    </section>
  );
}
