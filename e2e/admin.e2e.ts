import { expect, test } from '@playwright/test';
import { ADMIN } from './fixtures';

test('visitors cannot write prices or read users', async ({ request }) => {
  const write = await request.post('/api/v1/prices', { data: { title: 'Intruder', position: 99 } });
  expect([401, 403]).toContain(write.status());

  const users = await request.get('/api/auth/users');
  expect([401, 403]).toContain(users.status());
});

test('the panel asks visitors to sign in', async ({ page }) => {
  await page.goto('/admin');

  await expect(page).toHaveURL(/\/admin\/login/);
});

test('a price changed by an administrator reaches the public page', async ({ page, baseURL }) => {
  // Sign in through the real panel; make the change through the same API the panel uses.
  await page.goto('/admin/login');
  await page.locator('#forge-signin-email, input[type="email"]').fill(ADMIN.email);
  await page.locator('#forge-signin-password').fill(ADMIN.password);
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/\/admin\/collections\/prices/);

  const headers = { origin: baseURL! };
  const list = await page.request.get('/api/v1/prices?sort=position&limit=1');
  const [section] = (await list.json()).data;
  const treatments = [{ name: 'E2E treatment', price: '123 €', variant: false }];
  const update = await page.request.put(`/api/v1/prices/${section.id}`, { data: { treatments }, headers });
  expect(update.status()).toBe(200);

  await page.goto('/pages/price');
  await expect(page.getByText('E2E treatment')).toBeVisible();
  await expect(page.getByText('123 €')).toBeVisible();

  await page.request.put(`/api/v1/prices/${section.id}`, { data: { treatments: section.treatments }, headers });
});
