import { capture, expect, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const world = '/w/campaign/page/world';
const order = (page: import('@playwright/test').Page) =>
  page.locator('.note-block').evaluateAll((nodes) => nodes.map((node) => node.id));

test('F-50 @firefox child pages are blocks in the body that move by pointer and keyboard', async ({
  page,
}, info) => {
  await page.goto(world + '?scenario=owner');
  const lower = page.locator('#block-child-lower-city');
  await expect(lower.getByRole('link', { name: /Нижний город/ })).toBeVisible();
  await expect(page.locator('#block-child-guilds').getByRole('link', { name: /Гильдии и ордена/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Подстраницы' })).toHaveCount(0);
  await capture(page, info, 'f50-child-blocks.png');

  // Pointer: the block menu moves the child page above the block before it.
  const before = await order(page);
  const index = before.indexOf('block-child-lower-city');
  await lower.hover();
  await lower.getByRole('button', { name: 'Действия с блоком' }).click();
  await page.getByRole('menuitem', { name: /Переместить выше/ }).click();
  await expect.poll(() => order(page)).toEqual([
    ...before.slice(0, index - 1),
    'block-child-lower-city',
    before[index - 1],
    ...before.slice(index + 1),
  ]);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();

  // Keyboard: the handle opens the menu, and «Переместить ниже» moves it back.
  const handle = lower.getByRole('button', { name: 'Действия с блоком' });
  await handle.focus();
  await handle.press('Enter');
  const down = page.getByRole('menuitem', { name: /Переместить ниже/ });
  await expect(page.getByRole('menu', { name: 'Действия с блоком' })).toBeVisible();
  await down.focus();
  await down.press('Enter');
  await expect.poll(() => order(page)).toEqual(before);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await lower.hover();
  await lower.getByRole('button', { name: 'Действия с блоком' }).click();
  await page.getByRole('menuitem', { name: /Переместить выше/ }).click();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('#block-child-lower-city')).toBeVisible();
  const moved = await order(page);
  expect(moved.indexOf('block-child-lower-city')).toBe(index - 1);

  // The child keeps its parent and its own access.
  await page.locator('#block-child-lower-city').getByRole('link', { name: /Нижний город/ }).click();
  await expect(page.getByRole('navigation', { name: /Хлебные крошки|Путь/ }).getByText('Мир Вейрмута')).toBeVisible();
});

test('F-50 @firefox a member sees only the child page blocks they may open', async ({ page }) => {
  await page.goto(world + '?scenario=member');
  await expect(page.locator('#block-child-lower-city')).toBeVisible();
  await expect(page.locator('#block-child-guilds')).toHaveCount(0);
  await expect(page.getByText('Гильдии и ордена', { exact: true })).toHaveCount(0);
});

test('F-50 @firefox a new nested page becomes a block where the slash was typed', async ({
  page,
}) => {
  await page.goto(world + '?scenario=owner');
  const first = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await first.press('End');
  await first.press('Enter');
  const empty = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  await empty.press('/');
  await page.getByRole('combobox', { name: 'Тип блока' }).fill('Вложенная');
  await page.getByRole('combobox', { name: 'Тип блока' }).press('Enter');
  await page.getByLabel('Название вложенной страницы').fill('Причалы');
  await page.getByRole('button', { name: 'Создать страницу' }).click();
  const blocks = page.locator('.note-block');
  await expect(blocks.nth(2).getByRole('link', { name: /Причалы/ })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('.note-block').getByRole('link', { name: /Причалы/ })).toHaveCount(1);
});
