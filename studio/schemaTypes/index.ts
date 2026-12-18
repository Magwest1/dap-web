import { defineArrayMember, defineField, defineType } from 'sanity';

// All labels are in Norwegian: the workshop owners are the editors.

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const timeField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'string',
    placeholder: '07:30',
    validation: (r) => r.regex(TIME, { name: 'klokkeslett (TT:MM)' }),
    hidden: ({ parent }) => parent?.closed,
  });

const sortOrder = defineField({
  name: 'sortOrder',
  title: 'Rekkefølge',
  type: 'number',
  description: 'Lavere tall vises først.',
  initialValue: 10,
});

const imageWithAlt = (name: string, title: string, group?: string) =>
  defineField({
    name,
    title,
    group,
    type: 'image',
    options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Bildetekst for skjermlesere', type: 'string' })],
  });

const DAYS = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Bedriftsinfo og forside',
  type: 'document',
  groups: [
    { name: 'company', title: 'Bedrift', default: true },
    { name: 'front', title: 'Forside' },
    { name: 'about', title: 'Om oss' },
    { name: 'seo', title: 'Google og deling' },
  ],
  fields: [
    defineField({ name: 'name', title: 'Navn på verkstedet', type: 'string', group: 'company', validation: (r) => r.required() }),
    defineField({ name: 'phone', title: 'Telefon', type: 'string', group: 'company', validation: (r) => r.required() }),
    defineField({ name: 'email', title: 'E-post', type: 'string', group: 'company', validation: (r) => r.required().email() }),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'object',
      group: 'company',
      fields: [
        defineField({ name: 'street', title: 'Gateadresse', type: 'string' }),
        defineField({ name: 'postalCode', title: 'Postnummer', type: 'string' }),
        defineField({ name: 'city', title: 'Sted', type: 'string' }),
      ],
    }),
    defineField({ name: 'geo', title: 'Kartposisjon', type: 'geopoint', group: 'company', description: 'Brukes til kart og Google.' }),
    defineField({ name: 'orgNumber', title: 'Organisasjonsnummer', type: 'string', group: 'company' }),
    defineField({ name: 'legalName', title: 'Juridisk navn', type: 'string', group: 'company', description: 'Slik navnet står i Brønnøysundregistrene.' }),
    defineField({
      name: 'previousNames',
      title: 'Tidligere navn',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'company',
      description: 'Viktig etter navnebytte: gjør at folk som søker på det gamle navnet finner dere.',
    }),
    defineField({ name: 'foundingYear', title: 'Etablert år', type: 'number', group: 'company' }),
    defineField({ name: 'employeeCount', title: 'Antall ansatte', type: 'number', group: 'company' }),
    defineField({
      name: 'gettingHere',
      title: 'Veibeskrivelse',
      type: 'object',
      group: 'company',
      fields: [
        defineField({ name: 'station', title: 'Nærmeste togstasjon', type: 'string', placeholder: 'Gulskogen stasjon' }),
        defineField({ name: 'walkMinutes', title: 'Gangtid fra stasjonen (minutter)', type: 'number' }),
        defineField({ name: 'trainText', title: 'Tekst om tog', type: 'text', rows: 2 }),
        defineField({ name: 'carText', title: 'Tekst om bil og parkering', type: 'text', rows: 2 }),
      ],
    }),
    defineField({ name: 'certifications', title: 'Godkjenninger og medlemskap', type: 'array', of: [{ type: 'string' }], group: 'company' }),
    defineField({ name: 'paymentMethods', title: 'Betalingsmåter', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' }, group: 'company' }),
    defineField({
      name: 'googleRating',
      title: 'Google-vurdering',
      type: 'object',
      group: 'company',
      fields: [
        defineField({ name: 'rating', title: 'Snitt (f.eks. 4.8)', type: 'number', validation: (r) => r.min(1).max(5) }),
        defineField({ name: 'count', title: 'Antall omtaler', type: 'number' }),
        defineField({ name: 'url', title: 'Lenke til Google-omtaler', type: 'url' }),
      ],
    }),
    defineField({
      name: 'socials',
      title: 'Sosiale medier',
      type: 'object',
      group: 'company',
      fields: [
        defineField({ name: 'facebook', type: 'url' }),
        defineField({ name: 'instagram', type: 'url' }),
      ],
    }),
    defineField({
      name: 'seoTitle',
      title: 'Tittel i Google',
      type: 'string',
      group: 'seo',
      description: 'Vises som blå lenke i søkeresultatet. Maks ca. 60 tegn. Tom = «Navn – Overskrift».',
      validation: (r) => r.max(65).warning('Lange titler kuttes i Google.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Beskrivelse i Google',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Teksten under lenken i søkeresultatet. 120–160 tegn. Nevn sted, hva dere gjør og telefon.',
      validation: (r) => r.max(170).warning('Lange beskrivelser kuttes i Google.'),
    }),
    imageWithAlt('shareImage', 'Bilde ved deling (Facebook, SMS)', 'seo'),
    defineField({
      name: 'sameAs',
      title: 'Profiler på andre nettsteder',
      type: 'array',
      of: [{ type: 'url' }],
      group: 'seo',
      description: 'Lenker til Google-oppføringen, Facebook, Instagram, Proff, Gulesider o.l. Hjelper Google og AI-søk å koble profilene sammen.',
    }),
    defineField({
      name: 'areaServed',
      title: 'Områder dere har kunder fra',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'seo',
      description: 'F.eks. Drammen, Lier, Øvre Eiker, Gulskogen.',
    }),
    defineField({ name: 'tagline', title: 'Overskrift på forsiden', type: 'string', group: 'front', validation: (r) => r.max(70) }),
    defineField({ name: 'intro', title: 'Ingress', type: 'text', rows: 3, group: 'front', validation: (r) => r.max(220) }),
    defineField({
      name: 'heroImages',
      title: 'Bildekarusell øverst på siden',
      description: 'Liggende bilder (4:3), gjerne 3–6 stykker. Dra for å endre rekkefølge. Første bilde vises først.',
      type: 'array',
      group: 'front',
      validation: (r) => r.max(8),
      options: { layout: 'grid' },
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Bildetekst for skjermlesere', type: 'string' }),
            defineField({ name: 'caption', title: 'Tekst på bildet (valgfritt)', type: 'string' }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'perks',
      title: 'Fordeler (lånebil, henting osv.)',
      type: 'array',
      group: 'front',
      validation: (r) => r.max(4),
      of: [
        defineArrayMember({
          name: 'perk',
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Tittel', type: 'string' }),
            defineField({ name: 'text', title: 'Tekst', type: 'string' }),
          ],
        }),
      ],
    }),
    defineField({ name: 'aboutTitle', title: 'Overskrift', type: 'string', group: 'about' }),
    defineField({ name: 'aboutText', title: 'Tekst', type: 'text', rows: 8, group: 'about', description: 'Tom linje gir nytt avsnitt.' }),
    imageWithAlt('aboutImage', 'Bilde', 'about'),
  ],
  preview: { prepare: () => ({ title: 'Bedriftsinfo og forside' }) },
});

export const openingHours = defineType({
  name: 'openingHours',
  title: 'Åpningstider',
  type: 'document',
  fields: [
    defineField({
      name: 'weekly',
      title: 'Vanlig uke',
      type: 'array',
      validation: (r) => r.length(7),
      initialValue: DAYS.map((_, i) => ({ _key: `d${i + 1}`, _type: 'dayHours', day: i + 1, closed: i >= 5, open: '07:30', close: '16:00' })),
      options: { sortable: false },
      of: [
        defineArrayMember({
          name: 'dayHours',
          type: 'object',
          fields: [
            defineField({ name: 'day', title: 'Dag', type: 'number', readOnly: true, options: { list: DAYS.map((t, i) => ({ title: t, value: i + 1 })) } }),
            defineField({ name: 'closed', title: 'Stengt', type: 'boolean', initialValue: false }),
            timeField('open', 'Åpner'),
            timeField('close', 'Stenger'),
          ],
          preview: {
            select: { day: 'day', closed: 'closed', open: 'open', close: 'close' },
            prepare: ({ day, closed, open, close }) => ({ title: DAYS[day - 1], subtitle: closed ? 'Stengt' : `${open}–${close}` }),
          },
        }),
      ],
    }),
    defineField({
      name: 'closedOnPublicHolidays',
      title: 'Stengt på helligdager',
      description: 'Viser automatisk røde dager (påske, 17. mai, jul osv.) som stengt.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'exceptions',
      title: 'Avvik (ferie, romjul, enkeltdager)',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'hoursException',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Beskrivelse', type: 'string', placeholder: 'Fellesferie', validation: (r) => r.required() }),
            defineField({ name: 'from', title: 'Fra dato', type: 'date', validation: (r) => r.required() }),
            defineField({ name: 'to', title: 'Til og med dato', type: 'date', description: 'La stå tom for én dag.' }),
            defineField({ name: 'closed', title: 'Stengt', type: 'boolean', initialValue: true }),
            timeField('open', 'Åpner'),
            timeField('close', 'Stenger'),
          ],
          preview: {
            select: { title: 'label', from: 'from', to: 'to', closed: 'closed', open: 'open', close: 'close' },
            prepare: ({ title, from, to, closed, open, close }) => ({
              title,
              subtitle: `${from}${to ? ` → ${to}` : ''} · ${closed ? 'Stengt' : `${open}–${close}`}`,
            }),
          },
        }),
      ],
    }),
    defineField({ name: 'note', title: 'Merknad under åpningstidene', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Åpningstider' }) },
});

export const service = defineType({
  name: 'service',
  title: 'Tjeneste',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Navn', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'Kort beskrivelse', type: 'string', validation: (r) => r.required().max(110) }),
    defineField({ name: 'priceFrom', title: 'Pris fra (kr)', type: 'number' }),
    defineField({ name: 'priceNote', title: 'Pristekst', type: 'string', description: 'Vises hvis ingen pris, f.eks. «Pris etter avtale».' }),
    defineField({
      name: 'icon',
      title: 'Ikon',
      type: 'string',
      initialValue: 'wrench',
      options: {
        list: [
          { title: 'Skiftenøkkel', value: 'wrench' },
          { title: 'Hake (kontroll)', value: 'check' },
          { title: 'Dekk', value: 'tire' },
          { title: 'Lyn (elbil)', value: 'bolt' },
          { title: 'Bremseskive', value: 'disc' },
          { title: 'Søk (feilsøking)', value: 'search' },
          { title: 'Snøfnugg (AC)', value: 'snow' },
          { title: 'Verktøy', value: 'tool' },
        ],
      },
    }),
    defineField({ name: 'featured', title: 'Fremhevet', type: 'boolean', description: 'Vises større på forsiden.', initialValue: false }),
    defineField({
      name: 'body',
      title: 'Egen side: utfyllende tekst (valgfritt)',
      type: 'text',
      rows: 10,
      description: 'Fyll inn minst et par avsnitt for å få en egen side for tjenesten (bra for Google, f.eks. «Dekkskift i Drammen»). Tom linje gir nytt avsnitt. Står den tom, finnes tjenesten bare på forsiden.',
    }),
    defineField({
      name: 'slug',
      title: 'Adresse for egen side',
      type: 'slug',
      options: { source: 'title', maxLength: 60 },
      hidden: ({ document }) => !document?.body,
      description: 'F.eks. «dekkskift» gir /tjenester/dekkskift.',
    }),
    defineField({ name: 'seoDescription', title: 'Beskrivelse i Google (egen side)', type: 'text', rows: 2, hidden: ({ document }) => !document?.body, validation: (r) => r.max(170) }),
    sortOrder,
  ],
  orderings: [{ title: 'Rekkefølge', name: 'sort', by: [{ field: 'sortOrder', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'summary' } },
});

export const employee = defineType({
  name: 'employee',
  title: 'Ansatt',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Navn', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Stilling', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'bio', title: 'Kort om personen', type: 'text', rows: 2, validation: (r) => r.max(160) }),
    imageWithAlt('photo', 'Bilde (stående, gjerne 4:5)'),
    defineField({ name: 'certifications', title: 'Sertifiseringer', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    sortOrder,
  ],
  orderings: [{ title: 'Rekkefølge', name: 'sort', by: [{ field: 'sortOrder', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'role', media: 'photo' } },
});

export const announcement = defineType({
  name: 'announcement',
  title: 'Kunngjøring',
  type: 'document',
  description: 'Vises som et banner øverst på siden.',
  fields: [
    defineField({ name: 'text', title: 'Tekst', type: 'string', validation: (r) => r.required().max(120) }),
    defineField({ name: 'active', title: 'Aktiv', type: 'boolean', initialValue: true }),
    defineField({ name: 'showFrom', title: 'Vis fra', type: 'date' }),
    defineField({ name: 'showUntil', title: 'Vis til og med', type: 'date' }),
    defineField({
      name: 'tone',
      title: 'Type',
      type: 'string',
      initialValue: 'info',
      options: { list: [{ title: 'Info', value: 'info' }, { title: 'Sesong (dekk o.l.)', value: 'season' }, { title: 'Viktig', value: 'warning' }], layout: 'radio' },
    }),
    defineField({ name: 'linkText', title: 'Lenketekst', type: 'string' }),
    defineField({ name: 'linkHref', title: 'Lenke', type: 'string', description: 'F.eks. #bestill eller #apningstider' }),
  ],
  preview: { select: { title: 'text', active: 'active' }, prepare: ({ title, active }) => ({ title, subtitle: active ? 'Aktiv' : 'Skjult' }) },
});

export const review = defineType({
  name: 'review',
  title: 'Kundeomtale',
  type: 'document',
  fields: [
    defineField({ name: 'author', title: 'Navn (f.eks. «Marte S.»)', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'text', title: 'Omtale', type: 'text', rows: 3, validation: (r) => r.required().max(240) }),
    defineField({ name: 'rating', title: 'Stjerner', type: 'number', initialValue: 5, validation: (r) => r.min(1).max(5).integer() }),
  ],
  preview: { select: { title: 'author', subtitle: 'text' } },
});

export const faq = defineType({
  name: 'faq',
  title: 'Spørsmål og svar',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Spørsmål', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'answer', title: 'Svar', type: 'text', rows: 4, validation: (r) => r.required() }),
    sortOrder,
  ],
  orderings: [{ title: 'Rekkefølge', name: 'sort', by: [{ field: 'sortOrder', direction: 'asc' }] }],
  preview: { select: { title: 'question' } },
});

export const singletonTypes = new Set(['siteSettings', 'openingHours']);

export const schemaTypes = [siteSettings, openingHours, announcement, service, employee, review, faq];
