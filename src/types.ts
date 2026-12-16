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
