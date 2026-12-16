import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { Search, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProductGrid } from '../components/ProductGrid';
import { getCategory, sortedCategories } from '../data/categories';
import { GENERATIONS, activeProducts } from '../data/products';
import { useSeo } from '../hooks/useSeo';
import type { Generation } from '../types';
import '../styles/shop.css';

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const categoryParam = params.get('category') ?? '';
  const genParam = params.get('gen') ?? '';
  const category = getCategory(categoryParam) ? categoryParam : '';
  const gen = (GENERATIONS as string[]).includes(genParam) ? (genParam as Generation) : '';

  useSeo({
    title: category ? `${getCategory(category)!.name} | Shop` : 'Shop the Collection',
    description:
      'Browse the full VANWERX range of Volkswagen Transporter accessories. Filter by category or Transporter generation, then buy through Etsy.',
  });

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Only offer categories that actually contain products
  const shopCategories = sortedCategories.filter((c) => activeProducts.some((p) => p.category === c.id));

  const results = useMemo(() => {
    const terms = normalise(q).split(' ').filter(Boolean);
    return activeProducts.filter((p) => {
      if (category && p.category !== category) return false;
      if (gen && !p.compatibility.includes(gen)) return false;
      if (terms.length) {
        const haystack = normalise(
          [p.name, p.description, getCategory(p.category)?.name ?? '', p.compatibility.join(' ')].join(' '),
        );
        // Also match against a space-free copy so "cup holder" finds "Cupholder"
        const compact = haystack.replace(/ /g, '');
        return terms.every((t) => haystack.includes(t) || compact.includes(t));
      }
      return true;
    });
  }, [q, category, gen]);

  const hasFilters = Boolean(q || category || gen);

  return (
    <>
      <PageHeader
        title="The VANWERX Collection"
        intro="Explore our range of practical accessories, designed for Volkswagen Transporter owners."
      />

      <section className="section">
        <div className="container shop">
          <div className="filters" role="search" aria-label="Filter products">
            <div className="filters__search">
              <Search aria-hidden="true" />
              <label htmlFor="shop-search" className="sr-only">Search products</label>
              <input
                id="shop-search"
                type="search"
                placeholder="Search products"
                value={q}
                onChange={(e) => update('q', e.target.value)}
              />
            </div>

            <fieldset className="filters__group">
              <legend>Category</legend>
              <div className="chips">
                <button type="button" className="chip" aria-pressed={!category} onClick={() => update('category', '')}>
                  All
                </button>
                {shopCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="chip"
                    aria-pressed={category === c.id}
                    onClick={() => update('category', category === c.id ? '' : c.id)}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="filters__group">
              <legend>Transporter</legend>
              <div className="chips">
                <button type="button" className="chip" aria-pressed={!gen} onClick={() => update('gen', '')}>
                  All
                </button>
                {GENERATIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className="chip chip--gen"
                    aria-pressed={gen === g}
                    onClick={() => update('gen', gen === g ? '' : g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="shop__bar">
            <p aria-live="polite">
              <strong>{results.length}</strong> {results.length === 1 ? 'product' : 'products'}
            </p>
            {hasFilters && (
              <button type="button" className="link-clear" onClick={() => setParams({}, { replace: true })}>
                <X aria-hidden="true" /> Clear filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results} showMeta />
          ) : (
            <div className="shop__empty">
              <h2>No products match your search</h2>
              <p>Try a different search term, or clear the filters to see the full range.</p>
              <button type="button" className="btn btn--red" onClick={() => setParams({}, { replace: true })}>
                Show all products
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
