import type { Product } from '../types';
import { getCategory } from '../data/categories';
import { EtsyButton } from './EtsyButton';
import { ProductImage } from './ProductImage';
import '../styles/product-card.css';

export function ProductCard({ product, showMeta = false }: { product: Product; showMeta?: boolean }) {
  const { name, description, image, etsyUrl, compatibility } = product;
  const category = getCategory(product.category);

  const image_ = <ProductImage src={image} alt={name} />;
  const linkProps = { href: etsyUrl, target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <article className="product-card">
      {etsyUrl ? (
        <a {...linkProps} className="product-card__img" tabIndex={-1} aria-hidden="true">{image_}</a>
      ) : (
        <div className="product-card__img">{image_}</div>
      )}
      <div className="product-card__body">
        {showMeta && category && <p className="product-card__cat">{category.name}</p>}
        <h3 className="product-card__name">
          {etsyUrl ? <a {...linkProps}>{name}</a> : name}
        </h3>
        <p className="product-card__desc">{description}</p>
        {showMeta && compatibility.length > 0 && (
          <ul className="product-card__compat" aria-label="Compatible with">
            {compatibility.map((g) => <li key={g}>{g}</li>)}
          </ul>
        )}
        <EtsyButton url={etsyUrl} productName={name} />
      </div>
    </article>
  );
}
