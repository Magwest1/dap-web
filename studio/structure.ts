import type { StructureResolver } from 'sanity/structure';

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Innhold')
    .items([
      singleton(S, 'siteSettings', 'Bedriftsinfo og forside'),
      singleton(S, 'openingHours', 'Åpningstider'),
      S.divider(),
      S.documentTypeListItem('announcement').title('Kunngjøringer (banner)'),
      S.documentTypeListItem('service').title('Tjenester og priser'),
      S.documentTypeListItem('employee').title('Ansatte'),
      S.documentTypeListItem('review').title('Kundeomtaler'),
      S.documentTypeListItem('faq').title('Spørsmål og svar'),
    ]);
