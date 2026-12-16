/**
 * Site-wide settings. All external URLs live here.
 * Leave a value as '' until the real URL is known: the site hides or
 * disables links that have no URL, so nothing points to a dead page.
 */
export type SocialKey = 'facebook' | 'instagram' | 'youtube' | 'tiktok';

interface SiteSettings {
  siteName: string;
  tagline: string;
  siteUrl: string;
  etsyShopUrl: string;
  social: Record<SocialKey, string>;
  contact: { email: string; phone: string; location: string; formEndpoint: string };
  logo: string;
  ogImage: string;
}

export const settings: SiteSettings = {
  siteName: 'VANWERX',
  tagline: 'Transporter Accessories',
  siteUrl: '', // e.g. 'https://www.vanwerx.co.uk' (used for canonical / Open Graph URLs)

  /** The full VANWERX Etsy shop, e.g. 'https://www.etsy.com/shop/VANWERX' */
  etsyShopUrl: '',

  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    tiktok: '',
  },

  contact: {
    email: '',
    phone: '',
    location: 'United Kingdom',
    /** Set to a form endpoint (e.g. Formspree) to enable the contact form. */
    formEndpoint: '',
  },

  logo: '/images/brand/vanwerx-logo.png',
  ogImage: '/images/brand/og-image.jpg',
};
