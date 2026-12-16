import { Link } from 'react-router';
import { ArrowRight, Plus } from 'lucide-react';
import { faqs } from '../data/home';
import { SectionTitle } from './SectionTitle';
import '../styles/faq.css';

export function Faq() {
  // Structured data so search engines can show these answers directly.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="faq__intro">
          <SectionTitle id="faq-title">Questions</SectionTitle>
          <p>Can’t find what you need? We’re happy to help with fitment questions before you order.</p>
          <Link to="/contact" className="link-arrow">
            Contact us <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="faq__list">
          {faqs.map((f) => (
            <details key={f.question} className="faq__item">
              <summary>
                {f.question}
                <Plus aria-hidden="true" />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
