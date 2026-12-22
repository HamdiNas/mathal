import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';

// Politique de sécurité du contenu, ajoutée à la version installée uniquement :
// aucun script ni ressource externe, aucune connexion réseau.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self' data:",
  "img-src 'self' data:",
  "connect-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const csp = (): Plugin => ({
  name: 'csp',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

// Cache hors connexion : sw.js listant tous les fichiers de la version compilée.
const offline = (): Plugin => ({
  name: 'offline',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = [...Object.keys(bundle), ...readdirSync('public')].filter((f) => !f.endsWith('.map') && f !== 'sw.js');
    const urls = [...new Set(['./', './index.html', ...files.map((f) => './' + f)])];
    const template = readFileSync('scripts/sw.template.js', 'utf8');
    const version = readdirSync('public')
      .reduce((h, f) => h.update(readFileSync('public/' + f)), createHash('sha256').update(template + urls.join('\n')))
      .digest('hex').slice(0, 12);
    const source = template
      .replace('__VERSION__', version)
      .replace('__PRECACHE__', JSON.stringify(urls, null, 2));
    this.emitFile({ type: 'asset', fileName: 'sw.js', source });
  },
});

// base './' : les fichiers doivent se charger en file:// dans Electron
export default defineConfig({
  base: './',
  plugins: [react(), csp(), offline()],
  server: { port: 5173, strictPort: true },
});
