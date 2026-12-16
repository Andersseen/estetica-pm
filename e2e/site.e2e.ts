import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  '/',
  '/pages/about',
  '/pages/contact',
  '/pages/cookies',
  '/pages/legal-notice',
  '/pages/privacy',
  '/pages/treatment',
  '/pages/price',
  '/pages/services/body',
  '/pages/services/bronceado',
  '/pages/services/facial',
  '/pages/services/laser',
  '/pages/services/manicura',
  '/pages/services/other',
];

const SHARE_IMAGE = '/og-image.jpg';

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

// The map is third party: tests must not depend on it answering.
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

test('the header renders the existing vector mark', async ({ page }) => {
  await page.goto('/');
  const mark = page.locator('header app-logo use');

  await expect(mark).toHaveAttribute('href', '/brand/paloma-molero-mark.svg#paloma-mark');
  await expect.poll(() =>
    mark.evaluate((element) => (element as SVGUseElement).getBBox().width),
  ).toBeGreaterThan(0);
});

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

test('the footer links to the legal pages', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const legal = page.getByRole('navigation', { name: 'Información legal' });

  for (const [link, heading] of [
    ['Aviso legal', 'Aviso legal'],
    ['Privacidad', 'Política de privacidad'],
    ['Cookies', 'Política de cookies'],
  ] as const) {
    await legal.getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
});

test('nothing is requested from Google until the visitor loads the map', async ({ page }) => {
  const google: string[] = [];
  page.on('request', (request) => {
    if (/(^|\.)(google|googleapis|gstatic)\.com$/.test(new URL(request.url()).hostname)) google.push(request.url());
  });
  await page.goto('/pages/contact', { waitUntil: 'networkidle' });

  await expect(page.locator('iframe')).toHaveCount(0);
  expect(google).toEqual([]);

  await page.getByRole('button', { name: 'Cargar mapa' }).click();

  await expect(page.getByTitle('Mapa del centro')).toBeVisible();
  await expect.poll(() => google.length).toBeGreaterThan(0);
});

test('a shared treatment page carries its own metadata without running scripts', async ({ request }) => {
  const html = await (await request.get('/pages/services/facial')).text();

  expect(html).toContain('<title>Tratamientos faciales en Madrid | Paloma Molero</title>');
  expect(html).toContain('<link rel="canonical" href="https://www.palomamolero.com/pages/services/facial">');
  expect(html).toContain('property="og:image" content="https://www.palomamolero.com/og-image.jpg"');
  expect(html).toContain('"@type":"BeautySalon"');
});

test('metadata follows navigation inside the app', async ({ page, isMobile }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  if (isMobile) await page.getByRole('button', { name: /menú/i }).click();
  await page.getByRole('link', { name: 'Precios', exact: true }).first().click();

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.palomamolero.com/pages/price');
  await expect(page.locator('meta[property="og:url"]')).toHaveCount(1);
  await expect(page.locator('script#structured-data')).toHaveCount(1);
});

test('search engines get a sitemap, and nothing to index on unknown addresses', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.headers()['content-type']).toContain('xml');
  expect(await sitemap.text()).toContain('<loc>https://www.palomamolero.com/pages/price</loc>');
  expect(await (await request.get('/robots.txt')).text()).toContain('sitemap.xml');
  expect((await request.get(SHARE_IMAGE)).ok()).toBe(true);

  const missing = await (await request.get('/esto-no-existe')).text();
  expect(missing).toContain('content="noindex"');
  expect(missing).not.toContain('rel="canonical"');
});
