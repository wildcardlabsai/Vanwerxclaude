import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../types';
import { ProductImage } from './ProductImage';
import '../styles/category-card.css';

export function CategoryCard({
  category,
  count,
  large = false,
}: {
  category: Category;
  count?: number;
  large?: boolean;
}) {
  return (
    <Link to={`/shop?category=${category.id}`} className={`cat-card${large ? ' cat-card--large' : ''}`}>
      <ProductImage src={category.image} alt={category.name} />
      <span className="cat-card__label">
        <span>
          <span className="cat-card__name">{large ? category.name : (category.shortName ?? category.name)}</span>
          {large && (
            <span className="cat-card__meta">
              {category.description}
              {count !== undefined && <strong> {count} {count === 1 ? 'product' : 'products'}</strong>}
            </span>
          )}
        </span>
        <i className="cat-card__arrow"><ArrowRight aria-hidden="true" /></i>
      </span>
    </Link>
  );
}
