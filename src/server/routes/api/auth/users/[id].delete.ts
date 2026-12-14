import { UserMutationError } from '@forge-cms/auth';
import { createError, defineEventHandler } from 'h3';
import { requireAdmin, routeParam } from '../../../../forge/http';

export default defineEventHandler(async (event) => {
  const auth = await requireAdmin(event);
  try {
    await auth.deleteUser(routeParam(event, 'id'));
  } catch (error) {
    if (error instanceof UserMutationError) {
      throw createError({ statusCode: 409, statusMessage: error.message });
    }
    throw error;
  }
  return new Response(null, { status: 204 });
});
