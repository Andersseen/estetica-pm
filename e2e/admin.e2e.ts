import { expect, test } from '@playwright/test';
import { ADMIN } from './fixtures';

test('visitors cannot write prices or read users', async ({ request }) => {
  const write = await request.post('/api/v1/tarifas', { data: { titulo: 'Intruso', orden: 99 } });
  expect([401, 403]).toContain(write.status());

  const users = await request.get('/api/auth/users');
  expect([401, 403]).toContain(users.status());
});

test('the panel asks visitors to sign in', async ({ page }) => {
  await page.goto('/admin');

  await expect(page).toHaveURL(/\/admin\/login/);
});

test('a price changed by an administrator reaches the public page', async ({ page, baseURL }) => {
  // El panel se usa de verdad para entrar; el cambio se hace por la API que él mismo usa.
  await page.goto('/admin/login');
  await page.locator('#forge-signin-email, input[type="email"]').fill(ADMIN.email);
  await page.locator('#forge-signin-password').fill(ADMIN.password);
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/\/admin\/collections\/tarifas/);

  const headers = { origin: baseURL! };
  const list = await page.request.get('/api/v1/tarifas?sort=orden&limit=1');
  const [section] = (await list.json()).data;
  const tratamientos = [{ nombre: 'Tratamiento e2e', precio: '123 €', variante: false }];
  const update = await page.request.put(`/api/v1/tarifas/${section.id}`, { data: { tratamientos }, headers });
  expect(update.status()).toBe(200);

  await page.goto('/pages/price');
  await expect(page.getByText('Tratamiento e2e')).toBeVisible();
  await expect(page.getByText('123 €')).toBeVisible();

  await page.request.put(`/api/v1/tarifas/${section.id}`, { data: { tratamientos: section.tratamientos }, headers });
});
