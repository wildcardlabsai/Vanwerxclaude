import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { brandIntro } from '../data/home';
import { activeProducts } from '../data/products';
import { generations } from '../data/generations';
import { categories } from '../data/categories';
import '../styles/brand-intro.css';

export function BrandIntro() {
  // Figures are counted from the catalogue, so they stay true as it grows.
  const categoryCount = categories.filter((c) => activeProducts.some((p) => p.category === c.id)).length;
  const facts = [
    { value: activeProducts.length, label: activeProducts.length === 1 ? 'Product' : 'Products' },
    { value: categoryCount, label: 'Categories' },
    { value: generations.map((g) => g.name).join(' · '), label: 'Transporters' },
  ];

  return (
    <section className="section section--white intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <h2 id="intro-title" className="intro__heading">{brandIntro.heading}</h2>
        <div className="intro__body">
          {brandIntro.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <Link to="/about" className="link-arrow">
            About VANWERX <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="container">
        <ul className="intro__facts">
          {facts.map((f) => (
            <li key={f.label}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
