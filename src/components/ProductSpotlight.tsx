import { Link } from 'react-router';
import { ArrowRight, Check } from 'lucide-react';
import { spotlight } from '../data/home';
import { activeProducts } from '../data/products';
import { getCategory } from '../data/categories';
import { EtsyButton } from './EtsyButton';
import { ProductImage } from './ProductImage';
import { RacingStripes } from './RacingStripes';
import '../styles/spotlight.css';

export function ProductSpotlight() {
  const product = activeProducts.find((p) => p.id === spotlight.productId);
  if (!product) return null;
  const category = getCategory(product.category);

  return (
    <section className="spotlight" aria-labelledby="spotlight-title">
      <div className="spotlight__media">
        <ProductImage src={product.image} alt={product.name} />
        <RacingStripes className="spotlight__stripes" />
      </div>
      <div className="spotlight__body">
        <p className="spotlight__eyebrow">{spotlight.eyebrow}</p>
        <h2 id="spotlight-title" className="section-title section-title--light">{product.name}</h2>
        <p className="spotlight__desc">{product.description}</p>
        <ul className="spotlight__list">
          {spotlight.highlights.map((h) => (
            <li key={h}><Check aria-hidden="true" />{h}</li>
          ))}
        </ul>
        <div className="spotlight__actions">
          <div className="spotlight__btn"><EtsyButton url={product.etsyUrl} productName={product.name} /></div>
          {category && (
            <Link to={`/shop?category=${category.id}`} className="link-arrow link-arrow--light">
              More {category.name} <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
