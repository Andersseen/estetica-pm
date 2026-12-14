import { handleLogout } from '@forge-cms/runtime';
import { defineEventHandler } from 'h3';
import { apiContext, sessionCookie } from '../../../forge/http';
import { getRuntime } from '../../../forge/runtime';

export default defineEventHandler(async (event) => {
  const runtime = await getRuntime(event);
  return handleLogout(apiContext(event), { runtime, cookie: sessionCookie });
});
