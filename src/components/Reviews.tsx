import { ExternalLink, Star } from 'lucide-react';
import { etsyRating, reviews } from '../data/reviews';
import { activeProducts } from '../data/products';
import { settings } from '../data/settings';
import { SectionTitle } from './SectionTitle';
import '../styles/reviews.css';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={n <= Math.round(rating) ? 'is-on' : ''} />
      ))}
    </span>
  );
}

/** Real customer reviews from src/data/reviews.ts. Hidden while that list is empty. */
export function Reviews() {
  if (reviews.length === 0) return null;
  const hasRating = etsyRating.average > 0 && etsyRating.count > 0;

  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head">
          <SectionTitle id="reviews-title">What customers say</SectionTitle>
          {hasRating && (
            <p className="reviews__rating">
              <Stars rating={etsyRating.average} />
              <strong>{etsyRating.average.toFixed(1)}</strong> from {etsyRating.count} Etsy reviews
            </p>
          )}
        </div>
        <div className="reviews">
          {reviews.map((r) => {
            const product = r.productId ? activeProducts.find((p) => p.id === r.productId) : undefined;
            return (
              <figure key={r.name + r.quote} className="review">
                <Stars rating={r.rating} />
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  {r.name}
                  {product && <span>{product.name}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
        {settings.etsyShopUrl && (
          <a href={`${settings.etsyShopUrl}#reviews`} target="_blank" rel="noopener noreferrer" className="link-arrow reviews__more">
            Read all reviews on Etsy <ExternalLink aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
