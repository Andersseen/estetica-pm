# Estética Paloma Molero

[![CI](https://github.com/Andersseen/estetica-pm/actions/workflows/ci.yml/badge.svg)](https://github.com/Andersseen/estetica-pm/actions/workflows/ci.yml)

Website of a beauty salon in Madrid, with a small admin panel where the owner edits the price list. The site is in Spanish; the code is in English.

Built with [Analog.js](https://analogjs.org) and Angular 22, content managed with [ForgeCMS](https://forgecms.dev), and hosted on Cloudflare Workers + D1.

## Stack

| Area | Tools |
| --- | --- |
| Framework | Analog.js (file-based routing, SSR and prerendering with Nitro), Angular 22 |
| UI | [Volt UI](https://voltui.dev), Tailwind CSS 4, [Angular Movement](https://angular-movement.andersseen.dev), [Lumen Icons](https://lumen-icons.andersseen.dev) |
| Content | ForgeCMS on Cloudflare D1 |
| Hosting | Cloudflare Workers with Static Assets |
| Quality | ESLint, `ngc` and `tsc` type checks, Vitest, Playwright, GitHub Actions |

## Getting started

Requirements: Node 22 (see `.nvmrc`) and pnpm.

```bash
pnpm install
pnpm dev
```

The app runs at http://localhost:5173. `pnpm dev` uses an in-memory database with sample prices, so **changes are lost on restart**.

To run the real build with a local D1, create `.dev.vars` (git-ignored):

```
AUTH_SECRET=<openssl rand -base64 48>
SETUP_TOKEN=<another random value>
```

```bash
pnpm build && pnpm preview
```

It runs at http://localhost:8787.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` | Production build into `dist/analog` |
| `pnpm preview` | Serve the build with `wrangler dev` |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Type check, including Angular templates |
| `pnpm test` / `pnpm test:ci` | Unit tests (watch / single run) |
| `pnpm e2e` | Playwright tests against the build (run `pnpm build` first) |
| `pnpm deploy:pre` / `pnpm deploy:pro` | Manual deploy to preview / production |

## Project structure

```
src/app/pages     File-based routes (URLs kept from the previous Next.js site)
src/app/ui        Components
src/app/data      Static content
src/app/admin     Admin panel
src/server/forge  CMS collections and runtime
src/server/routes API routes
e2e               Playwright tests
```

## Architecture

Every page is prerendered except `/pages/price`, which is rendered on each visit from D1. Static files are served without running the Worker; it only runs for the price page, `/admin`, `/api/*` and unknown URLs.

Prices are edited at `/admin`. Client accounts are created in `/admin/users` with the `editor` role. Image uploads are not supported yet (that would need R2).

### Plan and limits

It runs on the Workers Paid plan. Server-rendering `/pages/price` measured 43–277 ms of CPU per request, well over the 10 ms of the Free plan. The paid plan includes 30 million CPU milliseconds a month (shared by every Worker in the account), roughly 100,000 price page renders at the worst measured cost.

## Environments and CI/CD

| Environment | Trigger | Worker | D1 database |
| --- | --- | --- | --- |
| Preview | every pull request (`pr-<number>-estetica-pm-pre.<subdomain>.workers.dev`) | `estetica-pm-pre` | `estetica-pm-pre` |
| Production | every push to `main`, or a manual run of the CI workflow | `estetica-pm` | `estetica-pm` |

GitHub Actions runs lint, type check, unit tests, build and end-to-end tests. Only a build that passed them is deployed, followed by a smoke test. All pull requests share the preview database; production is never touched from a PR.

## First-time Cloudflare setup

1. Log in and create both databases, then copy each `database_id` into `wrangler.jsonc`.

   ```bash
   pnpm exec wrangler login
   pnpm exec wrangler d1 create estetica-pm
   pnpm exec wrangler d1 create estetica-pm-pre
   ```

2. Deploy each Worker once (PR versions require it to exist) and set its secrets, with different values per environment.

   ```bash
   pnpm build
   pnpm deploy:pre
   pnpm deploy:pro
   pnpm exec wrangler secret put AUTH_SECRET --env preview
   pnpm exec wrangler secret put SETUP_TOKEN --env preview
   pnpm exec wrangler secret put AUTH_SECRET --env=""
   pnpm exec wrangler secret put SETUP_TOKEN --env=""
   ```

3. Create the administrator of each environment (this also loads the initial prices):

   ```bash
   curl -X POST https://<domain>/api/bootstrap-admin \
     -H 'content-type: application/json' -H 'x-setup-token: <SETUP_TOKEN>' \
     -d '{"email":"<email>","password":"<long password>"}'
   ```

4. In the GitHub repository settings:
   - Actions secrets: `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` (*Edit Cloudflare Workers* template plus *D1 Edit*).
   - Actions variables: `CLOUDFLARE_DEPLOY` = `true`. Without it, CI tests but does not deploy.
   - Protect `main` and require the CI checks.

### Custom domain

The domain's DNS has to be on Cloudflare. Add it to the `estetica-pm` Worker (*Settings → Domains & Routes*) and set the `PRODUCTION_URL` variable.

### Backups

Before any schema change:

```bash
pnpm exec wrangler d1 export estetica-pm --remote --output backup.sql
```

## SEO

Titles, descriptions and the public address live in `src/app/data/seo.ts`. From there come the canonical and Open Graph tags, the schema.org data (`BeautySalon`, breadcrumbs, services) and `/sitemap.xml`. A new page needs an entry there; anything without one is marked `noindex`.

The public address is `https://www.palomamolero.com` (also written in `public/robots.txt`). Public pages on the production Worker can be crawled and keep that canonical domain. The preview Worker and its version URLs send `X-Robots-Tag: noindex`.

## Legal pages

`/pages/legal-notice`, `/pages/privacy` and `/pages/cookies`, linked from the footer. **They are a draft and need legal review before the site goes live.**

- Missing owner data is defined in `src/app/data/legal.ts` and shown highlighted on the pages.
- The contact map loads only on request, so the site needs no cookie banner. Adding analytics, ads or another embed changes that: update the cookie policy and ask for consent.

## Assets and rights

This is a client project: the content, images and brand belong to Estética Paloma Molero. See [ASSET-LICENSES.md](ASSET-LICENSES.md) for image provenance.
