import AxeBuilder from '@axe-core/playwright';
import { expect, test as base, type Page } from '@playwright/test';
import { fabrics } from '../lib/catalogue';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const route = (path: string) => `${prefix}${path}`;
const checkTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const topPages = [
  ['/', 'Woven for possibilities.'],
  ['/products/', 'Fabric catalogue'],
  ['/about/', 'Fabric sourcing with the garment in mind'],
  ['/manufacturing/', 'From yarn to finished fabric'],
  ['/contact/', 'Tell us what you’re sourcing'],
] as const;
const productPages = fabrics.map(({ slug, name }) => [`/products/${slug}/`, name] as const);
const allPages = [...topPages, ...productPages];
const widths = [320, 375, 768, 1024, 1440];

const test = base.extend<{ consoleCheck: void }>({
  consoleCheck: [async ({ page }, use) => {
    const unexpected: string[] = [];
    page.on('pageerror', (error) => unexpected.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !message.text().includes('server responded with a status of 404')) {
        unexpected.push(message.text());
      }
    });
    await use();
    expect(unexpected).toEqual([]);
  }, { auto: true }],
});

async function axe(page: Page) {
  const result = await new AxeBuilder({ page }).withTags(checkTags).analyze();
  expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
}

for (const [path, heading] of allPages) {
  test(`direct navigation and axe scan · ${path}`, async ({ page }) => {
    const response = await page.goto(route(path));
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: heading, level: 1, exact: true })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    if (path.startsWith('/products/') && path !== '/products/') {
      await expect(page.getByRole('heading', { name: 'Illustrative specifications' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Related fabrics' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Start a demo enquiry' })).toHaveAttribute('href', route(`/contact/?fabric=${path.split('/')[2]}`));
    }
    await axe(page);
  });
}

for (const width of widths) {
  test(`the full site reflows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [path] of [...allPages, ['/missing-page/']]) {
      await page.goto(route(path));
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `horizontal overflow on ${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('desktop navigation connects the homepage, catalogue, product and enquiry', async ({ page }) => {
  await page.goto(route('/'));
  await page.getByRole('link', { name: 'Explore fabrics' }).click();
  await expect(page).toHaveURL(new RegExp(`${route('/products/')}$`));
  await page.getByRole('link', { name: 'Cotton Poplin', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Cotton Poplin' })).toBeVisible();
  await page.getByRole('link', { name: 'Start a demo enquiry' }).click();
  await expect(page.getByLabel('Selected fabric')).toHaveValue('cotton-poplin');
  await expect(page).toHaveURL(new RegExp(`${route('/contact/')}\\?fabric=cotton-poplin$`));
});

test('mobile keyboard navigation, skip link, focus and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(route('/'));
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  const focusOutline = await skip.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(focusOutline).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const menu = page.locator('button[aria-controls="site-navigation"]');
  await expect(menu).toHaveAccessibleName('Menu');
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toHaveAccessibleName('Close');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await axe(page);
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'Manufacturing' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: 'From yarn to finished fabric' })).toBeVisible();
  await expect(nav).toBeHidden();
  const duration = await page.evaluate(() => getComputedStyle(document.querySelector('.menu-button')!).transitionDuration);
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.00001);
});

test('category filters and case-insensitive search combine, clear and recover', async ({ page }) => {
  await page.goto(route('/products/'));
  const count = page.getByRole('status');
  await expect(count).toHaveText('12 fabrics');
  for (const name of ['Cotton', 'Polyester', 'Viscose & Rayon', 'Blended Fabrics']) {
    const filter = page.getByRole('button', { name, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(count).toHaveText('3 fabrics');
  }
  await page.getByRole('button', { name: 'Polyester', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search fabrics' }).fill(' SaTiN ');
  await expect(count).toHaveText('1 fabric');
  await expect(page.getByRole('link', { name: 'Polyester Satin', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Cotton', exact: true }).click();
  await expect(count).toHaveText('0 fabrics');
  await expect(page.getByRole('heading', { name: 'No fabrics match your search' })).toBeVisible();
  await axe(page);
  await page.getByRole('button', { name: 'Show all fabrics' }).click();
  await expect(count).toHaveText('12 fabrics');
  await page.getByRole('searchbox').fill('voile');
  await expect(count).toHaveText('1 fabric');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(count).toHaveText('12 fabrics');
  await expect(page.getByRole('searchbox')).toHaveValue('');
});

test('homepage category links set a safe initial category', async ({ page }) => {
  await page.goto(route('/'));
  await page.getByRole('link', { name: /^Viscose & Rayon/ }).click();
  await expect(page.getByRole('button', { name: 'Viscose & Rayon' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toHaveText('3 fabrics');
  await page.goto(route('/products/?category=unknown'));
  await expect(page.getByRole('status')).toHaveText('12 fabrics');
});

test('unknown fabric links show a usable, unselected form', async ({ page }) => {
  await page.goto(route('/contact/?fabric=%3Cscript%3Eunknown%3C%2Fscript%3E'));
  await expect(page.getByText('This fabric link is unavailable. Choose a fabric below.')).toBeVisible();
  await expect(page.getByLabel('Selected fabric')).toHaveValue('');
  await expect(page.getByText('<script>unknown</script>')).toHaveCount(0);
  await page.getByLabel('Selected fabric').selectOption('cotton-voile');
  await expect(page.getByLabel('Selected fabric')).toHaveValue('cotton-voile');
});

test('form requires valid contact details, a known fabric and positive quantity', async ({ page }) => {
  await page.goto(route('/contact/'));
  const submit = page.getByRole('button', { name: 'Simulate enquiry' });
  await submit.click();
  await expect(page.locator('form').getByRole('alert')).toHaveText('Check the 6 highlighted fields below.');
  await expect(page.getByLabel('Contact person')).toBeFocused();
  await expect(page.getByLabel('Contact person')).toHaveAccessibleDescription('Enter a contact person.');
  await page.getByLabel('Business email').fill('invalid');
  await page.getByLabel(/Phone/).fill('+12a');
  await page.getByLabel('Required quantity (m)').fill('-2');
  await submit.click();
  await expect(page.getByLabel('Business email')).toHaveAccessibleDescription('Enter a valid business email address.');
  await expect(page.getByLabel(/Phone/)).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Required quantity (m)')).toHaveAccessibleDescription('Enter a quantity greater than zero.');
  await axe(page);
});

test('form and WhatsApp simulations never transmit or persist personal input', async ({ page, context, baseURL }) => {
  await page.goto(route('/contact/?fabric=polyester-satin'));
  await page.waitForLoadState('networkidle');
  const requests: string[] = [];
  context.on('request', (request) => {
    // Chromium can request the static tab icon after the page becomes idle.
    if (request.method() === 'GET' && request.url() === `${baseURL}${route('/favicon.svg')}` && request.postData() === null) return;
    requests.push(`${request.method()} ${request.url()}`);
  });
  await page.getByRole('button', { name: 'WhatsApp demo' }).click();
  await expect(page.getByText('Simulated WhatsApp conversation')).toBeVisible();
  await expect(page.getByRole('button', { name: 'WhatsApp demo' })).toHaveAttribute('aria-expanded', 'true');
  await page.getByLabel('Contact person').fill('Sample Reviewer');
  await page.getByLabel('Company name').fill('Sample Design Studio');
  await page.getByLabel('Business email').fill('reviewer@example.test');
  await page.getByLabel(/Phone/).fill('+1 (202) 555-0101');
  await expect(page.getByLabel('Selected fabric')).toHaveValue('polyester-satin');
  await page.getByLabel('Required quantity (m)').fill('125.5');
  await page.getByLabel('Requirements').fill('Sample brief for a capsule collection.');
  await page.getByRole('button', { name: 'Simulate enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Demo enquiry complete' })).toBeFocused();
  await expect(page.getByText('Your entries were cleared. No message was sent or saved.')).toBeVisible();
  await expect(page).toHaveURL(new RegExp(`${route('/contact/')}\\?fabric=polyester-satin$`));
  await axe(page);
  await page.getByRole('button', { name: 'Start another demo' }).click();
  await expect(page.getByLabel('Contact person')).toHaveValue('');
  await expect(page.getByLabel('Business email')).toHaveValue('');
  await expect(page.getByLabel(/Phone/)).toHaveValue('');
  await expect(page.getByLabel('Requirements')).toHaveValue('');
  expect(context.pages()).toHaveLength(1);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(async () => ({ local: localStorage.length, session: sessionStorage.length, db: await indexedDB.databases() }))).toEqual({ local: 0, session: 0, db: [] });
  expect(requests).toEqual([]);
});

test('local responsive images, fonts, favicon, notices and mount are intact', async ({ page, request, baseURL }) => {
  const responses: string[] = [];
  const bad: string[] = [];
  page.on('response', (response) => {
    const url = new URL(response.url());
    if (response.status() >= 400 || !url.pathname.startsWith(`${prefix}/`) || url.origin !== baseURL) bad.push(response.url());
    responses.push(url.pathname);
  });
  await page.goto(route('/'));
  await page.evaluate(() => document.fonts.ready);
  const hero = page.getByRole('img', { name: 'Textile rolls in sand, brown and forest green' });
  await expect(hero).toBeVisible();
  expect(await hero.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(hero).toHaveAttribute('sizes', '(max-width: 767px) 100vw, 55vw');
  await expect(hero).toHaveAttribute('srcset', /hero-480\.webp.*hero-1100\.webp/);
  expect(responses.filter((path) => path.endsWith('.woff2')).length).toBeGreaterThanOrEqual(2);
  expect(responses.some((path) => path.endsWith('.css'))).toBe(true);
  for (const path of ['/favicon.svg', '/robots.txt', '/licenses/manrope-OFL.txt', '/licenses/dm-sans-OFL.txt', '/licenses/next.txt']) {
    expect((await request.get(route(path))).status(), path).toBe(200);
  }
  if (prefix) {
    expect((await request.get('/products/')).status()).toBe(404);
    const redirect = await request.get(prefix, { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    expect(redirect.headers().location).toBe(`${prefix}/`);
  }
  expect(bad).toEqual([]);
});

test('custom missing-page response preserves recovery links and noindex', async ({ page }) => {
  const response = await page.goto(route('/products/unknown-weave/'));
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
  await axe(page);
  await page.getByRole('link', { name: 'Browse fabrics' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Fabric catalogue' })).toBeVisible();
});
