# Workshop website

Astro site (`/web`) + Sanity Studio (`/studio`), hosted on Netlify, with the repair request form handled by Netlify Forms.

```
web/      Astro site, static output. Reads content from Sanity at build time.
studio/   Sanity Studio: the owners' admin. Deployed to <name>.sanity.studio
netlify.toml
```

Without `SANITY_PROJECT_ID`, the site builds with sample content from `web/src/lib/sample-data.ts`.

## Test deploy (current)

- Site: https://dap-drammen-test.netlify.app (Netlify, `STAGING=true`: hidden from search engines, "Testversjon" banner)
- Studio: https://dap-drammen.sanity.studio (Sanity project `q2241fqs`, dataset `production`)
- Publishing in the Studio triggers a Netlify rebuild via a Sanity webhook → Netlify build hook.
- Netlify's free plan blocks Git-triggered builds from this private repo ("Unrecognized Git contributor"), even with GitHub linked. Deploys uploaded with the Netlify CLI work: `npx netlify-cli deploy --build --prod` from the repo root.
- Re-import the draft content (overwrites Studio edits): `cd studio && node seed/make-seed.ts && npx sanity dataset import seed/content.ndjson production --replace`

At launch: remove `STAGING`, set `SITE_URL` to the real domain, and move the accounts to the workshop.

## Local development

```bash
npm --prefix web install
npm --prefix web run dev        # http://localhost:4321
```

```bash
cp studio/.env.example studio/.env   # fill in project id
npm --prefix studio install
npm --prefix studio run dev     # http://localhost:3333
```

## Setup checklist (create every account in the workshop's name, add yourself as admin)

1. **Sanity**: create a project at sanity.io/manage (free plan). Note the project id.
   - Put it in `studio/.env` and `web/.env`.
   - Under *API → CORS origins*, add `http://localhost:3333` and the studio URL.
   - Deploy the Studio: `npm --prefix studio run deploy` (set `studioHost` in `studio/sanity.cli.ts` first).
   - Invite the owners under *Members* as **Editor**.
   - Fill in *Bedriftsinfo og forside* and *Åpningstider* first: the site falls back to sample data for empty fields.
2. **Git**: push this repo to GitHub (in the workshop's org or yours, with them added).
3. **Netlify**: import the repo. `netlify.toml` sets base `web`, build and publish dir.
   - Environment variables: `SANITY_PROJECT_ID`, `SANITY_DATASET=production`, `SITE_URL=https://www.<domain>.no`.
   - *Forms*: enable form detection, then under *Notifications* add an email notification to the workshop's address.
4. **Rebuild on publish**: in Netlify create a *Build hook*; in Sanity (*API → Webhooks*) add a webhook to that URL, trigger on create/update/delete, filter e.g. `_type in ["siteSettings","openingHours","service","employee","announcement","faq","review"]`.
5. **Daily rebuild** (keeps "upcoming deviations" and dated announcements fresh): a scheduled job that POSTs to the build hook once a night, e.g. a GitHub Action with `on: schedule`. The page also hides past deviations client-side, so this is a nice-to-have.
6. **Domain**: register at Domeneshop (`.no` on the company's org.nr.), point DNS to Netlify, enable HTTPS.
7. **Before launch**: replace the sample data, add real photos (hero, team), review `/personvern` with the owners, and set up Google Business Profile with the same hours.

## Where things are

| What | File |
| --- | --- |
| Content schemas (Norwegian labels) | `studio/schemaTypes/index.ts` |
| Studio sidebar | `studio/structure.ts` |
| Data fetching + image URLs | `web/src/lib/sanity.ts` |
| Opening hours, Norwegian holidays | `web/src/lib/hours.ts` |
| Repair form (Netlify Forms) | `web/src/components/RepairForm.astro` |
| Colours, type, spacing | `web/src/styles/global.css` |
| SEO + structured data (AutoRepair) | `web/src/layouts/Base.astro` |

## Upgrading the form later

To send branded email from the workshop's own domain plus a confirmation to the customer, change the form's `action` to a Netlify Function that sends through Resend or Brevo, and add SPF/DKIM records for the domain.
