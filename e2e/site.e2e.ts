import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  '/',
  '/pages/about',
  '/pages/contact',
  '/pages/treatment',
  '/pages/price',
  '/pages/services/body',
  '/pages/services/bronceado',
  '/pages/services/facial',
  '/pages/services/laser',
  '/pages/services/manicura',
  '/pages/services/other',
];

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

// El mapa es de un tercero: las pruebas no dependen de que responda.
test.beforeEach(({ page }) => page.route('https://www.google.com/maps/**', (route) => route.fulfill({ body: '' })));

for (const path of PAGES) {
  test(`${path} renders without errors or broken images`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(path, { waitUntil: 'networkidle' });

    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page).toHaveTitle(/Paloma Molero/);
    const broken = await page.locator('img').evaluateAll((images) =>
      (images as HTMLImageElement[]).filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
    );
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('an unknown address answers 404 with a way back', async ({ page }) => {
  const response = await page.goto('/esto-no-existe');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible();
  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page).toHaveURL('/');
});

test('navigating inside the app reaches the price list', async ({ page, isMobile }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  if (isMobile) await page.getByRole('button', { name: /menú/i }).click();
  await page.getByRole('link', { name: 'Precios', exact: true }).first().click();

  await expect(page).toHaveURL('/pages/price');
  await expect(page.getByRole('heading', { level: 1, name: 'Precios' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'tratamientos faciales' })).toBeVisible();
});
