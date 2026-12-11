import { defineConfig } from 'vite';
import { resolve } from 'path';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages project site: https://rothiii.github.io/dicoding-story-pwa/
export default defineConfig({
  base: '/dicoding-story-pwa/',
preview: {
  allowedHosts: true,
},
  root: resolve(__dirname, 'src'),
  publicDir: resolve(__dirname, 'src', 'public'),
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  plugins: [
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'scripts',
      filename: 'sw.js',
      injectManifest: {
        globPatterns: ['**/*.{html,js,css,png,svg,ico,json}'],
      },
      injectRegister: null,
      devOptions: { enabled: false },
      manifest: {
        id: '/dicoding-story-pwa/',
        name: 'Dicoding Story',
        short_name: 'Dicoding Story',
        description: 'Berbagi cerita seputar Dicoding lengkap dengan lokasi pada peta.',
        lang: 'id',
        dir: 'ltr',
        categories: ['social', 'travel'],
        start_url: '/dicoding-story-pwa/#/',
        scope: '/dicoding-story-pwa/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0f172a',
        theme_color: '#0f172a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        screenshots: [
          {
            src: 'screenshots/desktop.png',
            sizes: '1280x720',
            type: 'image/png',
            form_factor: 'wide',
            label: 'Peta dan daftar cerita pada layar desktop',
          },
          {
            src: 'screenshots/mobile.png',
            sizes: '720x1280',
            type: 'image/png',
            label: 'Peta dan daftar cerita pada layar ponsel',
          },
        ],
        shortcuts: [
          { name: 'Tambah Cerita', short_name: 'Tambah', url: '/dicoding-story-pwa/#/add', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Cerita Tersimpan', short_name: 'Tersimpan', url: '/dicoding-story-pwa/#/saved', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
        ],
      },
    }),
  ],
});
