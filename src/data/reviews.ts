import type { Review } from '../types';

/**
 * Genuine customer reviews only (copy them from your Etsy shop reviews).
 * The homepage reviews section stays hidden while this list is empty.
 *
 * Example:
 * { quote: 'Perfect fit in my T5.', name: 'Martin R.', rating: 5, productId: 'p001' },
 */
export const reviews: Review[] = [];

/** Your Etsy shop's overall rating, shown beside the reviews if both are set. */
export const etsyRating = {
  average: 0, // e.g. 4.9
  count: 0, // e.g. 128
};
