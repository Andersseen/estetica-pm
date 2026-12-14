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
pnpm build    # dist/analog/public (Cloudflare Pages)
pnpm preview  # el build real en local, con D1 (necesita .dev.vars)
```

Las URLs se mantienen idénticas a las de Next (`/pages/about`, `/pages/services/facial`, …).
El contenido está separado de los componentes en `src/app/data`.

## Panel de administración (ForgeCMS)

Los precios se editan en `/admin` con [ForgeCMS](https://forgecms.dev/). El resto del contenido sigue en `src/app/data`.

- Todas las páginas se prerenderizan salvo `/pages/price`, que se renderiza en cada visita leyendo la base de datos.
- Servidor: `src/server/forge` (colecciones, runtime) y `src/server/routes/api`. Panel: `src/app/admin`.
- `pnpm dev` usa una base en memoria con los precios de ejemplo: **los cambios se pierden al reiniciar**.
- El primer administrador se crea con `POST /api/bootstrap-admin` (en `pnpm dev` no pide token).
- Todavía no hay subida de imágenes. Para añadirla hará falta R2.

### Probar el build en local

Crea `.dev.vars` (ignorado por git):

```
AUTH_SECRET=<openssl rand -base64 48>
SETUP_TOKEN=<otro valor aleatorio>
```

`pnpm build && pnpm preview` arranca en http://localhost:8788.

### Desplegar en Cloudflare Pages

```bash
pnpm exec wrangler d1 create estetica-pm        # copia el database_id a wrangler.toml
pnpm exec wrangler pages project create estetica-pm --production-branch=main
pnpm exec wrangler pages secret put AUTH_SECRET --project-name=estetica-pm
pnpm exec wrangler pages secret put SETUP_TOKEN --project-name=estetica-pm
pnpm build && pnpm exec wrangler pages deploy
```

Después, una sola vez, crea el administrador (carga también los precios iniciales):

```bash
curl -X POST https://<dominio>/api/bootstrap-admin \
  -H 'content-type: application/json' -H 'x-setup-token: <SETUP_TOKEN>' \
  -d '{"email":"<correo>","password":"<contraseña larga>"}'
```

Las cuentas del cliente se crean en `/admin/users` con el rol `editor`.

Antes de cada cambio de esquema, copia de seguridad: `pnpm exec wrangler d1 export estetica-pm --remote --output backup.sql`.
