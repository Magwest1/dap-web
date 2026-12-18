import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Hosted at https://<studioHost>.sanity.studio after `npm run deploy`. Change to the workshop's name.
  studioHost: 'dap-drammen',
  deployment: { appId: 'e1ac2c0zfwar598y3g0xpfx5' },
});
