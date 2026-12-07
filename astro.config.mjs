// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ⚠️ À REMPLACER par le domaine réel de Luméa avant la mise en ligne
// (sert aux URL canoniques, au sitemap et aux balises de partage).
const SITE_URL = 'https://www.example.com';

/**
 * Aperçu client sur GitHub Pages (variable GITHUB_PAGES=true, posée par le workflow).
 * Le site y est servi sous https://mrvision92.github.io/lumea/ : on ajoute ce préfixe
 * aux liens internes, on bloque l'indexation et le formulaire n'envoie rien.
 */
const PAGES = process.env.GITHUB_PAGES === 'true';
const PAGES_ORIGIN = 'https://mrvision92.github.io';
const PAGES_BASE = '/lumea';

/** Préfixe les liens internes écrits « /page/ » avec le chemin de l'aperçu. */
function prefixInternalLinks(base, origin) {
  const b = base.replace(/^\/|\/$/g, '');
  const attr = new RegExp(`(\\s(?:href|src|action|poster)=")/(?!/|${b}/)`, 'g');
  const abs = new RegExp(`${origin.replace(/[.]/g, '\\.')}/(?!${b}/)`, 'g');
  return {
    name: 'prefix-internal-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const walk = async (d) => {
          for (const entry of await readdir(d, { withFileTypes: true })) {
            const p = join(d, entry.name);
            if (entry.isDirectory()) await walk(p);
            else if (entry.name.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              await writeFile(p, html.replace(attr, `$1/${b}/`).replace(abs, `${origin}/${b}/`));
            }
          }
        };
        await walk(root);
        logger.info(`Liens internes préfixés par /${b}/`);
      },
    },
  };
}

export default defineConfig({
  site: PAGES ? PAGES_ORIGIN : SITE_URL,
  base: PAGES ? PAGES_BASE : undefined,
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    define: { __PREVIEW__: JSON.stringify(PAGES) },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/merci/'),
    }),
    ...(PAGES ? [prefixInternalLinks(PAGES_BASE, PAGES_ORIGIN)] : []),
  ],
});
