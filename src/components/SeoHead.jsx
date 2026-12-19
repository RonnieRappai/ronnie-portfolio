import { useEffect } from 'react';

const SITE_URL = 'https://ronnierappai.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.png`;

const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Ronnie Rappai',
  alternateName: ['Ronnie', 'Ronnie.Designs', 'RR.'],
  url: `${SITE_URL}/`,
  image: DEFAULT_OG_IMAGE,
  jobTitle: 'UX/UI Designer & Product Designer',
  description:
    'UX/UI Designer and Product Designer from Kerala, India focusing on UX audits, accessible onboarding, digital product workflows, and design systems.',
  email: 'mailto:ronnierappai.in@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.linkedin.com/in/ronnie-rappai-856768318'],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Government Engineering College (GEC), Palakkad',
  },
  knowsAbout: [
    'UX/UI Design',
    'Product Design',
    'UX Audits',
    'Feature Discoverability',
    'Accessible Onboarding',
    'Usability Testing',
    'Design Systems',
    'Interactive Prototyping',
    'Figma',
    'Framer',
  ],
  award: 'Runner-Up - ThinkNink Design Hackathon',
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Designing User Interfaces and Experiences (Honors)',
      recognizedBy: { '@type': 'Organization', name: 'IBM · Coursera' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Introduction to HTML, CSS, & JavaScript by IBM',
      recognizedBy: { '@type': 'Organization', name: 'IBM · Coursera' },
    },
  ],
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Ronnie.Designs — Ronnie Rappai UX/UI & Product Design Portfolio',
  url: `${SITE_URL}/`,
  description:
    'UX Design Portfolio of Ronnie Rappai, UX/UI Designer and Product Designer in Kerala, India.',
  publisher: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en-IN',
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes route-level document title, canonical URL, Open Graph, Twitter Card,
 * robots directives, and valid JSON-LD structured data on every page view.
 */
export default function SeoHead({
  title,
  description,
  path = '/',
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  breadcrumbs = [],
  article = null,
  pageType = 'WebPage',
}) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
    const resolvedImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    document.title = title;
    upsertLink('canonical', canonicalUrl);

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'author', 'Ronnie Rappai');

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'Ronnie.Designs — Ronnie Rappai');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:locale', 'en_IN');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    const graph = [
      PERSON_SCHEMA,
      WEBSITE_SCHEMA,
      {
        '@type': pageType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-IN',
      },
    ];

    if (breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    if (article) {
      graph.push({
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#casestudy`,
        headline: article.headline,
        name: article.headline,
        description,
        url: canonicalUrl,
        image: resolvedImage,
        author: { '@id': `${SITE_URL}/#person` },
        creator: { '@id': `${SITE_URL}/#person` },
        keywords: article.keywords,
        inLanguage: 'en-IN',
      });
    }

    let script = document.getElementById('seo-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, type, image, robots, breadcrumbs, article, pageType]);

  return null;
}
