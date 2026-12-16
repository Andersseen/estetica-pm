/// <reference types="vitest" />

import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import { angularLinker } from '@forge-cms/admin/vite';

// https://vitejs.dev/config/
export default defineConfig(() => ({
  build: {
    target: ['es2022'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    // ForgeCMS ships partial Ivy code, which has to be linked at build time.
    angularLinker(),
    analog(),
    angular({ liveReload: false }),
    nitro({
      ssr: true,
      // Everything is static except `/pages/price`, which reads the prices on each visit.
      prerender: {
        // `about.html` rather than `about/index.html`: served without a redirect to a trailing slash.
        autoSubfolderIndex: false,
        routes: [
          '/',
          '/pages/about',
          '/pages/contact',
          '/pages/cookies',
          '/pages/legal-notice',
          '/pages/privacy',
          '/pages/treatment',
          '/pages/services/body',
          '/pages/services/bronceado',
          '/pages/services/facial',
          '/pages/services/laser',
          '/pages/services/manicura',
          '/pages/services/other',
          '/sitemap.xml',
        ],
      },
      // Nitro options sit at the same level as the Analog ones.
      preset: 'cloudflare-module',
      // Cloudflare configuration lives in `wrangler.jsonc`; Nitro does not generate its own.
      cloudflare: { deployConfig: false, nodeCompat: true },
      // The admin panel is client-only.
      routeRules: {
        '/admin/**': { ssr: false, headers: { 'x-robots-tag': 'noindex' } },
        '/admin': { ssr: false, headers: { 'x-robots-tag': 'noindex' } },
        '/api/**': { headers: { 'x-robots-tag': 'noindex' } },
      },
    }),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.spec.ts'],
    reporters: ['default'],
  },
}));
