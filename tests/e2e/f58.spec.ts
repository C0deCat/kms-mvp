import { expect, insertMenu, slash, test } from './fixtures';

const world = '/w/campaign/page/world?scenario=owner';

test('F-58 @firefox the slash query is typed in the block, which stays the focused combobox', async ({
  page,
}) => {
  await page.goto(world);
  const note = page.locator('[data-note-text]').first();
  await note.focus();
  await note.press('Home');
  await slash(page);
  await expect(note).toBeFocused();
  await expect(note).toHaveAttribute('role', 'combobox');
  await expect(note).toHaveAttribute('aria-expanded', 'true');
  await expect(note).toHaveAccessibleName('Заметка');
  const list = await insertMenu(page).getAttribute('id');
  await expect(note).toHaveAttribute('aria-controls', list!);
  const first = await note.getAttribute('aria-activedescendant');
  await page.keyboard.press('ArrowDown');
  await expect(note).not.toHaveAttribute('aria-activedescendant', first!);
  await page.keyboard.type('загол');
  await expect(note).toHaveText(/^\/загол/);
  await expect(note).toBeFocused();
  await expect(insertMenu(page).getByRole('option')).toHaveText(['Заголовок']);
  await expect(page.locator('.kms-insert__query')).toHaveText('/загол');
  const active = await note.getAttribute('aria-activedescendant');
  await expect(page.locator('[id="' + active + '"]')).toHaveText(/Заголовок/);
  await page.keyboard.press('Enter');
  await expect(insertMenu(page)).toBeHidden();
  await expect(page.locator('.note-text--heading')).toBeVisible();
  await expect(page.locator('[data-note-text]').filter({ hasText: '/загол' })).toHaveCount(0);
  await expect(page.locator('.note-text--heading [data-note-text]')).toHaveAttribute(
    'role',
    'textbox',
  );
});

test('F-58 @firefox removing the slash closes the menu in the block without saving it', async ({
  page,
}) => {
  const bodies: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') bodies.push(request.postData() ?? '');
  });
  await page.goto(world);
  const note = page.locator('[data-note-text]').first();
  const original = (await note.textContent()) ?? '';
  await note.focus();
  await note.press('Home');
  await slash(page, 'за');
  await expect(note).toHaveText('/за' + original);
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');
  await expect(insertMenu(page)).toBeVisible();
  await expect(page.locator('.kms-insert__hint')).toBeVisible();
  await page.keyboard.press('Backspace');
  await expect(insertMenu(page)).toBeHidden();
  await expect(note).toBeFocused();
  await expect(note).toHaveAttribute('role', 'textbox');
  await expect(note).toHaveText(original);
  await page.keyboard.type('Б');
  await expect(note).toHaveText('Б' + original);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  expect(bodies.some((body) => body.includes('/за'))).toBe(false);
});

test('F-58 @firefox Escape and Space with no match keep the typed slash as text', async ({
  page,
}) => {
  await page.goto(world);
  const note = page.locator('[data-note-text]').first();
  await note.focus();
  await note.press('Home');
  await slash(page, 'xyz');
  await expect(page.getByText('Нет такого блока')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(insertMenu(page)).toBeHidden();
  await expect(note).toBeFocused();
  await expect(note).toHaveText(/^\/xyz/);
  await page.keyboard.press('End');
  await page.keyboard.type(' ');
  await slash(page, 'qq');
  await page.keyboard.press(' ');
  await expect(insertMenu(page)).toBeHidden();
  await expect(note).toHaveText(/\/qq\s?$/);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-note-text]').first()).toHaveText(/^\/xyz.*\/qq\s?$/);
});

test('F-58 @firefox the insert menu has one scroll area with the query line and foot in view', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 520 });
  await page.goto(world);
  const note = page.locator('[data-note-text]').first();
  await note.focus();
  await note.press('Home');
  await slash(page);
  const sizes = await page.evaluate(() => {
    const popover = document.querySelector<HTMLElement>('.note-popover')!;
    const list = popover.querySelector<HTMLElement>('[role="listbox"]')!;
    return {
      popover: popover.scrollHeight - popover.clientHeight,
      list: list.scrollHeight - list.clientHeight,
      overflow: getComputedStyle(popover).overflowY,
    };
  });
  expect(sizes.popover).toBeLessThanOrEqual(1);
  expect(sizes.overflow).toBe('hidden');
  expect(sizes.list).toBeGreaterThan(0);
  await expect(page.locator('.kms-insert__query')).toBeInViewport();
  await expect(page.locator('.note-popover .kms-menu__foot')).toBeInViewport();
});

test('F-58 @firefox the insert menu stays under an empty block that changes as the slash is typed', async ({
  page,
}) => {
  await page.goto('/w/campaign/page/lower-city?scenario=owner');
  const note = page.locator('[data-note-text]').first();
  await expect(note).toHaveText('');
  await note.focus();
  await slash(page);
  const gap = await page.evaluate(() => {
    const menu = document.querySelector('.note-popover')!.getBoundingClientRect();
    const block = document.activeElement!.getBoundingClientRect();
    return menu.top - block.bottom;
  });
  expect(Math.abs(gap)).toBeLessThan(2);
});
