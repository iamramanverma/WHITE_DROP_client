import { useEffect } from 'react';

const setMeta = (selector, attribute, value, create) => {
  let element = document.head.querySelector(selector);
  if (!element && create) {
    element = document.createElement('meta');
    const [key, name] = attribute;
    element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  if (element && value) element.setAttribute('content', value);
};

export function usePageMeta(title, description, noIndex = false) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', ['name', 'description'], description, true);
    setMeta('meta[property="og:title"]', ['property', 'og:title'], title, true);
    setMeta('meta[property="og:description"]', ['property', 'og:description'], description, true);
    setMeta('meta[name="robots"]', ['name', 'robots'], noIndex ? 'noindex, nofollow' : 'index, follow', true);

    const siteUrl = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (siteUrl && /^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(siteUrl)) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${siteUrl.replace(/\/+$/, '')}${window.location.pathname === '/' ? '/' : window.location.pathname}`;
    } else if (canonical) canonical.remove();
  }, [title, description, noIndex]);
}
