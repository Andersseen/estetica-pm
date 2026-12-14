# Estética Paloma Molero

Web de Paloma Molero, migrada de Next.js (monorepo Nx) a **Analog.js** con Angular 22.

- **Analog.js** (rutas por fichero en `src/app/pages`, SSR/prerender con Nitro)
- **Tailwind CSS 4**
- **Volt UI** (`@voltui/components`): botones, navegación, drawer móvil, migas de pan, badge, cards, switch de tema, separador. Skills y servidor MCP instalados con `npx @voltui/agent claude`. La paleta propia redefine sus tokens en `src/styles.css`
- Tipografías autoalojadas: Cormorant Garamond (títulos) e Inter (texto)
- **Angular Movement** (`angular-movement`): animaciones de aparición escalonadas y al entrar en vista
- **View Transitions** nativas del router de Angular para el cambio de página (CSS en `src/styles.css`)
- **Lumen Icons** (`lumen-icons`): iconos de interfaz (los de marca viven en `src/app/ui/icons.ts`)

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # dist/client + dist/ssr
```

Las URLs se mantienen idénticas a las de Next (`/pages/about`, `/pages/services/facial`, …).
El contenido está separado de los componentes en `src/app/data`.
