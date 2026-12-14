# Estética Paloma Molero

Web de Paloma Molero, migrada de Next.js (monorepo Nx) a **Analog.js** con Angular 22.

- **Analog.js** (rutas por fichero en `src/app/pages`, SSR/prerender con Nitro)
- **Tailwind CSS 4**
- **Volt UI** (`@voltui/components`): botones, switch de tema, cards, popover, separador
- **Angular Movement** (`angular-movement`): transición de página y animaciones al entrar en vista
- **Lumen Icons** (`lumen-icons`): iconos de interfaz (los de marca viven en `src/app/ui/icons.ts`)

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # dist/client + dist/ssr
```

Las URLs se mantienen idénticas a las de Next (`/pages/about`, `/pages/services/facial`, …).
El contenido está separado de los componentes en `src/app/data`.
