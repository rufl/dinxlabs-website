import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dinxlabs.org',
  output: 'static',
  build: {
    format: 'directory'
  }
});
