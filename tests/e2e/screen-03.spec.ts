import type { Locator, Page } from '@playwright/test';
import { addNestedPage, caseMeta, expect, insertMenu, slash, test } from './fixtures';

const world = '/w/campaign/page/world';

test('S03-S1 keyboard moves between blocks and restores focus after the menu', async ({ page }) => {
  await page.goto(world + '?scenario=owner');
  const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
  await blocks.first().focus();
  await blocks.first().press('Control+/');
  await expect(page.getByRole('menuitem', { name: 'Превратить в…' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(blocks.first()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(blocks.nth(1)).toBeFocused();
  await page.keyboard.press('Alt+Shift+ArrowUp');
  await expect(blocks.first()).toContainText('Соляные ворота');
  await expect(blocks.first()).toBeFocused();
  // Tab leaves the page body; F-51 removed the persistent file controls that used to come next.
  await page.keyboard.press('Tab');
  await expect(blocks.first()).not.toBeFocused();
  expect(
    await page.evaluate(() => !!document.activeElement?.closest('[data-note-text]')),
  ).toBe(false);
});

test('S03-S2 @firefox slash combobox filters, inserts and preserves a cancelled slash', async ({ page }) => {
  await page.goto(world + '?scenario=owner');
  // The block itself becomes the combobox while the menu is open (ADR 0071), so it is located by its element.
  const note = page.locator('[data-note-text]').first();
  const original = await note.textContent();
  await note.focus();
  await note.press('Control+Home');
  await slash(page);
  await expect(note).toHaveAttribute('role', 'combobox');
  await expect(note).toHaveAttribute('aria-activedescendant', /./);
  await expect(note).toHaveText(/^\//);
  await page.keyboard.type('за');
  await expect(note).toHaveText(/^\/за/);
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');
  await expect(note).toHaveText(/^\//);
  await expect(insertMenu(page)).toBeVisible();
  // Deleting the slash closes the menu and leaves the caret where the slash was.
  await page.keyboard.press('Backspace');
  await expect(insertMenu(page)).toBeHidden();
  await expect(note).toBeFocused();
  await expect(note).toHaveText(original ?? '');
  await slash(page, 'xyz');
  await expect(page.getByText('Нет такого блока')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(note).toHaveText(/^\/xyz/);
  await expect(note).toBeFocused();
  const next = page.locator('[data-note-text]').nth(1);
  await next.focus();
  await next.press('Home');
  await slash(page, 'заголовок');
  await page.keyboard.press('Enter');
  await expect(page.locator('.note-text--heading')).toBeVisible();
});

test('S03-S3 autosave, undo and ordered offline edits survive a concurrent save', async ({
  page,
  context,
}) => {
  await page.goto(world + '?scenario=owner');
  const field = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  const other = await context.newPage();
  await other.goto(world + '?scenario=owner');
  const otherField = other.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await expect(otherField).toBeVisible();
  await field.fill('Первая правка');
  await expect(page.getByText('Сохраняется…', { exact: true })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible({ timeout: 1000 });
  await field.press('Control+z');
  await expect(field).toContainText('Вейрмут');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    window.dispatchEvent(new Event('offline'));
  });
  await field.fill('Первая правка без связи');
  await expect(page.getByText('Нет связи.', { exact: false })).toBeVisible();
  await otherField.fill('Правка из другого окна');
  await expect(other.getByText('Сохранено', { exact: true })).toBeVisible();
  await field.fill('Последняя правка без связи');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
    window.dispatchEvent(new Event('online'));
  });
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await other.reload();
  await expect(otherField).toHaveText('Последняя правка без связи');
});

test('S03-S4 access changes, inheritance, explicit override and moving a child', async ({
  page,
  context,
}) => {
  const member = await context.newPage();
  const lower = '/w/campaign/page/lower-city';
  await page.goto(lower + '?scenario=owner');
  await page.getByRole('button', { name: 'Доступ', exact: true }).click();
  await expect(page.getByLabel('Родительская страница')).toHaveValue('world');
  await page.getByLabel('Родительская страница').selectOption('guilds');
  await expect(page.getByText('Доступ изменён', { exact: true })).toHaveCount(1);
  await page.keyboard.press('Escape');
  await member.goto(lower + '?scenario=member');
  await expect(member.getByText('Материал недоступен')).toBeVisible();
  await page.getByRole('button', { name: 'Доступ', exact: true }).click();
  await page.getByLabel('Доступ участников').selectOption('read');
  await expect(page.getByRole('alert')).toContainText('Гильдии и ордена');
  await page.getByRole('button', { name: 'Открыть доступ', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await member.reload();
  await expect(member.getByRole('heading', { name: 'Нижний город' })).toBeVisible();
  await page.getByLabel('Родительская страница').selectOption('world');
  await expect(page.getByLabel('Доступ участников')).toHaveValue('read');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Доступ', exact: true })).toBeFocused();
});

test('S03-S5 reader access panel contains their level and the page owner', async ({
  page,
  axe,
}) => {
  await page.goto(world + '?scenario=member');
  const trigger = page.getByRole('button', { name: 'Может читать' });
  await trigger.click();
  const panel = page.getByRole('dialog', { name: 'Ваш доступ' });
  await expect(panel.getByText('Вика · Владелец')).toBeVisible();
  await expect(panel.getByText('Может читать')).toBeVisible();
  await expect(panel.getByText('Борис')).toHaveCount(0);
  await expect(panel.getByRole('combobox')).toHaveCount(0);
  await axe();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('S03-S6 restricted blocks leave no trace in page, search, backlinks metadata or export', async ({
  page,
  context,
}) => {
  await page.goto(world + '?scenario=owner');
  const secret = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(2);
  await secret.fill('Уникальный секрет архива');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const member = await context.newPage();
  await member.goto(world + '?scenario=member#block-secret');
  await expect(member.getByRole('heading', { name: 'Мир Вейрмута' })).toBeVisible();
  await expect(member.locator('#block-secret')).toHaveCount(0);
  await expect(member.getByText('Уникальный секрет архива')).toHaveCount(0);
  await expect(member.getByText(/Изменено|Гильдии и ордена/)).toHaveCount(0);
  const download = member.waitForEvent('download');
  await member.getByRole('button', { name: 'Экспорт страницы' }).click();
  const downloaded = await (await download).createReadStream();
  const pieces: Buffer[] = [];
  for await (const piece of downloaded) pieces.push(piece);
  expect(Buffer.concat(pieces).toString()).toContain('Соляные ворота');
  expect(Buffer.concat(pieces).toString()).not.toContain('Уникальный секрет архива');
  await member.goto('/w/campaign/search?ws=campaign&q=Уникальный+секрет+архива&scenario=member');
  await expect(member.getByText('Ничего не найдено')).toBeVisible();
  await member.goto('/w/campaign/page/lower-city?scenario=member');
  await expect(member.getByRole('region', { name: /Ссылаются/ })).toContainText('Мир Вейрмута');
  await expect(member.getByText('Уникальный секрет архива')).toHaveCount(0);
});

test('S03-S7 a house rule preserves the quote and hides inaccessible source details', async ({
  page,
}) => {
  await page.goto('/w/campaign/page/house-rules?scenario=member');
  await expect(page.locator('blockquote')).toContainText('Short Rest');
  await expect(page.getByText('Заменяет', { exact: true })).toBeVisible();
  await expect(page.getByText('Источник недоступен', { exact: true })).toBeVisible();
  await expect(page.getByText('Заменяет правило из источника')).toBeVisible();
  await expect(page.getByText('PHB 2024.pdf', { exact: false })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Открыть в источнике' })).toHaveCount(0);
});

test('S03-S8 a locked personal note is visible to its author and owner and can be shared', async ({
  page,
  context,
}) => {
  const personal = '/w/campaign/page/personal-note';
  await page.goto(personal + '?scenario=member');
  const tree = page.getByRole('navigation').getByRole('link', { name: 'Личные заметки Бориса' });
  await expect(tree).toBeVisible();
  await expect(tree.locator('svg')).toHaveCount(1);
  await page.locator('#block-body').getByRole('textbox', { name: 'Заметка' }).fill('План Бориса');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const owner = await context.newPage();
  await owner.goto(personal + '?scenario=owner');
  await expect(owner.getByText('План Бориса', { exact: true })).toBeVisible();
  await expect(owner.getByRole('textbox', { name: 'Заметка', exact: true })).toHaveCount(0);
  const reader = await context.newPage();
  await reader.goto(personal + '?scenario=reader');
  await expect(reader.getByText('Материал недоступен')).toBeVisible();
  await expect(reader.getByRole('link', { name: 'Личные заметки Бориса' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Доступ', exact: true }).click();
  await page.getByLabel('Доступ участников').selectOption('read');
  await expect(page.getByText('Доступ изменён', { exact: true })).toHaveCount(1);
  await reader.reload();
  await expect(reader.getByText('План Бориса', { exact: true })).toBeVisible();
  await expect(page.getByText('Доступ изменён', { exact: true })).toHaveCount(1);
  await expect(tree).toBeVisible();
});

test('S03-S9 S06-B5 PDF copy reports success, pastes an excerpt and sets Replaces explicitly', async ({
  page,
  context,
}, info) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/w/campaign/pdf/rest?page=181&scenario=owner');
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      configurable: true,
      value: () => Promise.reject(new Error('Clipboard denied')),
    });
  });
  const copy = page.getByRole('button', { name: 'Копировать ссылку' });
  await copy.click();
  await expect(page.getByText('Не удалось скопировать ссылку')).toBeVisible();
  await expect(page.getByText('Ссылка на фрагмент скопирована')).toHaveCount(0);
  await expect(page.locator('.kms-quote')).toHaveCount(0);
  await page.evaluate(() => Reflect.deleteProperty(navigator.clipboard, 'writeText'));
  await copy.click();
  await expect(page.getByText('Ссылка на фрагмент скопирована')).toBeVisible();
  await expect(page.locator('.kms-quote blockquote')).toContainText('Short Rest');
  await expect(page.getByText(/Вставьте её в страницу/)).toBeVisible();
  await expect(page.getByText(/мастер назначает в редакторе/)).toBeVisible();
  await page.screenshot({ path: info.outputPath('s06-text-copied.png') });
  await page.goto(world + '?scenario=owner');
  await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().press('Control+v');
  await expect(page.locator('blockquote')).toContainText('Short Rest');
  await expect(page.getByText('PHB 2024.pdf · с. 181')).toBeVisible();
  await expect(page.getByText('Цитата вставлена')).toHaveCount(1);
  await page.getByRole('button', { name: /Роль цитаты.*нет/ }).click();
  await page.getByRole('menuitem', { name: 'Заменяет', exact: true }).click();
  await expect(page.getByText('Домашнее правило', { exact: true })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: /Роль цитаты.*Заменяет/ })).toBeVisible();
});

test('S03-S10 duplicate, convert, copy and direct block links preserve the audience', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(world + '?scenario=owner');
  const block = page.locator('#block-secret');
  await block.getByRole('textbox').press('Control+/');
  await page.getByRole('menuitem', { name: 'Дублировать' }).click();
  await expect(page.getByText('Только Вика', { exact: true })).toHaveCount(2);
  await block.getByRole('textbox').press('Control+/');
  await page.getByRole('menuitem', { name: 'Превратить в…' }).click();
  await page.getByRole('menuitem', { name: 'Заголовок', exact: true }).click();
  await expect(block.getByRole('heading')).toHaveText('Тайный ход под архивом.');
  await block.getByRole('textbox').press('Control+/');
  await page.getByRole('menuitem', { name: 'Копировать блок' }).click();
  await expect(page.getByText('Блок скопирован')).toHaveCount(1);
  await page.goto('/w/campaign/page/lower-city?scenario=owner');
  await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().press('Control+v');
  await expect(page.getByText('Только Вика', { exact: true })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const member = await context.newPage();
  await member.goto(world + '?scenario=member#block-secret');
  await expect(member.getByRole('heading', { name: 'Мир Вейрмута' })).toBeVisible();
  await expect(member.locator('#block-secret')).toHaveCount(0);
  await member.goto('/w/campaign/page/lower-city?scenario=member');
  await expect(member.getByRole('heading', { name: 'Нижний город' })).toBeVisible();
  await expect(member.getByText('Тайный ход под архивом.')).toHaveCount(0);
});

test('S03-S11 S05-B23 F-51 @firefox attachment size failure offers retry and file-level access persists', async ({
  page,
  context,
}, info) => {
  await page.goto(world + '?scenario=owner');
  const tail = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
  await tail.waitFor();
  // F-51: a file reaches the page as a block from the insert menu, with its own access set there.
  async function attach(name: string, personal: boolean) {
    await tail.click();
    await tail.press('End');
    await slash(page, 'Ссылка на файл');
    await page.keyboard.press('Enter');
    const box = page.getByRole('checkbox', { name: 'Личный файл: видите только вы' });
    await box.setChecked(personal);
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Загрузить файл' }).click();
    await (await chooser).setFiles({ name, mimeType: 'text/plain', buffer: Buffer.from(name) });
    await expect(page.getByRole('button', { name })).toBeVisible();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  }
  await page.getByLabel('Выбрать файл').evaluate((element) => {
    const input = element as HTMLInputElement;
    const transfer = new DataTransfer();
    transfer.items.add(new File([new Uint8Array(50 * 1024 * 1024 + 1)], 'large.pdf'));
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await expect(
    page.getByText('Не загружено: файл больше 50 МБ. Уменьшите его или загрузите по частям.'),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath('s03-attachment-error.png') });
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await chooser;
  await page.getByRole('button', { name: 'Убрать' }).click();
  await expect(page.getByText('large.pdf')).toHaveCount(0);
  await attach('private.txt', true);
  await attach('group.txt', false);
  await expect(page.getByRole('button', { name: 'Прикрепить файл' })).toHaveCount(0);
  await expect(page.getByRole('checkbox', { name: 'Личный файл' })).toHaveCount(0);
  const member = await context.newPage();
  await member.goto(world + '?scenario=member');
  await expect(member.getByRole('button', { name: 'group.txt' })).toBeVisible();
  await expect(member.getByText('private.txt')).toHaveCount(0);
  const download = member.waitForEvent('download');
  await member.getByRole('button', { name: 'group.txt' }).click();
  expect((await download).suggestedFilename()).toBe('group.txt');
});

test('S03-S9 a reference service entry pastes as a quote without a role', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/w/campaign/search?ws=campaign&q=short+rest&scenario=owner');
  const service = await page.getByRole('link', { name: /Открыть в 5etools/ }).getAttribute('href');
  expect(service).toBeTruthy();
  await page.evaluate((url) => navigator.clipboard.writeText(url ?? ''), service);
  await page.goto(world + '?scenario=owner');
  await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().press('Control+v');
  await expect(page.locator('blockquote')).toContainText('Short Rest uses a brief stop');
  await expect(page.getByRole('button', { name: /Роль цитаты.*нет/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Открыть в источнике' })).toHaveAttribute(
    'href',
    service!,
  );
});

test('S03-S1 Catalog block menu stays anchored and closes outside or from its handle', async ({
  page,
}) => {
  await page.goto(world + '?scenario=owner');
  const block = page.locator('#block-body');
  const handle = block.getByRole('button', { name: 'Действия с блоком' });
  const menu = page.getByRole('menu', { name: 'Действия с блоком' });
  await block.hover();
  await handle.click();
  await expect(menu.getByRole('menuitem', { name: 'Превратить в…' })).toBeFocused();
  await expect(menu.getByRole('menuitem', { name: 'Переместить выше' })).toBeDisabled();
  await expect(menu.locator('button svg')).toHaveCount(8);
  await menu.getByRole('menuitem', { name: 'Превратить в…' }).press('Enter');
  const submenu = page.getByRole('menu', { name: 'Превратить в…' });
  await expect(submenu.getByRole('menuitem', { name: 'Текст', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu.getByRole('menuitem', { name: 'Превратить в…' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(handle).toBeFocused();
  await handle.click();
  await expect(menu).toBeVisible();
  await handle.click();
  await expect(menu).toHaveCount(0);
  await handle.click();
  await page.getByRole('heading', { name: 'Мир Вейрмута' }).click();
  await expect(menu).toHaveCount(0);

  await page.setViewportSize({ width: 1000, height: 380 });
  await block.getByRole('textbox').press('Control+/');
  await expect(menu).toBeVisible();
  const bounds = await menu.boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  const popup = await page.locator('.note-popover--block-menu').boundingBox();
  expect(popup!.y + popup!.height).toBeLessThanOrEqual(380);
});

test('MVP-11 a pasted PDF reference set to Replaces makes the page a house rule found in search', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/w/campaign/pdf/rest?page=181&scenario=owner');
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await page.getByRole('button', { name: 'Копировать ссылку' }).click();
  await expect(page.getByText('Ссылка на фрагмент скопирована')).toBeVisible();
  await page.goto(world + '?scenario=owner');
  await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().press('Control+v');
  await page.getByRole('button', { name: /Роль цитаты.*нет/ }).click();
  await page.getByRole('menuitem', { name: 'Заменяет', exact: true }).click();
  await expect(page.getByText('Домашнее правило', { exact: true })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent('Short Rest') + '&scenario=owner');
  const local = page.getByRole('article', { name: 'Мир Вейрмута' });
  await expect(local).toContainText('Заменяет');
});

test('MVP-6 @firefox leakage: a player cannot reach a restricted block by link, search, board previews or AI search', async ({
  page,
  context,
}) => {
  const secret = 'Тайна маяка для мастера';
  await page.goto(world + '?scenario=owner');
  const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
  // With the open blocks empty, the restricted block is the page's first text, which a preview would quote.
  await blocks.nth(0).fill('');
  await blocks.nth(1).fill('');
  await blocks.nth(2).fill(secret);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const saved = await page.evaluate(async () => {
    const path = '/api/workspaces/campaign/boards/map';
    const headers = { 'x-kms-demo-account': 'owner', 'Content-Type': 'application/json' };
    const board = await (await fetch(path, { headers })).json();
    // The items go back as received; the save keeps the input fields and ignores the projected ones.
    const response = await fetch(path, { method: 'PUT', headers, body: JSON.stringify({ items: board.items }) });
    return (await response.json()).items.find((item: { target?: string }) => item.target === 'world')?.excerpt;
  });
  expect(saved).toBe(secret);
  const player = await context.newPage();
  const bodies: Promise<string>[] = [];
  player.on('response', (response) => {
    if (response.url().includes('/api/')) bodies.push(response.text().catch(() => ''));
  });
  await player.goto(world + '?scenario=member#block-secret');
  await expect(player.getByRole('heading', { name: 'Мир Вейрмута' })).toBeVisible();
  await expect(player.locator('#block-secret')).toHaveCount(0);
  for (const query of [secret, 'маяк', 'тайна маяка']) {
    await player.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent(query) + '&scenario=member');
    await expect(player.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(player.getByText(secret)).toHaveCount(0);
  }
  await player.goto('/w/campaign/board/map?scenario=member');
  await expect(player.getByText('Мир Вейрмута').first()).toBeVisible();
  await expect(player.getByText(secret)).toHaveCount(0);
  await player.goto('/w/campaign/page/lower-city?scenario=member');
  await expect(player.getByRole('region', { name: /Ссылаются/ })).toContainText('Мир Вейрмута');
  const responses = await Promise.all(bodies);
  expect(responses.some((body) => body.includes('Мир Вейрмута'))).toBe(true);
  for (const body of responses) expect(body).not.toContain(secret);
});

test('MVP-6 @firefox a player edits an authorized card and saves a personal note', async ({ page }) => {
  await page.goto('/w/campaign/page/npc?scenario=member');
  await page.getByRole('link', { name: 'Открыть «Лена Край»', exact: true }).click();
  const card = page.getByRole('complementary', { name: 'Лена Край', exact: true });
  await card.getByRole('textbox', { name: 'Название записи' }).fill('Лена Край, лоцман');
  const renamed = page.getByRole('complementary', { name: 'Лена Край, лоцман', exact: true });
  await expect(renamed.getByRole('status').filter({ hasText: 'Сохранено' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Открыть «Лена Край, лоцман»', exact: true })).toBeVisible();
  await page.goto('/w/campaign/page/personal-note?scenario=member');
  await page.locator('#block-body').getByRole('textbox', { name: 'Заметка' }).fill('Спросить про маяк');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Спросить про маяк', { exact: true })).toBeVisible();
});

test('S05-S5 S03-S6 @firefox C-07-01 only an authorized incoming file adds a backlink', {
  annotation: [{ type: 'story', description: 'US-07' }, { type: 'case', description: 'C-07-01' }],
}, async ({ page, context }) => {
  const name = 'backlink-control.txt';
  const ownerUrl = world + '?scenario=owner';
  const links = page.locator('.kms-backlinks');
  const player = await context.newPage();
  const playerLinks = player.locator('.kms-backlinks');
  await page.goto(ownerUrl);
  await expect(links).toBeVisible();
  const original = await links.getByRole('link').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
  await player.goto(world + '?scenario=member');
  await expect(playerLinks).toBeVisible();
  const before = await playerLinks.innerText();

  const tail = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
  await tail.click();
  await tail.press('End');
  await slash(page, 'Ссылка на файл');
  await page.keyboard.press('Enter');
  await page.getByRole('checkbox', { name: 'Личный файл: видите только вы' }).uncheck();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Загрузить файл' }).click();
  await (await chooser).setFiles({ name, mimeType: 'text/plain', buffer: Buffer.from(name) });
  await expect(page.getByRole('button', { name })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name })).toBeVisible();
  await expect(links.getByRole('link')).toHaveCount(original.length);
  await expect(links).not.toContainText(name);

  await page.goto('/w/campaign/page/files?scenario=owner');
  await page.getByRole('table').getByRole('link', { name }).click();
  await page.getByRole('button', { name: 'Привязать к странице' }).click();
  const picker = page.getByRole('combobox', { name: 'Привязать к странице' });
  await picker.fill('Мир Вейрмута');
  await picker.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Файл привязан к странице' })).toBeVisible();
  const id = new URL(page.url()).searchParams.get('file');
  expect(id).toBeTruthy();
  const change = (body: object) => page.evaluate(async ({ id, body }) => {
    const response = await fetch('/api/workspaces/campaign/library/' + id, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', 'x-kms-demo-account': 'owner', 'x-kms-demo-scenario': 'owner' },
      body: JSON.stringify(body),
    });
    return response.status;
  }, { id, body });
  expect(await change({ action: 'link', page: 'world' })).toBe(200);
  await page.goto(ownerUrl);
  await expect(links.getByRole('link', { name })).toHaveCount(1);
  await expect(links.locator('.kms-chip__count')).toHaveText(String(original.length + 1));
  expect(await links.getByRole('link').evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))))
    .toEqual(expect.arrayContaining(original));
  await player.reload();
  await expect(playerLinks.getByRole('link', { name })).toHaveCount(1);
  await playerLinks.getByRole('link', { name }).click();
  await expect(player.locator('.kms-peek__title')).toHaveText(name);
  expect(new URL(player.url()).searchParams.get('file')).toBe(id);
  expect(await change({ action: 'access', access: 'private' })).toBe(200);
  const response = player.waitForResponse(r => r.url().includes('/api/workspaces/campaign/pages/world'));
  await player.goto(world + '?scenario=member');
  const payload = await (await response).text();
  expect(payload).not.toContain(name);
  expect(payload).not.toContain(id);
  await expect(playerLinks).toHaveText(before, { useInnerText: true });
  await page.reload();
  await expect(links.getByRole('link', { name })).toHaveCount(1);
});

/** Opens a nested page link, fills its first block and returns its URL. */
async function openAndWrite(page: Page, link: Locator, body: string) {
  await link.click();
  const field = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await field.fill(body);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  return page.url();
}

test(
  'S03-S3 B-03-01 @firefox renaming the middle of three nested pages keeps the deepest URL, ancestry, body and sibling',
  caseMeta('US-03', 'B-03-01'),
  async ({ page }) => {
    await page.goto(world + '?scenario=owner');
    const parent = await openAndWrite(page, await addNestedPage(page, 'Предок Б03'), 'Тело предка Б03');
    const middleLink = await addNestedPage(page, 'Середина Б03');
    const siblingLink = await addNestedPage(page, 'Сосед Б03');
    const sibling = await openAndWrite(page, siblingLink, 'Тело соседа Б03');
    await page.goto(parent);
    const middle = await openAndWrite(page, page.locator('.note-block').getByRole('link', { name: /Середина Б03/ }), 'Тело середины Б03');
    const deepest = await openAndWrite(page, await addNestedPage(page, 'Потомок Б03'), 'Тело потомка Б03');

    await page.goto(middle);
    const title = page.getByRole('textbox', { name: 'Название страницы' });
    await title.fill('Середина Б03, переименована');
    await title.press('Enter');
    await expect(page.getByRole('status').filter({ hasText: 'Название сохранено' })).toBeAttached();

    await page.goto(deepest);
    await page.reload();
    await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue('Потомок Б03');
    await expect(page.getByRole('textbox', { name: 'Заметка', exact: true }).first()).toHaveText('Тело потомка Б03');
    // The path names the direct parent; walk it up to the root.
    const path = page.getByRole('navigation', { name: 'Путь' });
    for (const [ancestor, url, body] of [
      ['Середина Б03, переименована', middle, 'Тело середины Б03'],
      ['Предок Б03', parent, 'Тело предка Б03'],
    ]) {
      await path.getByRole('link', { name: ancestor }).click();
      await expect(page).toHaveURL(url);
      await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue(ancestor);
      await expect(page.getByRole('textbox', { name: 'Заметка', exact: true }).first()).toHaveText(body);
    }
    await expect(path.getByRole('link', { name: 'Мир Вейрмута' })).toBeVisible();
    await page.goto(sibling);
    await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue('Сосед Б03');
    await expect(page.getByRole('textbox', { name: 'Заметка', exact: true }).first()).toHaveText('Тело соседа Б03');
    await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText('Предок Б03');
  },
);

test(
  'S03-S6 B-20-01 @firefox restricting and lifting one of two adjacent blocks keeps the sibling visible and restores the block once',
  caseMeta('US-20', 'B-20-01'),
  async ({ page, context }) => {
    await page.goto(world + '?scenario=owner');
    const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
    for (const text of ['Соседний блок Б20', 'Скрытый блок Б20']) {
      const last = blocks.last();
      await last.click();
      await last.press('End');
      await last.press('Enter');
      await expect(page.locator(':focus')).toHaveText('');
      await page.keyboard.type(text);
    }
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    const hidden = blocks.filter({ hasText: 'Скрытый блок Б20' });
    const audience = async (option: string) => {
      await hidden.click();
      await hidden.press('Control+/');
      await page.getByRole('menuitem', { name: 'Кто видит блок' }).click();
      await page.getByRole('radio', { name: option }).check();
      await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
    };
    await audience('Только выбранные участники');

    const member = await context.newPage();
    await member.goto(world + '?scenario=member');
    await expect(member.getByText('Соседний блок Б20', { exact: true })).toHaveCount(1);
    await expect(member.getByText('Скрытый блок Б20')).toHaveCount(0);
    await member.reload();
    await expect(member.getByText('Соседний блок Б20', { exact: true })).toHaveCount(1);
    await expect(member.getByText('Скрытый блок Б20')).toHaveCount(0);

    await audience('Все, кто видит страницу');
    await member.reload();
    await expect(member.getByText('Соседний блок Б20', { exact: true })).toHaveCount(1);
    await expect(member.getByText('Скрытый блок Б20', { exact: true })).toHaveCount(1);
    const texts = (await member.locator('.note-block').allInnerTexts()).map((text) => text.trim());
    const sibling = texts.indexOf('Соседний блок Б20');
    expect(sibling).toBeGreaterThanOrEqual(0);
    expect(texts.indexOf('Скрытый блок Б20')).toBe(sibling + 1);
  },
);

const lowerCity = '/w/campaign/page/lower-city';

async function setMemberAccess(page: Page, level: 'Участники могут читать' | 'Участники могут редактировать') {
  await page.goto(lowerCity + '?scenario=owner');
  await page.getByRole('button', { name: 'Доступ', exact: true }).click();
  const select = page.getByLabel('Доступ участников');
  await select.selectOption({ label: level });
  // Opening more than the parent page asks for confirmation first.
  const widen = page.getByRole('button', { name: 'Открыть доступ' });
  const changed = page.getByText('Доступ изменён', { exact: true });
  await expect(widen.or(changed).first()).toBeVisible();
  if (await widen.isVisible()) await widen.click();
  await expect(changed).toBeAttached();
  await expect(select.locator('option:checked')).toHaveText(level);
  await page.keyboard.press('Escape');
}

test(
  'S03-S4 B-43-01 @firefox a player with edit access changes a shared note that the owner sees, and loses the editor on downgrade',
  caseMeta('US-43', 'B-43-01'),
  async ({ page, context }) => {
    await setMemberAccess(page, 'Участники могут редактировать');
    const player = await context.newPage();
    await player.goto(lowerCity + '?scenario=member');
    const body = player.getByRole('textbox', { name: 'Заметка', exact: true }).first();
    await body.fill('Борис дописал: у причала ждёт лодка. Б43.');
    await expect(player.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.goto(lowerCity + '?scenario=owner');
    await expect(page.getByRole('group', { name: 'Содержимое страницы' })).toContainText('Борис дописал: у причала ждёт лодка. Б43.');

    await setMemberAccess(page, 'Участники могут читать');
    await player.reload();
    await expect(player.getByText('Борис дописал: у причала ждёт лодка. Б43.')).toBeVisible();
    await expect(player.getByRole('textbox', { name: 'Заметка', exact: true })).toHaveCount(0);
    await expect(player.getByRole('textbox', { name: 'Название страницы' })).toHaveCount(0);
  },
);

test(
  'S03-S8 B-44-01 @firefox a note shared and made private again denies its saved URL to another player while the author and owner keep it',
  caseMeta('US-44', 'B-44-01'),
  async ({ page, context }) => {
    const personal = '/w/campaign/page/personal-note';
    await page.goto(personal + '?scenario=member');
    await page.locator('#block-body').getByRole('textbox', { name: 'Заметка' }).fill('Личный план Б44');
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    const access = page.getByLabel('Доступ участников');
    await page.getByRole('button', { name: 'Доступ', exact: true }).click();
    await access.selectOption('read');
    await expect(access).toHaveValue('read');
    const reader = await context.newPage();
    await reader.goto(personal + '?scenario=reader');
    await expect(reader.getByText('Личный план Б44', { exact: true })).toBeVisible();
    await access.selectOption('private');
    await expect(access).toHaveValue('private');
    await page.keyboard.press('Escape');

    await reader.goto(personal + '?scenario=reader');
    await expect(reader.getByText('Материал недоступен')).toBeVisible();
    await expect(reader.getByText('Личный план Б44')).toHaveCount(0);
    await expect(reader.getByRole('link', { name: 'Личные заметки Бориса' })).toHaveCount(0);
    await page.reload();
    await expect(page.locator('#block-body').getByRole('textbox', { name: 'Заметка' })).toHaveText('Личный план Б44');
    const owner = await context.newPage();
    await owner.goto(personal + '?scenario=owner');
    await expect(owner.getByText('Личный план Б44', { exact: true })).toBeVisible();
  },
);

test(
  'S03-S6 MVP-6 B-49-01 @firefox a unique restricted marker follows a permission change across link, search, table and board for owner and player',
  caseMeta('US-49', 'B-49-01'),
  async ({ page, context }) => {
    test.setTimeout(90_000);
    const marker = 'Маркер-Б49-ксенон';
    const control = 'Контроль-Б49-аргон';
    await page.goto(world + '?scenario=owner');
    const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
    // The marker is the page's first text, which a board preview quotes.
    await blocks.nth(0).fill(marker);
    await blocks.nth(1).fill(control);
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    // The map board stores the preview excerpt when it is saved.
    await page.evaluate(async () => {
      const path = '/api/workspaces/campaign/boards/map';
      const headers = { 'x-kms-demo-account': 'owner', 'Content-Type': 'application/json' };
      const board = await (await fetch(path, { headers })).json();
      await fetch(path, { method: 'PUT', headers, body: JSON.stringify({ items: board.items }) });
    });
    // A restricted record property carries the marker in the table.
    await page.goto('/w/campaign/page/npc?scenario=owner');
    await page.getByRole('link', { name: 'Открыть «Илмар Ворс»', exact: true }).click();
    const peek = page.getByRole('complementary', { name: 'Илмар Ворс', exact: true });
    await peek.getByRole('button', { name: 'Изменить «Заметки мастера»' }).click();
    await peek.getByRole('textbox', { name: 'Заметки мастера' }).fill(marker);
    await expect(peek.getByRole('status').filter({ hasText: 'Сохранено' })).toBeVisible();

    const player = await context.newPage();
    const bodies: Promise<string>[] = [];
    player.on('response', (response) => {
      if (response.url().includes('/api/')) bodies.push(response.text().catch(() => ''));
    });
    const visit = async (who: typeof page, scenario: string) => {
      await who.goto(world + '?scenario=' + scenario);
      await expect(who.getByText(control)).toBeVisible();
      const direct = await who.getByText(marker).count();
      await who.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent(marker) + '&scenario=' + scenario);
      await expect(who.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(who.getByText(/\d+ результат|Ничего не найдено/).first()).toBeVisible();
      const search = await who.getByRole('article').filter({ hasText: marker }).count();
      await who.goto('/w/campaign/board/map?scenario=' + scenario);
      await expect(who.getByText('Мир Вейрмута').first()).toBeVisible();
      const board = await who.getByText(marker).count();
      await who.goto('/w/campaign/page/npc?scenario=' + scenario);
      await expect(who.getByRole('link', { name: 'Открыть «Илмар Ворс»', exact: true })).toBeVisible();
      const table = await who.getByRole('region', { name: 'НПС', exact: true }).getByText(marker).count();
      return { direct: direct > 0, search: search > 0, board: board > 0, table: table > 0 };
    };
    expect(await visit(player, 'member')).toEqual({ direct: true, search: true, board: true, table: false });

    // Permission change: the marker block is limited to selected members.
    await page.goto(world + '?scenario=owner');
    const first = page.getByRole('textbox', { name: 'Заметка', exact: true }).filter({ hasText: marker });
    await first.click();
    await first.press('Control+/');
    await page.getByRole('menuitem', { name: 'Кто видит блок' }).click();
    await page.getByRole('radio', { name: 'Только выбранные участники' }).check();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');

    bodies.length = 0;
    expect(await visit(player, 'member')).toEqual({ direct: false, search: false, board: false, table: false });
    for (const body of await Promise.all(bodies)) expect(body).not.toContain(marker);
    expect(await visit(page, 'owner')).toEqual({ direct: true, search: true, board: true, table: true });
  },
);
