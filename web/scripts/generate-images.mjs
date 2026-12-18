// Generates the PNG icons and the default share image from SVG. Run once (or after a logo change):
//   node scripts/generate-images.mjs
// Output goes to public/ and is committed, so builds don't depend on system fonts.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));

const gold = `<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1dc9c"/><stop offset=".45" stop-color="#d4b062"/><stop offset=".7" stop-color="#a9822f"/><stop offset="1" stop-color="#e2c57d"/></linearGradient>`;
// Wide "DAP" letterforms drawn as strokes (same as favicon.svg), in a 46×14 box.
const letters = (sw) => `<g fill="none" stroke="url(#g)" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="square">
  <path d="M0 0h8a7 7 0 0 1 7 7a7 7 0 0 1-7 7H0z"/><path d="M18.5 14 24.5 0h3l6 14M21 9h10"/><path d="M37.5 14V0h9a5 5 0 0 1 0 10h-9"/></g>`;

const icon = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>${gold}</defs><rect width="64" height="64" rx="${radius}" fill="#0b0b0c"/>
  <g transform="translate(6 25)">${letters(3.2)}</g></svg>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${gold}
    <radialGradient id="glow" cx=".85" cy=".1" r=".8"><stop offset="0" stop-color="#c9a44c" stop-opacity=".28"/><stop offset="1" stop-color="#c9a44c" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0b0c"/><rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(96 150) scale(7.2)">${letters(2.2)}</g>
  <text x="96" y="380" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#f4f2ee" letter-spacing="-1.5">Bilverksted i Drammen</text>
  <text x="96" y="446" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="32" fill="#a9aeb6">Service og reparasjon av alle bilmerker · siden 2012</text>
  <rect x="96" y="500" width="1008" height="1" fill="#2a2f36"/>
  <text x="96" y="556" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" font-weight="600" fill="#d4b062">Tømmerkrana 24 · 47 46 34 50 · ★ 5,0 på Google</text>
</svg>`;

await sharp(Buffer.from(icon(512, 0))).png().toFile(out('logo.png'));
await sharp(Buffer.from(icon(180, 0))).png().toFile(out('apple-touch-icon.png'));
await sharp(Buffer.from(icon(192, 12))).png().toFile(out('icon-192.png'));
await sharp(Buffer.from(icon(512, 12))).png().toFile(out('icon-512.png'));
await sharp(Buffer.from(icon(32, 12))).png().toFile(out('favicon-32.png'));
await sharp(Buffer.from(og)).png().toFile(out('og.png'));
console.log('Images written to public/');
