import type { ReactNode } from 'react';
import { RacingStripes } from './RacingStripes';
import '../styles/page-header.css';

/** Banner at the top of inner pages, using the hero photograph. */
export function PageHeader({ title, intro }: { title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="page-header">
      <RacingStripes className="page-header__stripes" />
      <div className="container page-header__inner">
        <h1 className="section-title section-title--light section-title--underline">{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  );
}
