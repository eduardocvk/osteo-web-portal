import {
  BUSINESS_INFO,
  FAQItem,
  HOME_FAQS,
  SERVICES_DATA,
  ServicePageData,
  getServiceBySlug,
} from '@/data/servicesData';

export interface RouteSEO {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website';
  ogImage: string;
  preloadHeroImage?: boolean;
  jsonLd: Record<string, unknown>[];
}

const HOME_TITLE =
  'Osteópata en Madrid (Puerta del Ángel y a Domicilio) | Eduardo Callejo';
const HOME_DESCRIPTION =
  'Eduardo Callejo, osteópata en Madrid. Consulta en Plaza de Santa Cristina 4 (Metro Puerta del Ángel L6) por 40€ y osteopatía a domicilio en Madrid por 45€. Sesiones de 60–75 min.';

const AREA_SERVED = [
  { '@type': 'City', name: 'Madrid' },
  { '@type': 'Place', name: 'Puerta del Ángel, Madrid' },
  { '@type': 'Place', name: 'Madrid Río, Madrid' },
  { '@type': 'Place', name: 'Latina, Madrid' },
  { '@type': 'Place', name: 'Moncloa-Aravaca, Madrid' },
  { '@type': 'Place', name: 'Centro, Madrid' },
  { '@type': 'Place', name: 'Arganzuela, Madrid' },
  { '@type': 'Place', name: 'Chamberí, Madrid' },
  { '@type': 'Place', name: 'Salamanca, Madrid' },
  { '@type': 'Place', name: 'Carabanchel, Madrid' },
];

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'LocalBusiness'],
    '@id': `${BUSINESS_INFO.siteUrl}/#localbusiness`,
    name: BUSINESS_INFO.commercialName,
    alternateName: BUSINESS_INFO.brandName,
    description:
      'Consulta de osteopatía en Madrid (barrio de Puerta del Ángel, junto a Metro Puerta del Ángel L6 y Madrid Río) y servicio de osteopatía a domicilio en Madrid capital con camilla portátil. Sesiones individuales de 60 a 75 minutos.',
    url: `${BUSINESS_INFO.siteUrl}/`,
    logo: `${BUSINESS_INFO.siteUrl}/images/Logo-Eduardo-web.png`,
    image: [
      `${BUSINESS_INFO.siteUrl}/images/eduardo-callejo-osteopata-madrid.webp`,
      `${BUSINESS_INFO.siteUrl}/images/Logo-Eduardo-web.png`,
    ],
    telephone: BUSINESS_INFO.phoneSchema,
    email: BUSINESS_INFO.email,
    priceRange: '40€ - 45€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Bizum',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.streetAddress,
      postalCode: BUSINESS_INFO.postalCode,
      addressLocality: BUSINESS_INFO.addressLocality,
      addressRegion: BUSINESS_INFO.addressRegion,
      addressCountry: BUSINESS_INFO.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.latitude,
      longitude: BUSINESS_INFO.longitude,
    },
    hasMap: BUSINESS_INFO.googleMapsUrl,
    openingHours: 'Mo-Fr 16:00-20:30',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: BUSINESS_INFO.opens,
        closes: BUSINESS_INFO.closes,
      },
    ],
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.practitioner,
      jobTitle: 'Osteópata',
      url: `${BUSINESS_INFO.siteUrl}/`,
    },
    sameAs: [BUSINESS_INFO.instagramUrl],
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios y tarifas de osteopatía en Madrid',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Sesión de osteopatía en consulta (Puerta del Ángel, 60–75 min)',
          price: '40.00',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: `${BUSINESS_INFO.siteUrl}/#booking`,
          itemOffered: {
            '@type': 'Service',
            name: 'Sesión de osteopatía presencial en consulta (Puerta del Ángel, Madrid)',
            description:
              'Sesión individual de osteopatía estructural, visceral y craneal de 60 a 75 minutos en Plaza de Santa Cristina 4, 28011 Madrid.',
          },
        },
        {
          '@type': 'Offer',
          name: 'Sesión de osteopatía a domicilio en Madrid capital (60–75 min)',
          price: '45.00',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: `${BUSINESS_INFO.siteUrl}/osteopatia-a-domicilio-madrid/`,
          itemOffered: {
            '@type': 'Service',
            name: 'Osteopatía a domicilio en Madrid con camilla portátil',
            description:
              'Sesión completa de 60 a 75 minutos en domicilio dentro de Madrid capital con camilla portátil profesional incluida.',
          },
        },
      ],
    },
  };
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.join(' '),
      },
    })),
  };
}

export function buildServiceSchema(service: ServicePageData) {
  const isHomeVisit = service.slug === 'osteopatia-a-domicilio-madrid';
  const offers = isHomeVisit
    ? [
        {
          '@type': 'Offer',
          name: `${service.cardTitle} (60–75 min)`,
          price: '45.00',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: `${BUSINESS_INFO.siteUrl}${service.path}`,
        },
      ]
    : [
        {
          '@type': 'Offer',
          name: `${service.cardTitle} en consulta Puerta del Ángel (60–75 min)`,
          price: '40.00',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: `${BUSINESS_INFO.siteUrl}${service.path}`,
        },
        {
          '@type': 'Offer',
          name: `${service.cardTitle} a domicilio en Madrid (60–75 min)`,
          price: '45.00',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: `${BUSINESS_INFO.siteUrl}/osteopatia-a-domicilio-madrid/`,
        },
      ];

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BUSINESS_INFO.siteUrl}${service.path}#service`,
    name: `${service.cardTitle} en Madrid`,
    serviceType: service.cardTitle,
    description: service.metaDescription,
    url: `${BUSINESS_INFO.siteUrl}${service.path}`,
    image: `${BUSINESS_INFO.siteUrl}${service.image}`,
    provider: {
      '@id': `${BUSINESS_INFO.siteUrl}/#localbusiness`,
    },
    areaServed: AREA_SERVED,
    offers,
  };
}

export function buildBreadcrumbSchema(service: ServicePageData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: `${BUSINESS_INFO.siteUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: service.breadcrumbLabel,
        item: `${BUSINESS_INFO.siteUrl}${service.path}`,
      },
    ],
  };
}

export function getRouteSEO(pathname: string): RouteSEO {
  const cleanSlug = pathname.replace(/^\/+|\/+$/g, '');

  if (!cleanSlug) {
    return {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      canonical: `${BUSINESS_INFO.siteUrl}/`,
      ogType: 'website',
      ogImage: `${BUSINESS_INFO.siteUrl}/images/osteopatia-madrid-hero.webp`,
      preloadHeroImage: true,
      jsonLd: [buildLocalBusinessSchema(), buildFAQSchema(HOME_FAQS)],
    };
  }

  const service = getServiceBySlug(cleanSlug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      canonical: `${BUSINESS_INFO.siteUrl}${service.path}`,
      ogType: 'website',
      ogImage: `${BUSINESS_INFO.siteUrl}${service.image}`,
      preloadHeroImage: false,
      jsonLd: [
        buildLocalBusinessSchema(),
        buildServiceSchema(service),
        buildBreadcrumbSchema(service),
        buildFAQSchema(service.faqs),
      ],
    };
  }

  return {
    title: `Página no encontrada | ${BUSINESS_INFO.brandName}`,
    description: HOME_DESCRIPTION,
    canonical: `${BUSINESS_INFO.siteUrl}/`,
    ogType: 'website',
    ogImage: `${BUSINESS_INFO.siteUrl}/images/Logo-Eduardo-web.png`,
    preloadHeroImage: false,
    jsonLd: [buildLocalBusinessSchema()],
  };
}

export function applyClientSEO(pathname: string): void {
  if (typeof document === 'undefined') return;

  const seo = getRouteSEO(pathname);
  document.title = seo.title;

  const setMeta = (selector: string, attrName: 'name' | 'property', attrVal: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonical);
  setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
  setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonical);

  // Sync JSON-LD scripts marked as managed
  document.head.querySelectorAll('script[data-osteo-schema="true"]').forEach((node) => node.remove());
  seo.jsonLd.forEach((schemaObj) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-osteo-schema', 'true');
    script.textContent = JSON.stringify(schemaObj);
    document.head.appendChild(script);
  });
}

export const ALL_PRERENDER_ROUTES = [
  '/',
  ...SERVICES_DATA.map((service) => service.path),
];

