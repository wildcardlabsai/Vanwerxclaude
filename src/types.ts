export type Generation = 'T4' | 'T5' | 'T6';

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Category id from categories.ts */
  category: string;
  description: string;
  /** Path under /public, or '' when no photograph is available yet */
  image: string;
  gallery?: string[];
  /** Only list generations VANWERX has confirmed. Leave empty if unconfirmed. */
  compatibility: Generation[];
  /** Full URL of this product's own Etsy listing. '' = awaiting listing URL. */
  etsyUrl: string;
  featured: boolean;
  active: boolean;
  displayOrder: number;
}

export interface Category {
  id: string;
  name: string;
  shortName?: string;
  description: string;
  image: string;
  /** Shown in the homepage "Shop by Category" grid */
  showOnHome: boolean;
  displayOrder: number;
}

export interface NavItem {
  label: string;
  to: string;
}

export interface GenerationInfo {
  id: Generation;
  name: string;
  years: string;
  note: string;
}

export interface Review {
  /** Paste genuine customer reviews only, e.g. from your Etsy shop. */
  quote: string;
  /** First name and initial, e.g. 'Martin R.' */
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Optional product id from products.ts */
  productId?: string;
}

export interface GalleryPhoto {
  /** Path under /public, e.g. '/images/gallery/t5-speaker-pods.jpg' */
  image: string;
  alt: string;
  caption?: string;
}

export interface Faq {
  question: string;
  answer: string;
}
