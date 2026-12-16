import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { RacingStripes } from './RacingStripes';
import '../styles/promo.css';

export function PromoBanner() {
  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="container promo__inner">
        <div>
          <h2 id="promo-title" className="section-title section-title--light section-title--underline">
            Custom accessories
            <br />
            for your Transporter
          </h2>
          <Link to="/shop" className="btn btn--outline">
            Explore the collection <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <RacingStripes className="promo__stripes" />
    </section>
  );
}
