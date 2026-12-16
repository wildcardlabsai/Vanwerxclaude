import { Ruler, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { RacingStripes } from './RacingStripes';
import '../styles/benefits.css';

const benefits = [
  { Icon: Wrench, line1: 'Practical', line2: 'Upgrades' },
  { Icon: Ruler, line1: 'Precision', line2: 'Fit' },
  { Icon: ShieldCheck, line1: 'Durable', line2: '& Reliable' },
  { Icon: Truck, line1: 'Fast', line2: 'UK Delivery' },
];

export function BenefitsStrip() {
  return (
    <section className="benefits" aria-label="Why VANWERX">
      <ul className="container benefits__list">
        {benefits.map(({ Icon, line1, line2 }) => (
          <li key={line1}>
            <Icon aria-hidden="true" strokeWidth={1.5} />
            <span>
              {line1}
              <br />
              {line2}
            </span>
          </li>
        ))}
      </ul>
      <RacingStripes className="benefits__stripes" />
    </section>
  );
}
