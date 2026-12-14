import { buildSessionCookie, type UsersCollectionAuthAdapter } from '@forge-cms/auth';
import { createError, defineEventHandler, getRequestHeader, setResponseHeader } from 'h3';
import { optionalString, readJson, sessionCookie } from '../../forge/http';
import { getRuntime, serverEnv } from '../../forge/runtime';
import { seedPrices } from '../../forge/seed';

/**
 * Puesta en marcha, una sola vez: crea el primer usuario (siempre administrador) y carga los
 * precios. Fuera de desarrollo exige `SETUP_TOKEN`, para que nadie se adelante tras desplegar.
 */
export default defineEventHandler(async (event) => {
  const token = serverEnv(event).SETUP_TOKEN;
  if (import.meta.dev !== true && (!token || getRequestHeader(event, 'x-setup-token') !== token)) {
    throw createError({ statusCode: 403 });
  }

  const runtime = await getRuntime(event);
  const auth = runtime.adapters.auth as UsersCollectionAuthAdapter;
  if ((await auth.listUsers()).length > 0) {
    throw createError({ statusCode: 409, statusMessage: 'Already initialized' });
  }

  const body = await readJson(event);
  const email = optionalString(body, 'email');
  const password = optionalString(body, 'password');
  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Missing email or password' });
  }

  const created = await auth.createUser({ email, password });
  if (!created.ok) throw createError({ statusCode: 400, statusMessage: created.reason });
  await seedPrices(runtime);

  const login = await auth.login(email, password);
  if (login.ok) {
    setResponseHeader(event, 'set-cookie', buildSessionCookie(login.token, sessionCookie));
  }
  return { data: { user: created.user } };
});
