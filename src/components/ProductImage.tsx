import { RacingStripes } from './RacingStripes';
import '../styles/product-image.css';
import { asset } from '../lib/asset';

/** Product / category photo, or a branded panel when no photo exists yet. */
export function ProductImage({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  if (!src) {
    return (
      <div className="img-pending" role="img" aria-label={`${alt}: photo coming soon`}>
        <RacingStripes className="img-pending__stripes" />
        <span className="img-pending__brand">VANWERX</span>
        <span className="img-pending__text">Photo coming soon</span>
      </div>
    );
  }
  return <img src={asset(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="560" height="320" />;
}
