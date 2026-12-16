import { useEffect } from 'react';
import { settings } from '../data/settings';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Sets the page title, meta description and Open Graph tags for a route. */
export function useSeo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    const full = title.includes(settings.siteName) ? title : `${title} | ${settings.siteName}`;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    if (settings.siteUrl) {
      const url = settings.siteUrl.replace(/\/$/, '') + window.location.pathname;
      setMeta('property', 'og:url', url);
      setMeta('property', 'og:image', settings.siteUrl.replace(/\/$/, '') + settings.ogImage);
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = url;
    }
  }, [title, description]);
}
