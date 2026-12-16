import { Car, ShieldCheck, Star, Truck } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import '../styles/topbar.css';

const items = [
  { Icon: Truck, label: 'Fast UK Delivery' },
  { Icon: ShieldCheck, label: 'Quality & Durable' },
  { Icon: Car, label: 'Transporter Compatible' },
  { Icon: Star, label: 'Rated by Van Owners' },
];

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <ul className="topbar__items">
          {items.map(({ Icon, label }) => (
            <li key={label}>
              <Icon aria-hidden="true" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
        <SocialLinks className="topbar__social" />
      </div>
    </div>
  );
}
