import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const destination = resolve(process.env.VEYRA_SCREENSHOT_DIR || 'work/screenshots');
const shots = [
  ['home-desktop', '/', 1440, 1000],
  ['home-mobile', '/', 375, 812],
  ['catalogue-desktop', '/products/', 1440, 1000],
  ['catalogue-mobile', '/products/', 375, 812],
  ['fabric-detail', '/products/cotton-poplin/', 1440, 1000],
  ['manufacturing', '/manufacturing/', 1440, 1000],
  ['enquiry-form', '/contact/?fabric=cotton-poplin', 1440, 1000],
] as const;

for (const [name, path, width, height] of shots) {
  test(`capture ${name} @screenshots`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${prefix}${path}`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => {
        image.loading = 'eager';
        return image.decode();
      }));
    });
    if (name === 'enquiry-form') await expect(page.getByLabel('Selected fabric')).toHaveValue('cotton-poplin');
    await mkdir(destination, { recursive: true });
    await page.screenshot({ path: resolve(destination, `${name}.jpg`), type: 'jpeg', quality: 84, fullPage: true, animations: 'disabled' });
  });
}
