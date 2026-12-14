import { UsersCollectionAuthAdapter } from '@forge-cms/auth';
import { D1DatabaseAdapter, type D1Database } from '@forge-cms/cloudflare';
import { InMemoryDatabaseAdapter } from '@forge-cms/db';
import { DatabaseAuthThrottle, ForgeCmsRuntime } from '@forge-cms/runtime';
import { InMemoryStorageAdapter } from '@forge-cms/storage';
import type { H3Event } from 'h3';
import { collections } from './collections';
import { seedPrices } from './seed';

export interface ServerEnv {
  /** Cloudflare D1. */
  DB?: D1Database;
  /** At least 32 bytes; signs sessions. */
  AUTH_SECRET?: string;
  /** One-time password to create the first administrator. */
  SETUP_TOKEN?: string;
}

export type ServerRuntime = ForgeCmsRuntime<ServerEnv>;

interface Server {
  runtime: ServerRuntime;
  throttle: DatabaseAuthThrottle;
}

let server: Promise<Server> | undefined;

/** On Cloudflare the configuration arrives with each request; `pnpm dev` has no bindings. */
export function serverEnv(event: H3Event): ServerEnv {
  // When page SSR calls its `load` function internally, that event carries no
  // `context.cloudflare`; Nitro leaves the same bindings in `globalThis.__env__`.
  const bindings = (event.context['cloudflare']?.env ??
    (globalThis as { __env__?: unknown }).__env__) as ServerEnv | undefined;
  return bindings ?? { SETUP_TOKEN: process.env['SETUP_TOKEN'] };
}

/** Built on the first request: Workers does not allow I/O at module load. */
export function getServer(event: H3Event): Promise<Server> {
  server ??= build(serverEnv(event)).catch((error: unknown) => {
    server = undefined;
    throw error;
  });
  return server;
}

export async function getRuntime(event: H3Event): Promise<ServerRuntime> {
  return (await getServer(event)).runtime;
}

async function build(env: ServerEnv): Promise<Server> {
  const dev = import.meta.dev === true;

  // Never fall back to memory outside development: client changes would be lost silently.
  if (!dev && !env.DB) throw new Error('Missing D1 binding "DB"');

  const database = env.DB ? new D1DatabaseAdapter() : new InMemoryDatabaseAdapter();
  const auth = new UsersCollectionAuthAdapter({ devMode: dev }).init({
    ...env,
    userDatabase: database,
  });

  const runtime = new ForgeCmsRuntime<ServerEnv>({
    collections,
    // No collection accepts files yet, so storage is unused.
    // Switch to R2 when adding images.
    adapters: { database, auth, storage: new InMemoryStorageAdapter() },
    env,
  });
  runtime.init();
  await runtime.syncSchema();

  const throttle = new DatabaseAuthThrottle({ database });
  await throttle.syncSchema();

  // In development the in-memory database starts empty on every run.
  if (dev) await seedPrices(runtime);

  return { runtime, throttle };
}
