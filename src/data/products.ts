import type { Generation, Product } from '../types';

/**
 * THE single source of product data. The homepage, shop and collections
 * pages all read from here.
 *
 * To add a product: add one object to this array. Nothing else needs editing.
 * - etsyUrl: paste the product's own Etsy listing URL. While it is '', the
 *   card shows "Listing coming soon" and its button is disabled.
 * - image: put the photo in /public/images/products/ and reference it here.
 *   '' shows a branded "photo coming soon" panel.
 * - compatibility: only list generations you have confirmed.
 */
export const products: Product[] = [
  {
    id: 'p001',
    slug: 't5-t6-rear-speaker-pods',
    name: 'T5 / T6 Rear Speaker Pods (6.5")',
    category: 'speaker-pods-audio',
    description: 'Rear speaker pods for 6.5" speakers, made for the T5 and T6 Transporter.',
    image: '/images/products/speaker-pods.jpg',
    compatibility: ['T5', 'T6'],
    etsyUrl: '',
    featured: true,
    active: true,
    displayOrder: 1,
  },
  {
    id: 'p002',
    slug: 't5-dashboard-phone-holder',
    name: 'T5 Dashboard Phone Holder',
    category: 'phone-holders',
    description: 'A dashboard phone holder made for the T5 Transporter.',
    image: '/images/products/phone-holder.jpg',
    compatibility: ['T5'],
    etsyUrl: '',
    featured: true,
    active: true,
    displayOrder: 2,
  },
  {
    id: 'p003',
    slug: 't4-dashboard-air-vent-grille',
    name: 'T4 Dashboard Air Vent Grille',
    category: 'dashboard-accessories',
    description: 'A dashboard air vent grille for the T4 Transporter.',
    image: '/images/products/air-vent-grille.jpg',
    compatibility: ['T4'],
    etsyUrl: '',
    featured: true,
    active: true,
    displayOrder: 3,
  },
  {
    id: 'p004',
    slug: 'transporter-headrest-adapter',
    name: 'Transporter Headrest Adapter',
    category: 'headrest-accessories',
    description: 'A headrest adapter for the Volkswagen Transporter.',
    image: '/images/products/headrest-adapter.jpg',
    compatibility: [],
    etsyUrl: '',
    featured: true,
    active: true,
    displayOrder: 4,
  },
  {
    id: 'p005',
    slug: 'magsafe-dashboard-phone-mount',
    name: 'MagSafe Dashboard Phone Mount',
    category: 'magsafe-mounts',
    description: 'A dashboard mount for MagSafe-compatible phones.',
    image: '/images/products/magsafe-mount.jpg',
    compatibility: [],
    etsyUrl: '',
    featured: true,
    active: true,
    displayOrder: 5,
  },
  {
    id: 'p006',
    slug: 't4-speaker-cover-replacement',
    name: 'T4 Speaker Cover Replacement',
    category: 'speaker-pods-audio',
    description: 'A replacement speaker cover for the T4 Transporter.',
    image: '',
    compatibility: ['T4'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 6,
  },
  {
    id: 'p007',
    slug: 't5-stereo-sun-visor',
    name: 'T5 Stereo Sun Visor',
    category: 'interior-storage',
    description: 'A stereo sun visor for the T5 Transporter.',
    image: '',
    compatibility: ['T5'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 7,
  },
  {
    id: 'p008',
    slug: 't4-dual-cup-holder',
    name: 'T4 Dual Cup Holder',
    category: 'interior-storage',
    description: 'A dual cup holder for the T4 Transporter.',
    image: '',
    compatibility: ['T4'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 8,
  },
  {
    id: 'p009',
    slug: 't5-letter-emblems',
    name: 'T5 Letter Emblems',
    category: 'badges-emblems',
    description: 'T5 letter emblems.',
    image: '',
    compatibility: ['T5'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 9,
  },
  {
    id: 'p010',
    slug: 't6-headrest-hook-adapter',
    name: 'T6 Headrest Hook Adapter',
    category: 'headrest-accessories',
    description: 'A headrest hook adapter for the T6 Transporter.',
    image: '',
    compatibility: ['T6'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 10,
  },
  {
    id: 'p011',
    slug: 't6-dashboard-cupholder-insert',
    name: 'T6 Dashboard Cupholder Insert',
    category: 'dashboard-accessories',
    description: 'A dashboard cupholder insert for the T6 Transporter.',
    image: '',
    compatibility: ['T6'],
    etsyUrl: '',
    featured: false,
    active: true,
    displayOrder: 11,
  },
];

export const GENERATIONS: Generation[] = ['T4', 'T5', 'T6'];

const byOrder = (a: Product, b: Product) => a.displayOrder - b.displayOrder;

export const activeProducts = products.filter((p) => p.active).sort(byOrder);
export const featuredProducts = activeProducts.filter((p) => p.featured);

export function productsInCategory(categoryId: string): Product[] {
  return activeProducts.filter((p) => p.category === categoryId);
}
