import type { SiteConfig, FAQ } from '../types/config';

export function personJsonLd(config: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": config.identity.type,
    "name": config.identity.name,
    ...(config.identity.alternateName?.length && { "alternateName": config.identity.alternateName }),
    "url": config.site.url,
    ...(config.identity.social?.length && {
      "sameAs": config.identity.social.map(s => s.url)
    }),
    ...(config.identity.role && { "jobTitle": config.identity.role }),
    ...(config.identity.affiliation && {
      "worksFor": {
        "@type": "Organization",
        "name": config.identity.affiliation.name,
        ...(config.identity.affiliation.url && { "url": config.identity.affiliation.url }),
      }
    }),
    "description": config.site.description,
  };
}

export function blogPostJsonLd(config: SiteConfig, post: {
  title: string;
  description: string;
  pubDate?: string;
  updatedDate?: string;
  heroImage?: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "author": {
      "@type": config.identity.type,
      "name": config.identity.name,
      "url": config.site.url,
    },
    ...(post.pubDate && { "datePublished": new Date(post.pubDate).toISOString().slice(0, 10) }),
    ...(post.updatedDate && { "dateModified": new Date(post.updatedDate).toISOString().slice(0, 10) }),
    ...(post.heroImage && { "image": `${config.site.url}${post.heroImage}` }),
    ...(post.keywords?.length && { "keywords": post.keywords }),
    "publisher": {
      "@type": config.identity.type,
      "name": config.identity.name,
      "url": config.site.url,
    },
  };
}

export function websiteJsonLd(config: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": config.site.title,
    "url": config.site.url,
    "description": config.site.description,
  };
}

export function breadcrumbJsonLd(config: SiteConfig, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": `${config.site.url}${item.url}`,
    })),
  };
}

export function faqJsonLd(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a,
      },
    })),
  };
}

export function scholarlyArticleJsonLd(config: SiteConfig, article: {
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  doi?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": article.title,
    "author": article.authors.map(name => ({ "@type": "Person", "name": name })),
    ...(article.venue && { "publisher": { "@type": "Organization", "name": article.venue } }),
    ...(article.year && { "datePublished": String(article.year) }),
    ...(article.doi && { "identifier": { "@type": "PropertyValue", "propertyID": "DOI", "value": article.doi } }),
  };
}
