import { Link } from 'react-router';
import { ArrowRight, Ruler, ShieldCheck, Wrench } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { useSeo } from '../hooks/useSeo';
import '../styles/about.css';
import interiorImg from '../assets/images/transporter-interior.jpg';

const values = [
  {
    Icon: Wrench,
    title: 'Practical',
    text: 'Every accessory starts with a real problem in a real van, from somewhere to put your phone to somewhere to put your coffee.',
  },
  {
    Icon: Ruler,
    title: 'Thoughtful design',
    text: 'Parts are shaped around the Transporter they’re made for, so they fit properly and look like they belong.',
  },
  {
    Icon: ShieldCheck,
    title: 'Built to be used',
    text: 'Vans work hard. Our accessories are made to cope with everyday driving, not just to look good on day one.',
  },
];

export default function About() {
  useSeo({
    title: 'About VANWERX',
    description:
      'VANWERX is a specialist Volkswagen Transporter accessories brand focused on practical design, quality and usability.',
  });

  return (
    <>
      <PageHeader title="About VANWERX" />

      <section className="section">
        <div className="container about">
          <div className="about__intro">
            <SectionTitle>Built for Transporter owners.</SectionTitle>
            <p>
              VANWERX is a specialist accessories brand for the Volkswagen Transporter. We make practical upgrades
              that solve everyday problems, whether your van is a daily driver, a workhorse or a weekend camper.
            </p>
            <p>
              We focus on a small number of things and try to do them well: accessories that fit properly, are easy
              to install and make the van more pleasant to use.
            </p>
            <p>
              Our products are sold through our Etsy store, where you can order securely and see each product’s full
              listing details.
            </p>
            <Link to="/shop" className="btn btn--red">
              Browse the collection <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="about__image">
            <img
              src={interiorImg}
              alt="Volkswagen Transporter interior with leather seats and fitted units"
              loading="lazy"
              width="1470"
              height="534"
            />
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <ul className="values">
            {values.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
