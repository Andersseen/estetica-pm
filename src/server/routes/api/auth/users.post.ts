import { authFailureResponse } from '@forge-cms/runtime';
import { createError, defineEventHandler } from 'h3';
import { optionalRole, optionalString, readJson, requireAdmin } from '../../../forge/http';

export default defineEventHandler(async (event) => {
  const auth = await requireAdmin(event);
  const body = await readJson(event);
  const email = optionalString(body, 'email');
  const password = optionalString(body, 'password');
  const name = optionalString(body, 'name');
  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Missing email or password' });
  }

  const result = await auth.createUser({
    email,
    password,
    ...(name !== undefined && { name }),
    role: optionalRole(body) ?? 'viewer',
  });
  return result.ok ? { data: result.user } : authFailureResponse(result.reason);
});
