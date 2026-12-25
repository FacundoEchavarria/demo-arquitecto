// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://demo-arquitecto.facundoechavarria.workers.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
