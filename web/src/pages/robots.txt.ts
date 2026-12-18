import type { APIRoute } from 'astro';
import { isStaging } from '../lib/sanity';

// Everything is public. AI search and assistant crawlers are named explicitly so it's clear they're welcome:
// being quotable in ChatGPT, Perplexity, Claude, Copilot and Google's AI answers is the goal.
const aiBots = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended', 'bingbot', 'DuckAssistBot', 'meta-externalagent',
];

export const GET: APIRoute = ({ site }) => {
  if (isStaging) {
    return new Response('# Testversjon: skal ikke indekseres\nUser-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiBots.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${new URL('sitemap-index.xml', site)}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
