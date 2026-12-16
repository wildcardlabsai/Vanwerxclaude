import { Link } from 'react-router';
import { GENERATIONS } from '../data/products';
import '../styles/vehicle.css';

/** "Shop by your Transporter": links into the shop's compatibility filter. */
export function VehicleBanner() {
  return (
    <section className="vehicle" aria-labelledby="vehicle-title">
      <div className="container vehicle__inner">
        <div>
          <h2 id="vehicle-title" className="section-title section-title--light section-title--underline">
            Shop by your
            <br />
            Transporter
          </h2>
          <p>Find accessories made for your generation.</p>
        </div>
        <ul className="vehicle__gens">
          {GENERATIONS.map((g) => (
            <li key={g}>
              <Link to={`/shop?gen=${g}`} className="vehicle__gen">
                <span>{g}</span>
                <small>Transporter</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
