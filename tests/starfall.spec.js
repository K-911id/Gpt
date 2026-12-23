const { test, expect } = require('@playwright/test');

test('Starfall loads without browser errors and key controls work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/NEBULA 0.5/);
  await expect(page.locator('#character')).toBeVisible();
  await expect(page.locator('.svg-flower')).toHaveCount(3);
  await expect(page.locator('#energyText')).toHaveText('82%');

  await page.getByRole('button', { name: /Rest/ }).click();
  console.log('QA_STEP rest');
  await expect(page.locator('#energyText')).toHaveText('100%');
  await page.getByRole('button', { name: /Dance/ }).click();
  console.log('QA_STEP dance');
  await expect(page.locator('#energyText')).toHaveText('95%');

  await page.locator('.flower-hit-target').first().click();
  console.log('QA_STEP bloom-two');
  console.log('QA_STEP bloom-one');
  await expect(page.locator('#bloomCount')).toHaveText('1');
  await page.locator('.svg-flower').first().click();
  await expect(page.locator('#bloomCount')).toHaveText('1');

  await page.locator('#cycleBtn').click();
  console.log('QA_STEP cycle-one');
  await expect(page.locator('#timeLabel')).toHaveText('Soft sunset');
  await page.locator('#cycleBtn').click();
  await expect(page.locator('#timeLabel')).toHaveText('Starlit night');

  await page.locator('#catchBtn').click();
  console.log('QA_STEP catch-open');
  await page.locator('#startGame').click();
  console.log('QA_STEP catch-start');
  await expect(page.locator('.target-star').first()).toBeVisible({ timeout: 5000 });
  await page.locator('#endGame').click();

  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('nebula-starfall-save')).bloom)).toBe(1);
  expect(errors).toEqual([]);
});

test('saved progress survives reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.flower-hit-target').nth(1).click();
  await page.reload();
  await expect(page.locator('#bloomCount')).toHaveText('1');
  await expect(page.locator('.svg-flower').nth(1)).toHaveClass(/picked/);
});
