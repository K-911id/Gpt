const { test, expect } = require('@playwright/test');

test('Starfall companion, quests and minigame work without browser errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/NEBULA 0.7/);
  await expect(page.locator('#mochiActor')).toBeVisible();
  await expect.poll(() => page.locator('#mochiActor img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('.svg-flower')).toHaveCount(3);
  await expect(page.locator('#energyText')).toHaveText('82%');

  await page.getByRole('button', { name: /Rest/ }).click();
  await expect(page.locator('#energyText')).toHaveText('100%');
  await page.getByRole('button', { name: /Dance/ }).click();
  await expect(page.locator('#energyText')).toHaveText('95%');

  for (let i = 0; i < 3; i++) await page.locator('.flower-hit-target').nth(i).click();
  await expect(page.locator('#bloomQuestCount')).toHaveText('3/3');
  await page.locator('#claimBloom').click();
  await expect(page.locator('#dust')).toHaveText('12');
  await expect(page.locator('#claimBloom')).toBeDisabled();

  await page.locator('#cycleBtn').click();
  await expect(page.locator('#timeLabel')).toHaveText('Soft sunset');
  await page.locator('#cycleBtn').click();
  await expect(page.locator('#timeLabel')).toHaveText('Starlit night');

  await page.locator('#catchBtn').click();
  await page.locator('#startGame').click();
  for (let i = 0; i < 10; i++) {
    const star = page.locator('.target-star').first();
    await star.waitFor({ state: 'visible', timeout: 5000 });
    await star.evaluate(el => el.click());
  }
  await expect(page.locator('#starQuestCount')).toHaveText('10/10');
  await page.locator('#claimStars').click();
  await expect(page.locator('#dust')).toHaveText('42');
  await page.locator('#endGame').click();
  await page.locator('#unlockBtn').click();
  await expect(page.locator('#buildingStatus')).toHaveText('The stars have a home again');

  await expect.poll(() => page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('nebula-starfall-save'));
    return [s.bloom, s.starsCaught, s.unlocked, s.questRewards.length];
  })).toEqual([3, 10, true, 2]);
  expect(errors).toEqual([]);
});

test('saved progress survives reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.flower-hit-target').nth(1).click();
  await page.reload();
  await expect(page.locator('#bloomCount')).toHaveText('1');
  await expect(page.locator('.svg-flower').nth(1)).toHaveClass(/picked/);
});
