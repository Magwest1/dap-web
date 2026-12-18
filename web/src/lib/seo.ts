// Structured data (schema.org JSON-LD) for Google, Bing and AI answer engines.
// One connected @graph: the business, the website, the current page, and optionally FAQ/breadcrumbs.
import type { Faq, OpeningHours, Service, SiteContent } from './types';
import { imageUrl } from './sanity';
import { norwegianHolidays, osloToday } from './hours';

const DAY_IDS = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** "47 46 34 50" → "+4747463450" */
export function e164(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return digits.startsWith('+') ? digits : `+47${digits}`;
}

export const businessId = (site: URL) => new URL('/#verksted', site).toString();
export const websiteId = (site: URL) => new URL('/#nettsted', site).toString();

export function serviceUrl(site: URL, service: Service): string | undefined {
  return service.slug && service.body ? new URL(`/tjenester/${service.slug}/`, site).toString() : undefined;
}

/** Public holidays and owner exceptions for the coming year, as schema.org special opening hours. */
function specialHours(hours: OpeningHours) {
  const today = osloToday();
  const year = Number(today.slice(0, 4));
  const inAYear = `${year + 1}${today.slice(4)}`;
  const specs: object[] = [];

  for (const x of hours.exceptions) {
    if ((x.to ?? x.from) < today) continue;
    specs.push({
      '@type': 'OpeningHoursSpecification',
      name: x.label,
      validFrom: x.from,
      validThrough: x.to ?? x.from,
      // schema.org convention for "closed all day": opens and closes at 00:00.
      opens: x.closed ? '00:00' : x.open,
      closes: x.closed ? '00:00' : x.close,
    });
  }
  if (hours.closedOnPublicHolidays) {
    const holidays = { ...norwegianHolidays(year), ...norwegianHolidays(year + 1) };
    for (const [date, name] of Object.entries(holidays)) {
      if (date < today || date > inAYear) continue;
      if (hours.exceptions.some((x) => date >= x.from && date <= (x.to ?? x.from))) continue;
      specs.push({ '@type': 'OpeningHoursSpecification', name, validFrom: date, validThrough: date, opens: '00:00', closes: '00:00' });
    }
  }
  return specs.sort((a: any, b: any) => a.validFrom.localeCompare(b.validFrom));
}

export function businessNode(c: SiteContent, site: URL) {
  const s = c.settings;
  const home = new URL('/', site).toString();
  const images = [
    imageUrl(s.shareImage, 1200, 630),
    ...(s.heroImages ?? []).map((i) => imageUrl(i, 1600, 1200)),
  ].filter(Boolean) as string[];
  const orgDigits = s.orgNumber.replace(/\D/g, '');
  const mapUrl = s.sameAs?.find((u) => /google\.[^/]+\/maps|maps\.google\./.test(u));

  return {
    '@type': ['AutoRepair', 'LocalBusiness'],
    '@id': businessId(site),
    name: s.name,
    ...(s.previousNames?.length && { alternateName: s.previousNames }),
    ...(s.legalName && { legalName: s.legalName }),
    description: s.seoDescription ?? s.intro,
    slogan: s.tagline,
    url: home,
    telephone: e164(s.phone),
    email: s.email,
    logo: { '@type': 'ImageObject', url: new URL('/logo.png', site).toString(), width: 512, height: 512 },
    image: images.length ? images : [new URL('/og.png', site).toString()],
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address.street,
      postalCode: s.address.postalCode,
      addressLocality: s.address.city,
      addressRegion: 'Buskerud',
      addressCountry: 'NO',
    },
    ...(s.geo && { geo: { '@type': 'GeoCoordinates', latitude: s.geo.lat, longitude: s.geo.lng } }),
    ...(mapUrl && { hasMap: mapUrl }),
    openingHoursSpecification: c.hours.weekly
      .filter((d) => !d.closed && d.open && d.close)
      .map((d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${DAY_IDS[d.day]}`, opens: d.open, closes: d.close })),
    specialOpeningHoursSpecification: specialHours(c.hours),
    ...(s.foundingYear && { foundingDate: String(s.foundingYear) }),
    ...(s.employeeCount && { numberOfEmployees: { '@type': 'QuantitativeValue', value: s.employeeCount } }),
    ...(orgDigits.length === 9 && {
      identifier: { '@type': 'PropertyValue', propertyID: 'Organisasjonsnummer', value: orgDigits },
      vatID: `NO${orgDigits}MVA`,
    }),
    ...(s.areaServed?.length && { areaServed: s.areaServed.map((name) => ({ '@type': 'Place', name })) }),
    ...(s.sameAs?.length && { sameAs: s.sameAs }),
    ...(s.paymentMethods.length && { paymentAccepted: s.paymentMethods.join(', ') }),
    currenciesAccepted: 'NOK',
    knowsAbout: c.services.map((x) => x.title),
    ...(s.googleRating && {
      aggregateRating: { '@type': 'AggregateRating', ratingValue: s.googleRating.rating, reviewCount: s.googleRating.count, bestRating: 5, worstRating: 1 },
    }),
    ...(c.employees.length && {
      employee: c.employees.map((e) => ({ '@type': 'Person', name: e.name, jobTitle: e.role, worksFor: { '@id': businessId(site) } })),
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Verkstedtjenester',
      itemListElement: c.services.map((x) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: x.title,
          description: x.summary,
          ...(serviceUrl(site, x) && { url: serviceUrl(site, x) }),
          provider: { '@id': businessId(site) },
          areaServed: s.address.city,
        },
        ...(x.priceFrom && {
          priceSpecification: { '@type': 'PriceSpecification', minPrice: x.priceFrom, priceCurrency: 'NOK', valueAddedTaxIncluded: true },
        }),
      })),
    },
  };
}

export function websiteNode(c: SiteContent, site: URL) {
  return {
    '@type': 'WebSite',
    '@id': websiteId(site),
    url: new URL('/', site).toString(),
    name: c.settings.name,
    ...(c.settings.previousNames?.length && { alternateName: c.settings.previousNames }),
    inLanguage: 'nb-NO',
    publisher: { '@id': businessId(site) },
  };
}

export function webPageNode(opts: { url: string; name: string; description: string; site: URL; type?: string; breadcrumb?: { name: string; url: string }[] }) {
  const id = `${opts.url}#side`;
  return [
    {
      '@type': opts.type ?? 'WebPage',
      '@id': id,
      url: opts.url,
      name: opts.name,
      description: opts.description,
      inLanguage: 'nb-NO',
      isPartOf: { '@id': websiteId(opts.site) },
      about: { '@id': businessId(opts.site) },
      ...(opts.breadcrumb && { breadcrumb: { '@id': `${opts.url}#brodsmuler` } }),
    },
    ...(opts.breadcrumb
      ? [{
          '@type': 'BreadcrumbList',
          '@id': `${opts.url}#brodsmuler`,
          itemListElement: opts.breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: b.url })),
        }]
      : []),
  ];
}

export function faqNode(faqs: Faq[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
