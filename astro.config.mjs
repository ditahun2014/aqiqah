// @ts-check
import { defineConfig } from 'astro/config';

// Konfigurasi diarahkan ke PageSpeed 100:
// - output statis murni, tanpa adapter / SSR
// - semua CSS di-inline ke HTML (tidak ada request render-blocking terpisah)
// - HTML dikompresi; tidak ada JavaScript yang dikirim ke browser
export default defineConfig({
  site: 'https://aqiqah.pages.dev',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
