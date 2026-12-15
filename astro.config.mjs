// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL / BASE_PATH são definidos no deploy do GitHub Pages (.github/workflows/deploy.yml).
// Padrão: domínio definitivo na raiz. [CONFIRMAR: domínio definitivo do site]
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.baptistaemateo.com.br',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  image: { layout: 'constrained' },
  vite: { plugins: [tailwindcss()] },
});
