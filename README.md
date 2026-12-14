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
pnpm build    # dist/analog (Cloudflare Workers)
pnpm preview  # el build real en local, con D1 (necesita .dev.vars)
pnpm lint && pnpm typecheck && pnpm test:ci
pnpm e2e      # Playwright contra el build (antes: pnpm build)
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

`pnpm build && pnpm preview` arranca en http://localhost:8787.

## Despliegue: Cloudflare Workers

Las páginas prerenderizadas y los ficheros estáticos los sirve Cloudflare sin ejecutar código. El Worker solo se ejecuta para `/pages/price`, `/admin`, `/api/*` y las direcciones que no existen. La configuración está en `wrangler.jsonc`.

| Entorno | Cuándo | Worker | Base D1 |
| --- | --- | --- | --- |
| Preproducción | cada pull request (`pr-<número>-estetica-pm-pre.<subdominio>.workers.dev`) | `estetica-pm-pre` | `estetica-pm-pre` |
| Producción | cada push a `main` | `estetica-pm` | `estetica-pm` |

Todos los pull requests comparten la base de preproducción. Producción no se toca desde un PR.

### Puesta en marcha (una sola vez)

1. Inicia sesión y crea las dos bases. Copia cada `database_id` a `wrangler.jsonc`.

   ```bash
   pnpm exec wrangler login
   pnpm exec wrangler d1 create estetica-pm
   pnpm exec wrangler d1 create estetica-pm-pre
   ```

2. Primer despliegue de cada Worker (las versiones de PR necesitan que ya exista) y sus secretos. Usa valores distintos en cada entorno (`openssl rand -base64 48`).

   ```bash
   pnpm build
   pnpm deploy:pre
   pnpm deploy:pro
   pnpm exec wrangler secret put AUTH_SECRET --env preview
   pnpm exec wrangler secret put SETUP_TOKEN --env preview
   pnpm exec wrangler secret put AUTH_SECRET --env=""
   pnpm exec wrangler secret put SETUP_TOKEN --env=""
   ```

3. Crea el administrador de cada entorno (carga también los precios iniciales):

   ```bash
   curl -X POST https://<dominio>/api/bootstrap-admin \
     -H 'content-type: application/json' -H 'x-setup-token: <SETUP_TOKEN>' \
     -d '{"email":"<correo>","password":"<contraseña larga>"}'
   ```

4. En GitHub (*Settings*):
   - *Secrets and variables → Actions → Secrets*: `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` (plantilla *Edit Cloudflare Workers*, con permiso *D1 Edit* añadido).
   - *Variables*: `CLOUDFLARE_DEPLOY` = `true`. Sin ella, CI prueba pero no despliega.
   - *Branches*: protege `main` y exige los dos checks de CI antes de fusionar.

Las cuentas del cliente se crean en `/admin/users` con el rol `editor`.

### Dominio propio

El DNS del dominio tiene que estar en Cloudflare. Añádelo al Worker `estetica-pm` (*Settings → Domains & Routes*) y define la variable `PRODUCTION_URL`. Hazlo cuando producción esté comprobada; hasta entonces la web actual sigue en Vercel.

### Copias de seguridad

Antes de cada cambio de esquema: `pnpm exec wrangler d1 export estetica-pm --remote --output backup.sql`.
