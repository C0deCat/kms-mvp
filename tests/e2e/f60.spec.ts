import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const saved = (page: Page) => page.locator('.kms-pagehead .kms-savestate--saved');
const image = (page: Page) => page.locator('[data-item="coast"]');
const card = (page: Page) => page.locator('[data-item="grappled"]');

async function openGm(page: Page) {
  await page.goto('/w/campaign/board/gm?scenario=owner');
  await expect(image(page).locator('img')).toBeVisible();
}

test('F-60 @firefox an editor sees the move and resize cursors, with 24 px handle targets', async ({
  page,
}) => {
  await openGm(page);
  await expect(image(page)).toHaveCSS('cursor', 'move');
  await expect(card(page)).toHaveCSS('cursor', 'move');
  await image(page).click();
  const cursors = await image(page).evaluate((item) =>
    ['nw', 'ne', 'sw', 'se'].map((corner) => {
      const handle = item.querySelector('.kms-bitem__handle--' + corner)!;
      const target = getComputedStyle(handle, '::before');
      return [getComputedStyle(handle).cursor, parseFloat(target.width), parseFloat(target.height)];
    }),
  );
  expect(cursors.map(([cursor]) => cursor)).toEqual([
    'nwse-resize',
    'nesw-resize',
    'nesw-resize',
    'nwse-resize',
  ]);
  for (const [, width, height] of cursors) {
    expect(width).toBeGreaterThanOrEqual(24);
    expect(height).toBeGreaterThanOrEqual(24);
  }
  await expect(image(page).locator('img')).toHaveAttribute('draggable', 'false');
  await expect(card(page)).toHaveAttribute('draggable', 'false');
});

test('F-60 @firefox a reader keeps the link and default cursors', async ({ page }) => {
  await page.goto('/w/campaign/board/map?scenario=member');
  const link = page.locator('[data-item="weirmouth"]');
  await expect(link).toBeVisible();
  await expect(link).toHaveCSS('cursor', 'pointer');
  await expect(page.locator('[data-item="coast"]')).not.toHaveCSS('cursor', 'move');
  await expect(page.locator('.kms-bitem__handle')).toHaveCount(0);
});

test('F-60 @firefox dragging an image or a card moves it without a selection or a native drag', async ({
  page,
}) => {
  await openGm(page);
  await page.evaluate(() => {
    (window as unknown as { nativeDrags: number }).nativeDrags = 0;
    document.addEventListener('dragstart', () => {
      (window as unknown as { nativeDrags: number }).nativeDrags++;
    });
  });
  const url = page.url();
  for (const item of [image(page), card(page)]) {
    const before = (await item.boundingBox())!;
    await page.mouse.move(before.x + 60, before.y + 30);
    await page.mouse.down();
    await page.mouse.move(before.x + 120, before.y + 80, { steps: 4 });
    await expect(page.locator('.kms-board__surface')).toHaveAttribute('data-dragging', 'move');
    await page.mouse.move(before.x + 160, before.y + 110, { steps: 4 });
    await page.mouse.up();
    await expect(page.locator('.kms-board__surface')).not.toHaveAttribute('data-dragging');
    const after = (await item.boundingBox())!;
    expect(after.x - before.x).toBeGreaterThan(60);
    expect(after.y - before.y).toBeGreaterThan(40);
    await expect(item).toBeFocused();
    expect(await page.evaluate(() => getSelection()?.toString() ?? '')).toBe('');
  }
  expect(
    await page.evaluate(() => (window as unknown as { nativeDrags: number }).nativeDrags),
  ).toBe(0);
  expect(page.url()).toBe(url);
  await expect(page.locator('.kms-board-peek')).toHaveCount(0);
  await expect(saved(page)).toBeVisible();
});

test('F-60 @firefox each corner resizes from that corner and keeps the opposite one fixed', async ({
  page,
}) => {
  await openGm(page);
  const item = image(page);
  await item.click();
  for (const [corner, dx, dy] of [
    ['nw', -30, -20],
    ['se', 30, 20],
    ['ne', 25, -15],
    ['sw', -25, 15],
  ] as const) {
    const before = (await item.boundingBox())!;
    const handle = (await item.locator('.kms-bitem__handle--' + corner).boundingBox())!;
    // Press 6 px off the visible square, inside the enlarged target.
    const x = handle.x + handle.width / 2 + (corner.endsWith('w') ? -6 : 6);
    const y = handle.y + handle.height / 2 + (corner.startsWith('n') ? -6 : 6);
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 5 });
    await expect(page.locator('.kms-board__surface')).toHaveAttribute(
      'data-dragging',
      corner === 'nw' || corner === 'se' ? 'nwse' : 'nesw',
    );
    await page.mouse.up();
    const after = (await item.boundingBox())!;
    const west = corner.endsWith('w');
    const north = corner.startsWith('n');
    // The opposite corner stays where it was; the pulled one follows the pointer.
    if (west) expect(Math.abs(after.x + after.width - (before.x + before.width))).toBeLessThan(2);
    else expect(Math.abs(after.x - before.x)).toBeLessThan(2);
    if (north)
      expect(Math.abs(after.y + after.height - (before.y + before.height))).toBeLessThan(3);
    else expect(Math.abs(after.y - before.y)).toBeLessThan(2);
    expect(Math.abs(after.width - before.width - Math.abs(dx))).toBeLessThan(3);
  }
  await expect(saved(page)).toBeVisible();
});
