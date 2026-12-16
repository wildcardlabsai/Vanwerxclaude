import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run build:preview` makes a self-contained copy (relative paths, in-memory
// routing) for hosted previews. `npm run build` is the real site.
const previewMeta: Plugin = {
  name: 'preview-meta',
  transformIndexHtml: (html) =>
    html.replace(
      '</title>',
      '</title>\n    <meta name="claude:search" content="Working preview of the VANWERX website, a catalogue of Volkswagen Transporter accessories. Browse the homepage, filter the shop by category or Transporter generation, and view collections, about and contact pages. Black automotive styling with silver, red and yellow racing stripes." />',
    ),
};

export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  plugins: [react(), ...(mode === 'preview' ? [previewMeta] : [])],
  build: mode === 'preview' ? { outDir: 'dist-preview' } : {},
}));
