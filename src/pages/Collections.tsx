import { PageHeader } from '../components/PageHeader';
import { CategoryCard } from '../components/CategoryCard';
import { sortedCategories } from '../data/categories';
import { productsInCategory } from '../data/products';
import { useSeo } from '../hooks/useSeo';
import '../styles/collections.css';

export default function Collections() {
  useSeo({
    title: 'Collections',
    description:
      'Browse VANWERX Transporter accessories by collection: speaker pods, phone holders, dashboard, headrest and interior accessories.',
  });

  const collections = sortedCategories
    .map((c) => ({ category: c, count: productsInCategory(c.id).length }))
    .filter((c) => c.count > 0);

  return (
    <>
      <PageHeader title="Collections" intro="Browse the range by collection." />
      <section className="section">
        <div className="container collections">
          {collections.map(({ category, count }) => (
            <CategoryCard key={category.id} category={category} count={count} large />
          ))}
        </div>
      </section>
    </>
  );
}
