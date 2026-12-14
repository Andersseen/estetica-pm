import { handleCreate } from '@forge-cms/runtime';
import { defineEventHandler } from 'h3';
import { apiContext } from '../../../forge/http';
import { getRuntime } from '../../../forge/runtime';

export default defineEventHandler(async (event) => {
  const runtime = await getRuntime(event);
  return handleCreate(apiContext(event, 'collection'), { runtime, allowedRoles: ['admin', 'editor'] });
});
