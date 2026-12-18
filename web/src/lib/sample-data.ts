// Draft content used when SANITY_PROJECT_ID is not set. Moves into Sanity once the CMS is connected.
//
// Sources (December 2026):
//   - Brønnøysundregistrene via proff.no: org.nr., founded 2012, 10 employees, roles (daglig leder, styreleder)
//   - Google Maps listing for J/S Serviceteam AS: address, phone, position, rating, Friday hours, Christmas closure
// Anything marked TODO is a guess or placeholder and must be confirmed with the workshop.
import type { SiteContent } from './types';

const GOOGLE_PLACE_URL = 'https://maps.google.com/?cid=16912075413250239898';

export const sampleContent: SiteContent = {
  settings: {
    name: 'DAP',
    tagline: 'Bilverksted i Drammen',
    intro:
      'Service og reparasjon av alle bilmerker, siden 2012. Ærlig, ryddig og grundig arbeid – og 5,0 i snitt på Google.',
    phone: '47 46 34 50',
    email: 'post@eksempel.no' /* TODO: riktig e-post */,
    address: { street: 'Tømmerkrana 24', postalCode: '3048', city: 'Drammen' },
    geo: { lat: 59.7446366, lng: 10.1519964 },
    gettingHere: {
      station: 'Gulskogen stasjon',
      walkMinutes: 5,
      trainText: 'Lever bilen og ta toget videre til jobb – eller hjem. Lokaltoget stopper på Gulskogen, bare fem minutters gange unna.',
    },
    orgNumber: '998 283 345' /* J/S Serviceteam AS – sjekk om org.nr. følger med navnebyttet */,
    legalName: 'J/S Serviceteam AS' /* TODO: oppdater når navnebyttet er registrert i Brønnøysund */,
    previousNames: ['J/S Serviceteam', 'JS Serviceteam'],
    foundingYear: 2012,
    employeeCount: 10,
    seoTitle: 'DAP Bilverksted Drammen – service og reparasjon',
    seoDescription:
      'Bilverksted på Tømmerkrana 24 i Drammen (tidligere J/S Serviceteam). Service og reparasjon av alle bilmerker. 5,0 på Google. Ring 47 46 34 50.',
    sameAs: [GOOGLE_PLACE_URL, 'https://www.proff.no/selskap/js-serviceteam-as/drammen/bilverksteder/IGICOCX0064'],
    areaServed: ['Drammen', 'Gulskogen', 'Lier', 'Øvre Eiker'] /* TODO: bekreft */,
    aboutTitle: 'Et lokalt verksted i Drammen siden 2012',
    aboutText:
      'DAP – tidligere J/S Serviceteam – har reparert biler på Tømmerkrana i Drammen siden 2012. I dag er vi ti ansatte som tar oss av alt fra vanlig service til større reparasjoner, på alle bilmerker.\n\nVi forklarer hva bilen trenger og hva det koster før vi setter i gang. Mange av kundene våre har brukt oss i en årrekke – det er vi stolte av.',
    certifications: [], // TODO: legg inn godkjenninger/medlemskap verkstedet faktisk har
    paymentMethods: [], // TODO: f.eks. Vipps, kort, faktura
    perks: [
      { title: 'Siden 2012', text: 'Over ti år med bilreparasjon i Drammen, nå under nytt navn.' },
      { title: '5,0 på Google', text: 'Snittkarakter fra 88 kundeomtaler.' },
      { title: '5 min fra toget', text: 'Lever bilen og ta toget fra Gulskogen stasjon.' },
    ],
    googleRating: { rating: 5, count: 88, url: GOOGLE_PLACE_URL },
  },
  // TODO: bekreft tjenestetilbudet og legg inn fra-priser hvis dere ønsker det.
  services: [
    {
      _id: 's1', title: 'Service', summary: 'Service etter produsentens program – garantien beholdes.', icon: 'wrench', featured: true, priceNote: 'Be om pris',
      // Example of a service with its own page (/tjenester/service). TODO: la verkstedet lese gjennom.
      slug: 'service',
      seoDescription: 'Service på alle bilmerker hos DAP i Drammen. Vi følger produsentens serviceprogram, så bilen beholder garantien. Ring 47 46 34 50.',
      body:
        'Hos DAP på Tømmerkrana i Drammen tar vi service på alle bilmerker. Vi følger bilprodusentens serviceprogram, slik at bilen beholder nybilgarantien – du trenger ikke å gå til merkeverkstedet.\n\nFør vi starter, får du vite hva servicen inneholder og hva den koster. Finner vi noe annet underveis, ringer vi deg før vi gjør noe ekstra.\n\nLever bilen om morgenen og ta toget fra Gulskogen stasjon, fem minutters gange unna.',
    },
    { _id: 's2', title: 'Reparasjoner', summary: 'Motor, clutch, eksos, understell, lys og det meste annet.', icon: 'tool', featured: true, priceNote: 'Be om pris' },
    { _id: 's3', title: 'Feilsøking', summary: 'Varsellampe eller rare lyder? Vi leser av og finner årsaken.', icon: 'search', featured: true, priceNote: 'Be om pris' },
    { _id: 's4', title: 'Dekkskift', summary: 'Hjulskift og balansering før sesongen.', icon: 'tire', featured: true, priceNote: 'Be om pris' },
    { _id: 's5', title: 'Bremser', summary: 'Klosser, skiver og bremsevæske. Sikkerhet først.', icon: 'disc', priceNote: 'Be om pris' },
    { _id: 's6', title: 'Klimaanlegg', summary: 'Service og påfylling av AC.', icon: 'snow', priceNote: 'Be om pris' },
  ],
  employees: [
    // Roles from Brønnøysundregistrene. TODO: bilder og en setning om hver.
    { _id: 'e1', name: 'Daniel Pendowski', role: 'Eier og styreleder' },
    { _id: 'e2', name: 'Ada Fabisiak', role: 'Daglig leder' },
  ],
  hours: {
    // Google shows Friday 08–17; Monday–Thursday assumed the same. TODO: bekreft.
    weekly: [
      { day: 1, closed: false, open: '08:00', close: '17:00' },
      { day: 2, closed: false, open: '08:00', close: '17:00' },
      { day: 3, closed: false, open: '08:00', close: '17:00' },
      { day: 4, closed: false, open: '08:00', close: '17:00' },
      { day: 5, closed: false, open: '08:00', close: '17:00' },
      { day: 6, closed: true },
      { day: 7, closed: true },
    ],
    closedOnPublicHolidays: true,
    exceptions: [
      // From Google Maps: closed 21.–24. December. TODO: romjul?
      { _key: 'x1', label: 'Juleferie', from: '2026-12-21', to: '2026-12-24', closed: true },
    ],
  },
  announcements: [
    { _id: 'a1', text: 'Vi holder stengt for jul fra 21. desember. God jul!', tone: 'info', linkText: 'Se åpningstider', linkHref: '#apningstider', showUntil: '2026-12-27' },
  ],
  faqs: [
    { _id: 'f1', question: 'Mister jeg garantien hvis jeg tar service hos dere?', answer: 'Nei. EØS-reglene gjør at du kan ta service på et hvilket som helst verksted, så lenge bilprodusentens serviceprogram følges og det brukes riktige deler.' },
    { _id: 'f2', question: 'Er dere det samme verkstedet som J/S Serviceteam?', answer: 'Ja. Vi har byttet navn til DAP, men det er samme verksted, samme folk og samme adresse på Tømmerkrana 24.' },
    { _id: 'f3', question: 'Hvordan kommer jeg meg fra verkstedet når jeg leverer bilen?', answer: 'Gulskogen stasjon ligger fem minutters gange unna, med lokaltog inn til Drammen sentrum og videre.' },
    { _id: 'f5', question: 'Hva er åpningstidene til DAP?', answer: 'Mandag til fredag 08:00–17:00. Lørdag, søndag og røde dager er det stengt. Avvik, som ferie, står under Åpningstider på denne siden.' /* TODO: bekreft */ },
    { _id: 'f6', question: 'Hvilke bilmerker reparerer dere?', answer: 'Vi tar service og reparasjon på alle vanlige bilmerker, både bensin, diesel og hybrid.' /* TODO: bekreft – elbil? bobil/varebil? */ },
    { _id: 'f4', question: 'Hvordan bestiller jeg time?', answer: 'Send oss en forespørsel i skjemaet nederst på siden, eller ring oss på 47 46 34 50. Vi gir deg pris og ledig tid.' },
  ],
  // Google reviews are written by customers: add them in Sanity only with the workshop's go-ahead.
  // Until then the section shows the real Google rating with a link to read the reviews.
  reviews: [],
};
