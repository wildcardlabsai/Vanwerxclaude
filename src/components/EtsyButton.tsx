import { ExternalLink } from 'lucide-react';

/** "View on Etsy" button. Disabled when the listing URL hasn't been supplied. */
export function EtsyButton({ url, productName }: { url: string; productName: string }) {
  if (!url) {
    return (
      <span className="btn btn--block btn--disabled" aria-disabled="true">
        Listing coming soon
      </span>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn--red btn--block"
      aria-label={`View ${productName} on Etsy (opens in a new tab)`}
    >
      View on Etsy <ExternalLink aria-hidden="true" />
    </a>
  );
}
