import type { Category } from '../types';
import { CategoryCard } from './CategoryCard';
import '../styles/category-grid.css';

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="cat-grid">
      {categories.map((c) => (
        <CategoryCard key={c.id} category={c} />
      ))}
    </div>
  );
}
