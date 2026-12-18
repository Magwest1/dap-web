// Turns the draft content in web/src/lib/sample-data.ts into a Sanity import file.
//   node seed/make-seed.ts                      → writes seed/content.ndjson
//   npx sanity dataset import seed/content.ndjson production --replace
// Re-running the import overwrites documents with the same _id (edits made in the Studio are lost).
import { writeFileSync } from 'node:fs';
import { sampleContent as c } from '../../web/src/lib/sample-data.ts';

const key = (i: number) => `k${i}`;
const s = c.settings;
const docs: Record<string, unknown>[] = [];

docs.push({
  _id: 'siteSettings',
  _type: 'siteSettings',
  ...s,
  geo: s.geo && { _type: 'geopoint', lat: s.geo.lat, lng: s.geo.lng },
  perks: s.perks.map((p, i) => ({ _key: key(i), _type: 'perk', ...p })),
  heroImages: undefined,
  heroImage: undefined,
});

docs.push({
  _id: 'openingHours',
  _type: 'openingHours',
  ...c.hours,
  weekly: c.hours.weekly.map((d) => ({ _key: `d${d.day}`, _type: 'dayHours', ...d })),
  exceptions: c.hours.exceptions.map((x) => ({ ...x, _type: 'hoursException' })),
});

c.services.forEach((x, i) => {
  const { _id, slug, ...rest } = x;
  docs.push({ _id: `service-${_id}`, _type: 'service', ...rest, sortOrder: (i + 1) * 10, ...(slug && { slug: { _type: 'slug', current: slug } }) });
});
c.employees.forEach((e, i) => docs.push({ ...e, _id: `employee-${e._id}`, _type: 'employee', sortOrder: (i + 1) * 10 }));
c.faqs.forEach((f, i) => docs.push({ ...f, _id: `faq-${f._id}`, _type: 'faq', sortOrder: (i + 1) * 10 }));
c.announcements.forEach((a) => docs.push({ ...a, _id: `announcement-${a._id}`, _type: 'announcement', active: true }));
c.reviews.forEach((r) => docs.push({ ...r, _id: `review-${r._id}`, _type: 'review' }));

const clean = (d: Record<string, unknown>) => JSON.parse(JSON.stringify(d)); // drops undefined
writeFileSync(new URL('./content.ndjson', import.meta.url), docs.map((d) => JSON.stringify(clean(d))).join('\n') + '\n');
console.log(`Wrote ${docs.length} documents to seed/content.ndjson`);
