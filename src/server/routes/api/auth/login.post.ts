import { handleLogin } from '@forge-cms/runtime';
import { defineEventHandler, getRequestHeader, getRequestIP } from 'h3';
import { apiContext, sessionCookie } from '../../../forge/http';
import { getServer } from '../../../forge/runtime';

export default defineEventHandler(async (event) => {
  const { runtime, throttle } = await getServer(event);
  const client = getRequestHeader(event, 'cf-connecting-ip') ?? getRequestIP(event) ?? 'unknown';
  return handleLogin(apiContext(event), {
    runtime,
    cookie: sessionCookie,
    throttle: throttle.forClient(client),
  });
});
