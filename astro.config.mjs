// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// [CONFIRMAR: domínio definitivo do site]
export default defineConfig({
  site: 'https://www.baptistaemateo.com.br',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  image: { layout: 'constrained' },
  vite: { plugins: [tailwindcss()] },
});
