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
  await expect(page.locator('#energyText')).toHaveText('100%');
  await page.getByRole('button', { name: /Dance/ }).click();
  await expect(page.locator('#energyText')).toHaveText('95%');

  const flowerProbe = await page.locator('.svg-flower').first().evaluate(f => {
    const r = f.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const hit = document.elementFromPoint(x, y);
    return {rect:{x:r.x,y:r.y,w:r.width,h:r.height},pointer:getComputedStyle(f).pointerEvents,hit:hit?.outerHTML?.slice(0,300),targetIsFlower:!!hit?.closest?.('.svg-flower')};
  });
  console.log('FLOWER_PROBE', JSON.stringify(flowerProbe));
  await page.locator('.svg-flower').first().click();
  console.log('FLOWER_HANDLER_DEBUG', JSON.stringify(await page.evaluate(() => window.__nebulaFlowerDebug)));
  await expect(page.locator('#bloomCount')).toHaveText('1');
  await page.locator('.svg-flower').first().click();
  await expect(page.locator('#bloomCount')).toHaveText('1');

  await page.locator('#cycleBtn').click();
  await expect(page.locator('#timeLabel')).toHaveText('Soft sunset');
  await page.locator('#cycleBtn').click();
  await expect(page.locator('#timeLabel')).toHaveText('Starlit night');

  await page.locator('#catchBtn').click();
  await page.locator('#startGame').click();
  await expect(page.locator('.target-star').first()).toBeVisible({ timeout: 5000 });
  await page.locator('#endGame').click();

  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('nebula-starfall-save')).bloom)).toBe(1);
  expect(errors).toEqual([]);
});

test('saved progress survives reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.svg-flower').nth(1).click();
  await page.reload();
  await expect(page.locator('#bloomCount')).toHaveText('1');
  await expect(page.locator('.svg-flower').nth(1)).toHaveClass(/picked/);
});
