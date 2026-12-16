import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import '../styles/product-grid.css';

export function ProductGrid({ products, showMeta = false }: { products: Product[]; showMeta?: boolean }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} showMeta={showMeta} />
      ))}
    </div>
  );
}
