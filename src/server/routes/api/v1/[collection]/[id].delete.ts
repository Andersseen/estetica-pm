import { handleDelete } from '@forge-cms/runtime';
import { defineEventHandler } from 'h3';
import { apiContext } from '../../../../forge/http';
import { getRuntime } from '../../../../forge/runtime';

export default defineEventHandler(async (event) => {
  const runtime = await getRuntime(event);
  return handleDelete(apiContext(event, 'collection', 'id'), { runtime, allowedRoles: ['admin', 'editor'] });
});
