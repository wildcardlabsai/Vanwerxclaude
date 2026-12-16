import { ArrowRight } from 'lucide-react';
import { RacingStripes } from './RacingStripes';
import '../styles/hero.css';

export function Hero({ scrollTargetId }: { scrollTargetId: string }) {
  const scrollToTarget = () => {
    document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <RacingStripes className="hero__stripes" />
      <div className="container hero__content">
        <h1 id="hero-title" className="hero__title">
          Premium
          <br />
          Accessories
          <br />
          For your
          <br />
          <span className="hero__accent">Transporter</span>
        </h1>
        <p className="hero__lead">
          Practical upgrades. Precision fit.
          <br />
          Built for van life.
        </p>
        <button type="button" className="btn btn--split" onClick={scrollToTarget}>
          Shop the Range
          <span className="btn--split__arrow"><ArrowRight aria-hidden="true" /></span>
        </button>
      </div>
    </section>
  );
}
