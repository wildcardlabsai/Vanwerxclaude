import { gallery } from '../data/gallery';
import { settings } from '../data/settings';
import { asset } from '../lib/asset';
import { SectionTitle } from './SectionTitle';
import { InstagramIcon } from './SocialIcons';
import '../styles/gallery.css';

/** "In the van" photo strip from src/data/gallery.ts. Hidden while that list is empty. */
export function Gallery() {
  if (gallery.length === 0) return null;
  const instagram = settings.social.instagram;

  return (
    <section className="section section--white" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <SectionTitle id="gallery-title">In the van</SectionTitle>
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="link-arrow">
              <InstagramIcon /> Follow on Instagram
            </a>
          )}
        </div>
      </div>
      <ul className="gallery" aria-label="Photos of VANWERX parts fitted in Transporters">
        {gallery.map((g) => (
          <li key={g.image}>
            <figure>
              <img src={asset(g.image)} alt={g.alt} loading="lazy" width="480" height="360" />
              {g.caption && <figcaption>{g.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
