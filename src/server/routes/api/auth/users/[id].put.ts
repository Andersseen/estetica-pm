import { UserMutationError, type CreateUserInput } from '@forge-cms/auth';
import { createError, defineEventHandler } from 'h3';
import {
  optionalRole,
  optionalString,
  readJson,
  requireAdmin,
  routeParam,
} from '../../../../forge/http';

export default defineEventHandler(async (event) => {
  const auth = await requireAdmin(event);
  const body = await readJson(event);
  const email = optionalString(body, 'email');
  const password = optionalString(body, 'password');
  const name = optionalString(body, 'name');
  const role = optionalRole(body);
  const input: Partial<CreateUserInput> = {
    ...(email !== undefined && { email }),
    ...(password !== undefined && { password }),
    ...(name !== undefined && { name }),
    ...(role !== undefined && { role }),
  };

  try {
    const user = await auth.updateUser(routeParam(event, 'id'), input);
    if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' });
    return { data: user };
  } catch (error) {
    if (error instanceof UserMutationError) {
      const statusCode = error.reason === 'last-admin' ? 409 : 400;
      throw createError({ statusCode, statusMessage: error.message });
    }
    throw error;
  }
});
