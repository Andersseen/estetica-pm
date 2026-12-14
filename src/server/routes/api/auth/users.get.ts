import { defineEventHandler } from 'h3';
import { requireAdmin } from '../../../forge/http';

export default defineEventHandler(async (event) => {
  const auth = await requireAdmin(event);
  return { data: await auth.listUsers() };
});
