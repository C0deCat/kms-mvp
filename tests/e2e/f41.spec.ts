import { capture, test, expect } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const chronicle = '/w/campaign/pdf/chronicle?page=58&scenario=owner';
const tree = (page: import('@playwright/test').Page) => page.getByRole('tree', { name: 'Оглавление' });

test('S06-B8 S06-B9 F-41 @firefox the contents list is usable while loading, after rendering and with a selection', async ({
  page,
}) => {
  // Hold the document so the reader stays in its loading state.
  let release: () => void = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route('**/api/workspaces/campaign/pdf/chronicle/content', async (route) => {
    await held;
    await route.fallback();
  });
  await page.goto(chronicle);
  const toggle = page.getByRole('button', { name: 'Оглавление', exact: true });
  await toggle.press('Enter');
  const list = page.locator('.kms-pdf__contents--overlay');
  await expect(tree(page)).toBeVisible();
  // Every row fits, and the list is at least as tall as several rows.
  expect((await list.boundingBox())!.height).toBeGreaterThan(200);
  await expect(page.getByRole('treeitem', { name: /Глава 4/ })).toBeInViewport();
  release();
  await expect(page.locator('canvas')).toBeVisible();
  expect((await list.boundingBox())!.height).toBeGreaterThan(200);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Выделить область' }).click();
  const region = page.getByRole('button', { name: 'Выбор области на странице' });
  await region.press('ArrowDown');
  await region.press('Enter');
  await region.press('ArrowRight');
  await region.press('Enter');
  await expect(page.getByRole('heading', { name: 'Выделенная область' })).toBeVisible();
  await toggle.press('Enter');
  await expect(tree(page)).toBeVisible();
  expect((await list.boundingBox())!.height).toBeGreaterThan(200);
});

test('S06-B8 F-41 @firefox a chevron click expands without navigating and a label click navigates', async ({
  page,
}, info) => {
  await page.goto(chronicle);
  await expect(page.locator('canvas')).toBeVisible();
  const toggle = page.getByRole('button', { name: 'Оглавление', exact: true });
  await toggle.press('Enter');
  const chapter = page.getByRole('treeitem', { name: /^Глава 2\b/ });
  await expect(chapter).toHaveAttribute('aria-expanded', 'false');
  await chapter.locator('.kms-pdf__twisty').click();
  await expect(chapter).toHaveAttribute('aria-expanded', 'true');
  await expect(page).toHaveURL(/page=58/);
  await expect(page.getByRole('treeitem', { name: /Сцены главы 2/ })).toBeVisible();
  await capture(page, info, 's06-contents.png');
  await chapter.locator('.kms-pdf__twisty').click();
  await expect(chapter).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('treeitem', { name: /Сцены главы 2/ })).toHaveCount(0);
  await expect(page).toHaveURL(/page=58/);
  // The chevron is a target of at least 24 px (WCAG 2.5.8).
  const twisty = (await chapter.locator('.kms-pdf__twisty').boundingBox())!;
  expect(Math.min(twisty.width, twisty.height)).toBeGreaterThanOrEqual(24);
  await chapter.locator('.kms-pdf__toctext').click();
  await expect(page).toHaveURL(/page=24\b/);
});

test('S06-B9 S06-B10 F-41 @firefox nested keyboard paths, pinning and focus return', async ({ page }) => {
  await page.goto(chronicle);
  await expect(page.locator('canvas')).toBeVisible();
  const toggle = page.getByRole('button', { name: 'Оглавление', exact: true });
  await toggle.press('Enter');
  const current = page.getByRole('treeitem', { name: /^Сцены главы 4\b/ });
  await expect(current).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(current).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowRight');
  const third = page.getByRole('treeitem', { name: /Заметки мастера 4/ });
  await expect(third).toBeFocused();
  await expect(third).toHaveAttribute('aria-level', '3');
  await page.keyboard.press('ArrowLeft');
  await expect(current).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(current).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('treeitem', { name: /^Глава 4\b/ })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('treeitem', { name: /Указатель/ })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(page.getByRole('treeitem', { name: /Введение/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await toggle.press('Enter');
  await page.getByRole('button', { name: 'Закрепить оглавление' }).click();
  await expect(page.locator('.kms-pdf__side').getByRole('tree')).toBeVisible();
  await page.getByRole('button', { name: 'Закрепить оглавление' }).click();
  await expect(page.locator('.kms-pdf__side').getByRole('tree')).toHaveCount(0);
});
