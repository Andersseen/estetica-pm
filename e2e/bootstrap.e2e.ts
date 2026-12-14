import { expect, test } from '@playwright/test';
import { ADMIN, SETUP_TOKEN } from './fixtures';

test('the first administrator needs the setup token and can only be created once', async ({ request }) => {
  const noToken = await request.post('/api/bootstrap-admin', { data: ADMIN });
  expect(noToken.status()).toBe(403);

  const headers = { 'x-setup-token': SETUP_TOKEN };
  const created = await request.post('/api/bootstrap-admin', { data: ADMIN, headers });
  expect(created.status()).toBe(200);

  const again = await request.post('/api/bootstrap-admin', { data: ADMIN, headers });
  expect(again.status()).toBe(409);
});
