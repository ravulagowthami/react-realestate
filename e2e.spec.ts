import { expect, test } from '@playwright/test';

test('home search, favourites and property details work', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173');
  await expect(page.getByRole('heading', { name: 'Find a place that moves you.' })).toBeVisible();
  await page.getByRole('button', { name: 'Rent', exact: true }).click();
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/\/properties\?purpose=rent/);
  await expect(page.getByText(/properties found/)).toBeVisible();

  await page.goto('http://127.0.0.1:5173/property/1');
  await expect(page.getByRole('heading', { name: 'Skyline Penthouse at Marina Crest', exact: true }).first()).toBeVisible();
  await expect(page.getByText('Estimated monthly payment')).toBeVisible();
  await page.getByRole('button', { name: 'Save property' }).click();
  await expect(page.getByRole('status')).toContainText('Saved');
});

test('dashboard and legacy route render', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/dashboard');
  await expect(page.getByRole('heading', { name: 'Good afternoon' })).toBeVisible();
  await page.goto('http://127.0.0.1:5173/agent-details.html?id=2');
  await expect(page).toHaveURL(/\/agent\/2/);
  await expect(page.getByRole('heading', { name: 'Maya Kapoor', exact: true }).first()).toBeVisible();
});

test('mobile navigation opens without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:5173');
  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await expect(page.getByRole('link', { name: 'Sell' })).toBeVisible();
  const sizes = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
  expect(sizes.scrollWidth).toBeLessThanOrEqual(sizes.clientWidth + 1);
});

test('motion system animates and respects reduced motion', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173');
  const hero = page.locator('.hero');
  await expect(page.locator('.hero-title')).toBeVisible();
  await expect(page.locator('.hero-title')).toHaveCSS('animation-name', 'hero-up');

  await hero.dispatchEvent('pointermove', { clientX: 100, clientY: 100 });
  await expect.poll(() => hero.evaluate((element) => element.style.getPropertyValue('--hero-x'))).not.toBe('');

  await page.evaluate(() => window.scrollTo(0, 900));
  await expect(page.locator('.navbar')).toHaveClass(/scrolled/);
  await expect(page.locator('.property-card').first()).toHaveClass(/is-visible/);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.hero-title')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.motion-reveal').first()).toHaveCSS('opacity', '1');
});