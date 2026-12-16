import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'speaker-pods-audio',
    name: 'Speaker Pods & Audio',
    shortName: 'Speaker Pods',
    description: 'Speaker pods, covers and audio upgrades.',
    image: '/images/products/speaker-pods.jpg',
    showOnHome: true,
    displayOrder: 1,
  },
  {
    id: 'phone-holders',
    name: 'Phone Holders',
    description: 'Dashboard phone holders for everyday driving.',
    image: '/images/products/phone-holder.jpg',
    showOnHome: true,
    displayOrder: 2,
  },
  {
    id: 'dashboard-accessories',
    name: 'Dashboard Accessories',
    description: 'Vent grilles, cupholder inserts and dashboard upgrades.',
    image: '/images/products/air-vent-grille.jpg',
    showOnHome: true,
    displayOrder: 3,
  },
  {
    id: 'headrest-accessories',
    name: 'Headrest Accessories',
    description: 'Headrest adapters and hooks.',
    image: '/images/products/headrest-adapter.jpg',
    showOnHome: true,
    displayOrder: 4,
  },
  {
    id: 'magsafe-mounts',
    name: 'MagSafe Mounts',
    description: 'Magnetic phone mounts.',
    image: '/images/products/magsafe-mount.jpg',
    showOnHome: true,
    displayOrder: 5,
  },
  {
    id: 'interior-storage',
    name: 'Interior & Storage',
    description: 'Cup holders, organisers and interior upgrades.',
    image: '/images/categories/interior-storage.jpg',
    showOnHome: true,
    displayOrder: 6,
  },
  {
    id: 'badges-emblems',
    name: 'Badges & Emblems',
    description: 'Lettering and emblems.',
    image: '',
    showOnHome: false,
    displayOrder: 7,
  },
];

export const sortedCategories = [...categories].sort((a, b) => a.displayOrder - b.displayOrder);

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
