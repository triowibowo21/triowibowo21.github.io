import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://triowibowo21.github.io',
  // Addresses of the previous site, so links shared earlier keep working.
  redirects: {
    '/project': '/projects/',
    '/visualization': '/visualizations/',
    '/certification': '/#certifications',
  },
  devToolbar: { enabled: false },
});
