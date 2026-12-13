import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import projects from './src/config/projects.json' with { type: 'json' };

// Content-Security-Policy for the built site. GitHub Pages can't set headers,
// so it goes in a <meta> tag. Added at build time only, because the dev server
// needs inline scripts. Frame sources come from the live project URLs.
const frameSrc = [...new Set(projects.filter((p) => p.live).map((p) => new URL(p.live).origin))].join(' ');
const csp = [
  "default-src 'self'",
  "script-src 'self' https://gc.zgo.at",
  "connect-src 'self' https://*.goatcounter.com",
  "img-src 'self' data: https://*.goatcounter.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  `frame-src ${frameSrc}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const cspPlugin = {
  name: 'inject-csp',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<head>', `<head>\n  <meta http-equiv="Content-Security-Policy" content="${csp}" />`),
};

// base './' makes the build work on GitHub Pages sub-paths
export default defineConfig({
  plugins: [react(), cspPlugin],
  base: './',
  test: { environment: 'jsdom' },
});
