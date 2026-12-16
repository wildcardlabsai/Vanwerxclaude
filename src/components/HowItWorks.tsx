import { Link } from 'react-router';
import { ArrowRight, ExternalLink, Search, Wrench, ShoppingBag } from 'lucide-react';
import { buyingSteps } from '../data/home';
import { settings } from '../data/settings';
import '../styles/how-it-works.css';

const icons = [Search, ShoppingBag, Wrench];

export function HowItWorks() {
  return (
    <section className="section section--white" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section-title section-title--center">How buying works</h2>
        <ol className="steps">
          {buyingSteps.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={s.title} className="step">
                <span className="step__num" aria-hidden="true">{i + 1}</span>
                <Icon className="step__icon" aria-hidden="true" strokeWidth={1.5} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="steps__ctas">
          <Link to="/shop" className="btn btn--red">
            Browse the range <ArrowRight aria-hidden="true" />
          </Link>
          {settings.etsyShopUrl && (
            <a href={settings.etsyShopUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark">
              Visit our Etsy store <ExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
