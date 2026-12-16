import { Link } from 'react-router';
import { ExternalLink } from 'lucide-react';
import { legalNav, mainNav } from '../data/navigation';
import { sortedCategories } from '../data/categories';
import { activeProducts } from '../data/products';
import { settings } from '../data/settings';
import { RacingStripes } from './RacingStripes';
import { SocialLinks } from './SocialLinks';
import '../styles/footer.css';
import { asset } from '../lib/asset';

export function Footer() {
  const shopCategories = sortedCategories.filter((c) => activeProducts.some((p) => p.category === c.id));
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <RacingStripes className="footer__stripes" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label="VANWERX home">
            <img src={asset(settings.logo)} alt="VANWERX Transporter Accessories" width="200" height="69" loading="lazy" />
          </Link>
          <p>Practical, precision-fit accessories for Volkswagen Transporter owners.</p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul>
            {mainNav.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Shop categories">
          <h2 className="footer__heading">Shop</h2>
          <ul>
            {shopCategories.map((c) => (
              <li key={c.id}><Link to={`/shop?category=${c.id}`}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__heading">Buy on Etsy</h2>
          <p>All VANWERX orders are placed and paid for securely through our Etsy store.</p>
          {settings.etsyShopUrl ? (
            <a href={settings.etsyShopUrl} target="_blank" rel="noopener noreferrer" className="btn btn--red">
              Visit our Etsy Store <ExternalLink aria-hidden="true" />
            </a>
          ) : (
            <span className="btn btn--disabled" aria-disabled="true">Etsy store link coming soon</span>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} VANWERX. All rights reserved.</p>
        <ul>
          {legalNav.map((n) => (
            <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
