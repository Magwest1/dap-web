# SEO og AI-søk – sjekkliste for DAP

Nettsiden er teknisk klar (se nederst). Det som avgjør om DAP dukker opp når noen søker «bilverksted Drammen» eller spør ChatGPT om et verksted, skjer for det meste **utenfor** nettsiden. Gjør punktene i denne rekkefølgen.

## 1. Før lansering (viktigst)

- [ ] **Google Bedriftsprofil** (business.google.com) – logg inn med kontoen som eier oppføringen «J/S Serviceteam AS»:
  - Endre navnet til **DAP** (bare det faktiske navnet – ikke «DAP Bilverksted Drammen beste pris», det straffes).
  - Legg inn nettsideadressen.
  - Sjekk åpningstidene for hver ukedag, og legg inn **spesielle åpningstider** for jul, påske og fellesferie hvert år.
  - Hovedkategori «Bilverksted». Legg til relevante tilleggskategorier (f.eks. «Bilservice», «Dekkverksted» hvis dere gjør dekk).
  - Fyll ut **Tjenester** med de samme navnene som på nettsiden.
  - Last opp 10+ ekte bilder: fasade med skilt, verkstedet, folkene, logoen.
  - Skriv en beskrivelse som nevner Drammen, Gulskogen, «tidligere J/S Serviceteam» og hva dere gjør.
- [ ] **Brønnøysundregistrene**: registrer navnebyttet. Proff, Gulesider, 1881 m.fl. henter navnet derfra.
- [ ] **Domene**: kjøp f.eks. `dap.no`/`dapbil.no`. Velg én variant (med eller uten www) og send den andre dit med 301.
- [ ] Sett `SITE_URL` i Netlify til det endelige domenet før første ekte bygg.

## 2. Lanseringsdagen

- [ ] **Google Search Console** (search.google.com/search-console): legg til domenet, send inn `https://<domene>/sitemap-index.xml`, og be om indeksering av forsiden.
- [ ] **Bing Webmaster Tools** (bing.com/webmasters): importer fra Search Console. *ChatGPT-søk og Microsoft Copilot bruker Bing.*
- [ ] **Apple Business Connect** (businessconnect.apple.com): gjør krav på stedet, så Apple Kart og Siri viser riktig navn, tider og nettside.
- [ ] Test strukturerte data: search.google.com/test/rich-results og validator.schema.org (lim inn nettsideadressen).
- [ ] Test deling: del lenken i Messenger/SMS og sjekk at bildet med DAP-logoen vises.

## 3. Samme navn, adresse og telefon overalt (første måned)

Google og AI-modellene stoler mer på en bedrift når opplysningene er like på mange steder. Bruk nøyaktig: **DAP · Tømmerkrana 24, 3048 Drammen · 47 46 34 50**.

- [ ] Gulesider / Eniro
- [ ] 1881
- [ ] Proff (oppdateres fra Brønnøysund)
- [ ] Facebook-side (opprett eller gi nytt navn)
- [ ] Instagram (valgfritt)
- [ ] Bransjeforening / kjede / leverandører som har en «finn verksted»-liste
- [ ] Legg alle profil-lenkene inn i Sanity under *Bedriftsinfo → Google og deling → Profiler på andre nettsteder*.

## 4. Løpende

- [ ] **Be om Google-omtaler**: send en SMS med direktelenke til omtaleskjemaet etter hver jobb. Jevn strøm av nye omtaler betyr mer enn mange gamle. Svar på alle omtaler (kort og personlig).
- [ ] **Hold åpningstidene oppdatert** både i Sanity og i Google-profilen (ferie, helligdager).
- [ ] **Skriv egne tjenestesider** i Sanity (feltet «Egen side: utfyllende tekst») for det dere vil bli funnet på, f.eks. dekkskift, EU-kontroll, bremser. 2–4 avsnitt med egne ord: hva dere gjør, hvor lang tid det tar, hva det koster, hva kunden bør vite. Hver side kan rangere på «<tjeneste> Drammen».
- [ ] Legg ut innlegg/bilder på Google-profilen av og til (sesong: dekkskift vår og høst).

## Hva nettsiden allerede gjør

- Rask, statisk side som fungerer godt på mobil, med riktig `lang="nb"`, title, beskrivelse, kanonisk adresse og sitemap.
- **Strukturerte data** (schema.org) som én sammenkoblet graf: bilverksted med adresse, kartposisjon, åpningstider, helligdager og ferie, tjenester, ansatte, org.nr., etablert år, antall ansatte, Google-vurdering, tidligere navn og lenker til andre profiler. FAQ og tjenestesider har egne data.
- **Navnebyttet**: «tidligere J/S Serviceteam» står i toppen, i bunnteksten, i faktaboksen, i FAQ og i de strukturerte dataene, så søk på det gamle navnet treffer DAP.
- **Faktaboks** og **spørsmål og svar** med korte, sitérbare svar: det AI-assistenter plukker opp.
- **`/llms.txt`**: en ren tekstoppsummering av bedriften for AI-assistenter, laget automatisk fra Sanity.
- **`robots.txt`** som ønsker søkemotorer og AI-søk velkommen.
- Delingsbilde, ikoner for mobil og nettleser, og et lite web-manifest.
