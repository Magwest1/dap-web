import { createClient } from '@sanity/client';
import type { SanityImage, SiteContent } from './types';
import { sampleContent } from './sample-data';

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) || 'production';

export const usingSampleContent = !projectId;

/** STAGING=true: test deploy. Hidden from search engines and AI crawlers, with a visible banner. */
export const isStaging = import.meta.env.STAGING === 'true';

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-01-01', useCdn: false })
  : null;

const query = /* groq */ `{
  "settings": *[_id == "siteSettings"][0],
  "services": *[_type == "service"] | order(sortOrder asc, title asc){..., "slug": slug.current},
  "employees": *[_type == "employee"] | order(sortOrder asc, name asc),
  "hours": *[_id == "openingHours"][0],
  "announcements": *[_type == "announcement" && active == true],
  "faqs": *[_type == "faq"] | order(sortOrder asc),
  "reviews": *[_type == "review"] | order(_createdAt desc)[0...6]
}`;

let cache: Promise<SiteContent> | null = null;

/** Fetches all site content once per build. Falls back to sample data when Sanity isn't configured. */
export function getContent(): Promise<SiteContent> {
  if (!client) return Promise.resolve(sampleContent);
  cache ??= client.fetch<Partial<SiteContent>>(query).then((c) => ({
    settings: { ...sampleContent.settings, ...stripNulls(c.settings) },
    services: c.services ?? [],
    employees: c.employees ?? [],
    hours: { ...sampleContent.hours, exceptions: [], ...stripNulls(c.hours) },
    announcements: c.announcements ?? [],
    faqs: c.faqs ?? [],
    reviews: c.reviews ?? [],
  }));
  return cache;
}

function stripNulls<T extends object>(obj: T | null | undefined): Partial<T> {
  if (!obj) return {};
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null)) as Partial<T>;
}

/**
 * Builds a Sanity CDN image URL from an image field, honouring the hotspot set in the Studio.
 * Asset refs look like `image-<id>-<width>x<height>-<ext>`.
 */
export function imageUrl(img: SanityImage | undefined, width: number, height?: number): string | undefined {
  if (!img) return undefined;
  if (img.src) return img.src;
  const ref = img.asset?._ref;
  if (!ref || !projectId) return img.asset?.url;
  const [, id, dims, ext] = ref.split('-');
  const params = new URLSearchParams({ w: String(width), auto: 'format', q: '80' });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
    if (img.hotspot) {
      params.set('crop', 'focalpoint');
      params.set('fp-x', String(img.hotspot.x));
      params.set('fp-y', String(img.hotspot.y));
    }
  }
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dims}.${ext}?${params}`;
}
