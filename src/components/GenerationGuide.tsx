import { Link } from 'react-router';
import { ArrowRight, FileText } from 'lucide-react';
import { generations } from '../data/generations';
import { activeProducts } from '../data/products';
import '../styles/generation-guide.css';

/** "Which Transporter do I have?": years per generation, linked to the shop filter. */
export function GenerationGuide() {
  return (
    <section className="gen-guide" id="which-transporter" aria-labelledby="gen-title">
      <div className="container">
        <div className="gen-guide__head">
          <div>
            <h2 id="gen-title" className="section-title section-title--light section-title--underline">
              Which Transporter
              <br />
              do I have?
            </h2>
          </div>
          <p className="gen-guide__tip">
            <FileText aria-hidden="true" />
            <span>
              The quickest check is the <strong>first registration date</strong> on your V5C logbook. Then shop
              parts made for your van.
            </span>
          </p>
        </div>

        <ul className="gen-guide__list">
          {generations.map((g) => {
            const count = activeProducts.filter((p) => p.compatibility.includes(g.id)).length;
            return (
              <li key={g.id}>
                <Link to={`/shop?gen=${g.id}`} className="gen-card">
                  <span className="gen-card__name">{g.name}</span>
                  <span className="gen-card__years">{g.years}</span>
                  <span className="gen-card__note">{g.note}</span>
                  <span className="gen-card__cta">
                    {count > 0 ? `Shop ${count} ${g.name} ${count === 1 ? 'part' : 'parts'}` : `Shop ${g.name} parts`}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="gen-guide__small">Always check the Etsy listing for exact fitment before ordering.</p>
      </div>
    </section>
  );
}
