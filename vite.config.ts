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
    // ForgeCMS publica código Ivy parcial: hay que enlazarlo al compilar.
    angularLinker(),
    analog(),
    angular({ liveReload: false }),
    nitro({
      ssr: true,
      // Todo estático salvo `/pages/price`, que lee los precios en cada visita.
      prerender: {
        // `about.html` y no `about/index.html`: se sirve sin redirigir a una URL con barra.
        autoSubfolderIndex: false,
        routes: [
          '/',
          '/pages/about',
          '/pages/contact',
          '/pages/treatment',
          '/pages/services/body',
          '/pages/services/bronceado',
          '/pages/services/facial',
          '/pages/services/laser',
          '/pages/services/manicura',
          '/pages/services/other',
        ],
      },
      // Las opciones de Nitro van al mismo nivel que las de Analog.
      preset: 'cloudflare-module',
      // La configuración de Cloudflare vive en `wrangler.jsonc`; Nitro no genera la suya.
      cloudflare: { deployConfig: false, nodeCompat: true },
      // El panel vive solo en el navegador.
      routeRules: { '/admin/**': { ssr: false }, '/admin': { ssr: false } },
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
