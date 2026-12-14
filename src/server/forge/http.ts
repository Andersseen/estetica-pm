import type { ApiContext } from '@forge-cms/api';
import type { UsersCollectionAuthAdapter } from '@forge-cms/auth';
import { assertCsrfSafe, CsrfError, isForgeError, readBoundedJsonObject } from '@forge-cms/runtime';
import {
  createError,
  getRequestHeaders,
  getRequestURL,
  getRouterParam,
  toWebRequest,
  type H3Event,
} from 'h3';
import { getRuntime, serverEnv } from './runtime';

/** `Secure` on every deployed build; `pnpm dev` is served over HTTP. */
export const sessionCookie = { secure: import.meta.dev !== true };

export function routeParam(event: H3Event, name: string): string {
  const raw = getRouterParam(event, name) ?? '';
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/** The context ForgeCMS handlers receive. */
export function apiContext(event: H3Event, ...params: string[]): ApiContext {
  return {
    request: toWebRequest(event),
    params: Object.fromEntries(params.map((name) => [name, routeParam(event, name)])),
    env: serverEnv(event),
  };
}

/** Headers only, to authenticate without consuming the request body. */
function headersOnlyRequest(event: H3Event): Request {
  const headers = new Headers();
  for (const [key, value] of Object.entries(getRequestHeaders(event))) {
    if (value !== undefined) headers.set(key, value);
  }
  return new Request(getRequestURL(event), { method: event.method, headers });
}

/** Checks CSRF and that the caller is an administrator. */
export async function requireAdmin(event: H3Event): Promise<UsersCollectionAuthAdapter> {
  const runtime = await getRuntime(event);
  const auth = runtime.adapters.auth as UsersCollectionAuthAdapter;
  const request = headersOnlyRequest(event);

  try {
    assertCsrfSafe(request);
    await auth.requireRole(request, 'admin');
  } catch (error) {
    if (error instanceof CsrfError) {
      throw createError({ statusCode: 403, statusMessage: 'Cross-site request rejected' });
    }
    const forbidden = error instanceof Error && error.message === 'Forbidden';
    throw createError({ statusCode: forbidden ? 403 : 401 });
  }
  return auth;
}

/** Size-limited JSON body. */
export async function readJson(event: H3Event): Promise<Record<string, unknown>> {
  try {
    return await readBoundedJsonObject(toWebRequest(event));
  } catch (error) {
    if (isForgeError(error)) {
      throw createError({ statusCode: error.status, statusMessage: error.message });
    }
    throw error;
  }
}

export function optionalString(body: Record<string, unknown>, key: string): string | undefined {
  const value = body[key];
  if (value === undefined) return undefined;
  if (typeof value !== 'string') {
    throw createError({ statusCode: 400, statusMessage: `Invalid ${key}` });
  }
  return value;
}

const ROLES = ['admin', 'editor', 'viewer'] as const;

export function optionalRole(body: Record<string, unknown>): (typeof ROLES)[number] | undefined {
  if (body['role'] === undefined) return undefined;
  const role = ROLES.find((known) => known === body['role']);
  if (!role) throw createError({ statusCode: 400, statusMessage: 'Invalid role' });
  return role;
}
