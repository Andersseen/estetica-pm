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
  /** Mínimo 32 bytes; firma las sesiones. */
  AUTH_SECRET?: string;
  /** Contraseña de un solo uso para crear el primer administrador. */
  SETUP_TOKEN?: string;
}

export type ServerRuntime = ForgeCmsRuntime<ServerEnv>;

interface Server {
  runtime: ServerRuntime;
  throttle: DatabaseAuthThrottle;
}

let server: Promise<Server> | undefined;

/** En Cloudflare la configuración llega en cada petición; en `pnpm dev` no hay bindings. */
export function serverEnv(event: H3Event): ServerEnv {
  // Cuando el SSR de una página llama por dentro a su función `load`, ese evento no trae
  // `context.cloudflare`; Nitro deja los mismos bindings en `globalThis.__env__`.
  const bindings = (event.context['cloudflare']?.env ??
    (globalThis as { __env__?: unknown }).__env__) as ServerEnv | undefined;
  return bindings ?? { SETUP_TOKEN: process.env['SETUP_TOKEN'] };
}

/** Se construye en la primera petición: Workers no permite I/O al cargar el módulo. */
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

  // Fuera de desarrollo nunca se cae a memoria: perderíamos los cambios del cliente sin avisar.
  if (!dev && !env.DB) throw new Error('Missing D1 binding "DB"');

  const database = env.DB ? new D1DatabaseAdapter() : new InMemoryDatabaseAdapter();
  const auth = new UsersCollectionAuthAdapter({ devMode: dev }).init({
    ...env,
    userDatabase: database,
  });

  const runtime = new ForgeCmsRuntime<ServerEnv>({
    collections,
    // Ninguna colección admite archivos todavía, así que el almacenamiento no se usa.
    // Al añadir imágenes habrá que cambiarlo por R2.
    adapters: { database, auth, storage: new InMemoryStorageAdapter() },
    env,
  });
  runtime.init();
  await runtime.syncSchema();

  const throttle = new DatabaseAuthThrottle({ database });
  await throttle.syncSchema();

  // En desarrollo la base en memoria empieza vacía en cada arranque.
  if (dev) await seedPrices(runtime);

  return { runtime, throttle };
}
