import { useEffect } from 'react';
import { getCanonicalUrl, PAGE_SEO } from '../data/seoMeta';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (!el) {
    if (selector.startsWith('link')) {
      el = document.createElement('link');
    } else {
      el = document.createElement('meta');
    }
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => {
    el!.setAttribute(k, v);
  });
}

export function usePageSeo(path: string, faqs?: Array<{ question: string; answer: string }>) {
  useEffect(() => {
    const meta = PAGE_SEO[path] || PAGE_SEO['/'];
    const canonical = getCanonicalUrl(meta.canonicalPath);

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('link[rel="canonical"]', { rel: 'canonical', href: canonical });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: meta.description,
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: meta.description,
    });

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': meta.schemaType || 'WebPage',
        name: meta.title,
        url: canonical,
        description: meta.description,
        isPartOf: {
          '@type': 'WebSite',
          name: 'SheetMetalGaugeCalc.com',
          url: 'https://sheetmetalgaugecalc.com/',
        },
        ...(meta.schemaType === 'WebApplication'
          ? {
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            }
          : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: getCanonicalUrl(crumb.path),
        })),
      },
    ];

    if (faqs && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    let scriptEl = document.head.querySelector('script[data-seo-jsonld="true"]') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-seo-jsonld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemas);
  }, [path, faqs]);
}
