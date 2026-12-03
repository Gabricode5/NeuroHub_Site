import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Adresse officielle du site : sert aux liens canoniques, au plan du site et aux aperçus
  // de partage (Open Graph).
  site: 'https://www.collegedelaneurodiversite.com',
  integrations: [tailwind()]
});
