import type { APIRoute } from 'astro';
import { getContent } from '../lib/sanity';
import { summarizeWeek, upcomingDeviations, formatRange, osloToday } from '../lib/hours';

// llms.txt: a plain-text summary of the business for AI assistants (https://llmstxt.org).
// Built from the same Sanity content as the site, so it never goes out of date.
export const GET: APIRoute = async ({ site }) => {
  const { settings: s, services, employees, hours, faqs } = await getContent();
  const url = (p: string) => new URL(p, site).toString();
  const deviations = upcomingDeviations(hours, osloToday(), 90);
  const nok = new Intl.NumberFormat('nb-NO', { maximumFractionDigits: 0 });

  const text = [
    `# ${s.name} Bilverksted`,
    '',
    `> ${s.name} er et bilverksted i ${s.address.city}, Norge${s.previousNames?.length ? ` (tidligere ${s.previousNames.join(' / ')})` : ''}. ${s.intro}`,
    '',
    '## Fakta',
    `- Adresse: ${s.address.street}, ${s.address.postalCode} ${s.address.city}`,
    `- Telefon: ${s.phone}`,
    `- E-post: ${s.email}`,
    `- Åpningstider: ${summarizeWeek(hours)}${hours.closedOnPublicHolidays ? '. Stengt på helligdager' : ''}`,
    ...deviations.map((d) => `- Avvik: ${d.label} ${formatRange(d.from, d.to)}: ${d.closed ? 'stengt' : `${d.open}–${d.close}`}`),
    ...(s.gettingHere?.station ? [`- Kollektivt: ${s.gettingHere.walkMinutes ? `${s.gettingHere.walkMinutes} minutters gange fra ` : ''}${s.gettingHere.station}`] : []),
    ...(s.foundingYear ? [`- Etablert: ${s.foundingYear}`] : []),
    ...(s.employeeCount ? [`- Ansatte: ${s.employeeCount}`] : []),
    ...(s.googleRating ? [`- Google-vurdering: ${s.googleRating.rating} av 5 (${s.googleRating.count} omtaler)`] : []),
    ...(s.legalName ? [`- Juridisk navn: ${s.legalName}`] : []),
    `- Organisasjonsnummer: ${s.orgNumber}`,
    ...(s.areaServed?.length ? [`- Kunder fra: ${s.areaServed.join(', ')}`] : []),
    ...(employees.length ? [`- Folk: ${employees.map((e) => `${e.name} (${e.role})`).join(', ')}`] : []),
    '',
    '## Tjenester',
    ...services.map((x) => {
      const price = x.priceFrom ? ` Fra ${nok.format(x.priceFrom)} kr inkl. mva.` : '';
      const link = x.slug && x.body ? ` Mer: ${url(`/tjenester/${x.slug}/`)}` : '';
      return `- ${x.title}: ${x.summary}${price}${link}`;
    }),
    '',
    '## Bestille time',
    `- Skjema: ${url('/#bestill')}`,
    `- Telefon: ${s.phone}`,
    '',
    ...(faqs.length ? ['## Spørsmål og svar', ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']), ''] : []),
    '## Sider',
    `- [Forside](${url('/')}): tjenester, åpningstider, kart og bestillingsskjema`,
    `- [Personvern](${url('/personvern/')})`,
    ...(s.sameAs?.length ? ['', '## Andre profiler', ...s.sameAs.map((u) => `- ${u}`)] : []),
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
