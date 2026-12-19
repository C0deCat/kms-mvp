import type { Page } from '@playwright/test';
import { caseMeta, expect, slash, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const session14 = '/w/campaign/page/session-14';
const boardUrl = (id: string, scenario = 'owner', workspace = 'campaign') =>
  '/w/' + workspace + '/board/' + id + '?scenario=' + scenario;

async function openBoard(page: Page, id = 'gm', scenario = 'owner', workspace = 'campaign') {
  await page.goto(boardUrl(id, scenario, workspace));
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}
const tools = (page: Page) => page.getByRole('toolbar', { name: 'Инструменты доски' });
const chatButton = (page: Page) =>
  page.locator('.kms-board-header').getByRole('button', { name: /^(Открыть|Закрыть) чат$/ });
const chat = (page: Page) => page.locator('.kms-board-chat .kms-chat');
const message = (page: Page) => chat(page).getByRole('textbox', { name: 'Сообщение' });
const saved = (page: Page) => page.locator('.kms-pagehead .kms-savestate--saved');

async function newSession(page: Page) {
  await page.goto('/w/campaign/page/sessions?scenario=owner');
  await page.getByRole('button', { name: 'Создать из шаблона' }).click();
  await page.getByRole('button', { name: 'План сессии', exact: true }).click();
  await expect(page).toHaveURL(/session-[a-f0-9]{8}-/);
  await expect(page.getByRole('heading', { name: 'Сцены', exact: true })).toBeVisible();
}

test('S08-B5 session plans link the GM board for the owner only @firefox', async ({ page }, info) => {
  await page.goto(session14 + '?scenario=owner');
  await expect(page.getByRole('button', { name: 'Открыть экран мастера' })).toBeVisible();
  await expect(page.getByText('Экран мастера:', { exact: false })).toBeVisible();
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Сессия 14 · экран мастера', exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath('s08-session-14.png') });
  await newSession(page);
  const unresolved = page.getByRole('link', { name: /Сессия 15 · экран мастера — ещё не создан/ });
  await expect(unresolved).toBeVisible();
  await expect(page.getByText('(ещё не создан)')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s08-session-15.png') });
  const plan = page.url();
  await unresolved.click();
  await expect(page).toHaveURL(/\/board\/board-session-/);
  await page.goto(plan);
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Сессия 15 · экран мастера', exact: true }),
  ).toBeVisible();
  await expect(page.getByText('(ещё не создан)')).toHaveCount(0);
  await page.goto(session14 + '?scenario=member');
  await expect(page.getByRole('heading', { name: /Сессия 14/, level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Открыть экран мастера' })).toHaveCount(0);
  await expect(page.getByText('Экран мастера:', { exact: false })).toHaveCount(0);
});

test('S09-B1 the header action creates the session board once and returns to the plan @firefox', async ({
  page,
}) => {
  await newSession(page);
  const plan = new URL(page.url()).pathname;
  await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
  await expect(page.getByRole('heading', { name: 'Сессия 15 · экран мастера', level: 1 })).toBeVisible();
  await expect(page.locator('.kms-board-status').getByText('Доска создана.')).toBeVisible();
  await expect(page.getByText('Доска пуста')).toBeVisible();
  const crumbs = page.locator('.kms-pagehead').getByRole('navigation');
  await expect(crumbs).toContainText('Сессии');
  await expect(crumbs).toContainText('Сессия 15');
  await expect(crumbs).toContainText('Сессия 15 · экран мастера');
  await page.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(new RegExp(plan));
  await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
  await expect(page).toHaveURL(/board-session-/);
  await expect(page.locator('.kms-board-status')).toHaveCount(0);
  await page.setViewportSize({ width: 1440, height: 500 });
  await page.goto(session14 + '?scenario=owner');
  await expect(page.getByRole('heading', { name: 'Сцены', exact: true })).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 260));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
  await page.getByRole('main').getByRole('link', { name: 'Сессия 14 · экран мастера', exact: true }).click();
  await expect(page).toHaveURL(/\/board\/gm/);
  await expect(page.getByRole('link', { name: /Илмар Ворс/ })).toBeVisible();
  await page.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(/session-14/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);
  await page.goto(boardUrl('gm'));
  await page.locator('.kms-pagehead').getByRole('link', { name: 'Сессия 14', exact: true }).click();
  await expect(page).toHaveURL(/session-14/);
});

test('S09-B12 a new GM board is private and listed with a lock', async ({ page }, info) => {
  await openBoard(page);
  const access = page.getByRole('link', { name: 'Только вы' });
  await expect(access).toBeVisible();
  await access.click();
  const panel = page.getByRole('dialog', { name: /Доступ к доске/ });
  await expect(panel.getByText('Владелец')).toBeVisible();
  await expect(panel.getByRole('combobox', { name: 'Остальные участники' })).toHaveValue('none');
  await page.screenshot({ path: info.outputPath('s09-gm-access.png') });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(access).toBeFocused();
  await page.getByRole('link', { name: 'Открыть навигацию пространства' }).click();
  const drawer = page.locator('.kms-board-drawer');
  await expect(drawer.getByRole('link', { name: 'Сессия 14 · экран мастера' })).toBeVisible();
  await page.goto('/w/campaign?scenario=owner');
  await page.getByRole('link', { name: 'Экран мастера' }).first().click();
  await expect(page).toHaveURL(/\/board\/gm/);
});

test('S09-B2 the board works from the keyboard @firefox', async ({ page }) => {
  await openBoard(page);
  const select = tools(page).getByRole('button', { name: 'Выбор' });
  await select.focus();
  await page.keyboard.press('ArrowDown');
  await expect(tools(page).getByRole('button', { name: 'Текст' })).toBeFocused();
  await page.keyboard.press('n');
  await expect(tools(page).getByRole('button', { name: 'Заметка' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(select).toHaveAttribute('aria-pressed', 'true');
  const note = page.getByRole('note', { name: /Заметка: Сцена 1/ });
  await note.focus();
  const before = await note.boundingBox();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect.poll(async () => (await note.boundingBox())!.x).toBeGreaterThan(before!.x + 6);
  await page.keyboard.press('Shift+ArrowRight');
  await expect.poll(async () => (await note.boundingBox())!.width).toBeGreaterThan(before!.width + 6);
  await page.keyboard.press('Delete');
  await expect(note).toHaveCount(0);
  await page.getByRole('button', { name: 'Вернуть' }).click();
  await expect(note).toBeFocused();
  const card = page.getByRole('link', { name: /Илмар Ворс/ });
  await card.focus();
  await page.keyboard.press('Enter');
  const peek = page.locator('.kms-board-peek');
  await expect(peek.getByRole('heading', { name: 'Илмар Ворс' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(peek).toHaveCount(0);
  await expect(card).toBeFocused();
});

test('S09-B13 each tool adds its item with the pointer and items persist @firefox', async ({ page }) => {
  await newSession(page);
  await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
  await expect(page.getByText('Доска пуста')).toBeVisible();
  const surface = page.locator('.kms-board__surface');
  const box = (await surface.boundingBox())!;
  const at = (x: number, y: number) => ({ x: box.x + x, y: box.y + y });
  await tools(page).getByRole('button', { name: 'Текст' }).click();
  await page.mouse.click(at(200, 80).x, at(200, 80).y);
  await page.keyboard.type('Цель сессии');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('note', { name: 'Текст: Цель сессии' })).toBeVisible();
  await tools(page).getByRole('button', { name: 'Заметка' }).click();
  await page.mouse.click(at(520, 80).x, at(520, 80).y);
  await page.keyboard.type('Не забыть карту');
  await page.keyboard.press('Enter');
  await tools(page).getByRole('button', { name: 'Фигура' }).click();
  await page.mouse.click(at(200, 260).x, at(200, 260).y);
  await page.keyboard.press('Escape');
  await tools(page).getByRole('button', { name: 'Фигура' }).click();
  await page.keyboard.down('Shift');
  await page.mouse.click(at(420, 260).x, at(420, 260).y);
  await page.keyboard.up('Shift');
  await page.keyboard.press('Escape');
  await expect(page.locator('.kms-bitem--shape')).toHaveCount(2);
  await expect(page.locator('.kms-bitem--ellipse, [class*="ellipse"]')).not.toHaveCount(0);
  await tools(page).getByRole('button', { name: 'Стрелка' }).click();
  await page.mouse.click(at(640, 300).x, at(640, 300).y);
  await expect(page.getByRole('img', { name: 'Стрелка' })).toHaveCount(1);
  await tools(page).getByRole('button', { name: 'Страница или запись' }).click();
  const picker = page.getByRole('combobox', { name: 'Добавить на доску' });
  await expect(picker).toBeFocused();
  await picker.fill('Илмар');
  await picker.press('Enter');
  const card = page.getByRole('link', { name: /Илмар Ворс/ });
  await expect(card).toBeVisible();
  await tools(page).getByRole('button', { name: 'Изображение' }).click();
  await expect(page.getByRole('option')).toHaveCount(1);
  await expect(page.getByRole('option')).toContainText('Карта побережья');
  await page.getByRole('combobox', { name: 'Добавить на доску' }).press('Enter');
  await expect(page.locator('.kms-bitem--image img')).toBeVisible();
  const before = (await card.boundingBox())!;
  await page.mouse.move(before.x + 40, before.y + 20);
  await page.mouse.down();
  await page.mouse.move(before.x + 140, before.y + 120, { steps: 6 });
  await page.mouse.up();
  await expect(saved(page)).toBeVisible();
  const moved = (await card.boundingBox())!;
  expect(moved.x).toBeGreaterThan(before.x + 80);
  await page.reload();
  await expect(page.getByRole('note', { name: 'Текст: Цель сессии' })).toBeVisible();
  await expect(page.getByRole('note', { name: 'Заметка: Не забыть карту' })).toBeVisible();
  await expect(page.locator('.kms-bitem--shape')).toHaveCount(2);
  await expect(page.locator('.kms-bitem--image img')).toBeVisible();
  const reloaded = (await page.getByRole('link', { name: /Илмар Ворс/ }).boundingBox())!;
  expect(Math.abs(reloaded.x - moved.x)).toBeLessThan(4);
});

test('S09-B13 keyboard: choosing the active tool again places its item @firefox', async ({ page }) => {
  await openBoard(page, 'plot', 'owner,team', 'one-shots');
  const notes = page.getByRole('note');
  const count = await notes.count();
  await tools(page).getByRole('button', { name: 'Выбор' }).focus();
  await page.keyboard.press('n');
  await page.keyboard.press('Enter');
  const field = page.getByRole('textbox', { name: 'Текст заметки' });
  await expect(field).toBeFocused();
  await page.keyboard.type('С клавиатуры');
  await page.keyboard.press('Enter');
  await expect(notes).toHaveCount(count + 1);
  await expect(page.getByRole('note', { name: 'Заметка: С клавиатуры' })).toBeFocused();
});

test('S09-B14 editors see the save state and readers see a read-only board', async ({ page }, info) => {
  await openBoard(page);
  await page.getByRole('note', { name: /Заметка: Сцена 1/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(saved(page)).toBeVisible();
  await openBoard(page, 'map', 'member,team');
  await expect(page.getByText('Только просмотр')).toBeVisible();
  await expect(tools(page)).toHaveCount(0);
  await expect(page.locator('.kms-pagehead .kms-savestate')).toHaveCount(0);
  const world = page.getByRole('link', { name: /Мир Вейрмута/ });
  await world.focus();
  await expect(page.locator('.kms-bitem--selected')).toHaveCount(1);
  await expect(page.locator('.kms-bitem--selected .kms-bitem__handle')).toHaveCount(0);
  await page.screenshot({ path: info.outputPath('s09-player-view.png') });
});

test('S09-B15 record previews open the side peek and PDF previews open the passage @firefox', async ({
  page,
}) => {
  await openBoard(page);
  await page.getByRole('link', { name: /Илмар Ворс/ }).click();
  const peek = page.locator('.kms-board-peek');
  await expect(peek.getByText('Базы')).toBeVisible();
  await expect(peek.getByText('НПС', { exact: true })).toBeVisible();
  await expect(peek.getByRole('textbox', { name: 'Описание' })).toBeEditable();
  await peek.getByRole('link', { name: 'Открыть как страницу' }).click();
  await expect(page).toHaveURL(/\/page\/npc.*#record-npc-ilmar/);
  await openBoard(page, 'map', 'member,team');
  await page.getByRole('link', { name: /Илмар Ворс/ }).click();
  await expect(page.locator('.kms-board-peek').getByRole('heading', { name: 'Илмар Ворс' })).toBeVisible();
  await expect(page.locator('.kms-board-peek').getByRole('textbox', { name: 'Описание' })).toHaveCount(0);
  await openBoard(page);
  await page.getByRole('button', { name: 'Увеличить' }).press('Enter');
  await expect(page.locator('.kms-board__zoomvalue')).toHaveText('125 %');
  await page.getByRole('link', { name: /Захват/ }).click();
  await expect(page).toHaveURL(/\/pdf\/.*page=361/);
  await page.goBack();
  await expect(page.locator('.kms-board__zoomvalue')).toHaveText('125 %');
});

test('S09-B7 overlays keep the camera and Escape closes the top one @firefox', async ({ page }) => {
  await openBoard(page);
  await page.getByRole('button', { name: 'Увеличить' }).press('Enter');
  const card = page.getByRole('link', { name: /Илмар Ворс/ });
  const before = await card.boundingBox();
  const nav = page.getByRole('link', { name: 'Открыть навигацию пространства' });
  await nav.click();
  await expect(page.locator('.kms-board-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.kms-board-drawer')).toHaveCount(0);
  await expect(nav).toBeFocused();
  await chatButton(page).click();
  await message(page).fill('Черновик');
  await chat(page).getByRole('button', { name: 'Только броски' }).click();
  await page.getByRole('link', { name: /Илмар Ворс/ }).click();
  await expect(page.locator('.kms-board-peek')).toBeVisible();
  await expect(chat(page)).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(chat(page)).toBeVisible();
  await expect(message(page)).toHaveValue('Черновик');
  await expect(chat(page).getByRole('button', { name: 'Только броски' })).toHaveAttribute('aria-pressed', 'true');
  await message(page).press('Escape');
  await expect(chat(page)).toBeHidden();
  await expect(chatButton(page)).toBeFocused();
  expect(await card.boundingBox()).toEqual(before);
  await expect(page.locator('.kms-board__zoomvalue')).toHaveText('125 %');
});

test('S09-B3 previews and closed boards reveal nothing without access', async ({ page }, info) => {
  const response = page.waitForResponse((r) => r.url().includes('/boards/map') && r.request().method() === 'GET');
  await openBoard(page, 'map', 'member,team');
  const body = await (await response).json();
  const hidden = body.items.filter((item: { kind: string }) => item.kind === 'hidden');
  expect(hidden.length).toBeGreaterThan(0);
  for (const item of hidden) {
    expect(item).not.toHaveProperty('title');
    expect(item).not.toHaveProperty('target');
    expect(item).not.toHaveProperty('kindLabel');
    expect(item).not.toHaveProperty('excerpt');
  }
  expect(JSON.stringify(body)).not.toContain('Ночной дозорный');
  await expect(page.getByText('Нет доступа к материалу').first()).toBeVisible();
  const closed = page.waitForResponse((r) => r.url().includes('/boards/gm'));
  await page.goto(boardUrl('gm', 'member,team'));
  const denied = await closed;
  const deniedText = await denied.text();
  await expect(page.getByRole('heading', { name: 'Нет доступа к этой доске' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'На главную' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Назад' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s09-closed.png') });
  const missing = page.waitForResponse((r) => r.url().includes('/boards/nothing'));
  await page.goto(boardUrl('nothing', 'member,team'));
  const absent = await missing;
  expect(absent.status()).toBe(denied.status());
  expect(await absent.text()).toBe(deniedText);
  await expect(page.getByRole('heading', { name: 'Нет доступа к этой доске' })).toBeVisible();
});

test('S09-B16 sharing a board changes what a member can open after a refresh', async ({ page }, info) => {
  await openBoard(page, 'map', 'owner,team');
  const access = page.getByRole('link', { name: 'Все участники · могут читать' });
  await expect(access).toBeVisible();
  await access.click();
  const panel = page.getByRole('dialog', { name: /Доступ к доске «Карта региона»/ });
  await expect(panel.getByRole('combobox', { name: 'Доступ для Аня' })).toHaveValue('edit');
  await expect(panel.getByRole('combobox', { name: 'Остальные участники' })).toHaveValue('read');
  await page.screenshot({ path: info.outputPath('s09-share.png') });
  await panel.getByRole('combobox', { name: 'Остальные участники' }).selectOption('none');
  await expect(page.getByRole('link', { name: 'Выбранные участники' })).toBeVisible();
  await page.goto(boardUrl('map', 'member,team'));
  await expect(page.getByRole('heading', { name: 'Нет доступа к этой доске' })).toBeVisible();
  await openBoard(page, 'map', 'owner,team');
  await page.getByRole('link', { name: 'Выбранные участники' }).click();
  await page.getByRole('combobox', { name: 'Остальные участники' }).selectOption('read');
  await expect(page.getByRole('link', { name: 'Все участники · могут читать' })).toBeVisible();
  await openBoard(page, 'map', 'member,team');
  await expect(page.getByText('Только просмотр')).toBeVisible();
});

test('S09-B18 the chat starts closed and names its audience', async ({ page }, info) => {
  await openBoard(page);
  await expect(chat(page)).toHaveCount(0);
  await expect(chatButton(page)).toHaveAccessibleName('Открыть чат');
  await chatButton(page).click();
  await expect(chatButton(page)).toHaveAccessibleName('Закрыть чат');
  await expect(chat(page).getByText('Видите только вы')).toBeVisible();
  const first = chat(page).getByRole('log').getByRole('listitem').filter({ hasText: 'Напомнить себе' });
  await expect(first).toContainText('Вика');
  await expect(first).toContainText(/\d\d:\d\d/);
  await page.screenshot({ path: info.outputPath('s09-gm-chat.png') });
  await chatButton(page).click();
  await expect(chat(page)).toBeHidden();
  await openBoard(page, 'map', 'owner,team');
  await chatButton(page).click();
  await expect(chat(page)).toContainText('— все, кто может открыть доску');
  await expect(chat(page)).toContainText('Борис');
  await newSession(page);
  await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
  await chatButton(page).click();
  await expect(chat(page)).toContainText('Этот чат видите только вы.');
});

test('S09-B4 messages reach another open tab without a reload @firefox', async ({ page, context }) => {
  await openBoard(page, 'map', 'owner,team');
  const other = await context.newPage();
  await other.goto(boardUrl('map', 'owner,team'));
  await chatButton(other).click();
  await chatButton(page).click();
  await message(page).fill('Встречаемся у ворот');
  await message(page).press('Enter');
  const log = chat(other).getByRole('log');
  await expect(log).toContainText('Встречаемся у ворот');
  await expect(log).toHaveAttribute('role', 'log');
  await chat(other).getByRole('button', { name: 'Только броски' }).click();
  await expect(chat(other).getByRole('textbox', { name: 'Сообщение' })).toBeVisible();
});

test('S09-B8 readers can chat and private boards deny without data', async ({ page }) => {
  await openBoard(page, 'map', 'member,team');
  await chatButton(page).click();
  await message(page).fill('Борис на месте');
  await message(page).press('Enter');
  await expect(chat(page).getByRole('log')).toContainText('Борис на месте');
  const denied = page.waitForResponse((r) => r.url().includes('/boards/gm/chat'));
  await page.evaluate(() =>
    fetch('/api/workspaces/campaign/boards/gm/chat', {
      headers: { 'x-kms-demo-account': 'boris', 'x-kms-demo-scenario': 'member,team' },
    }),
  );
  const response = await denied;
  expect(response.status()).toBe(404);
  expect(await response.text()).not.toContain('Напомнить');
});

test('S09-B5 roll expressions are validated with a linked message @firefox', async ({ page }) => {
  await openBoard(page);
  await chatButton(page).click();
  await message(page).fill('/roll');
  await message(page).press('Enter');
  const field = chat(page).getByRole('textbox', { name: 'Выражение броска' });
  await expect(field).toBeFocused();
  await chat(page).getByRole('button', { name: 'Выбрать d8' }).click();
  await expect(field).toHaveValue('1d8');
  await field.fill('0d6');
  await field.press('Enter');
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(chat(page).getByRole('alert')).toContainText('Нужен вид NdM+K, например 2d20+5');
  await field.fill('100d1000+3');
  await field.press('Enter');
  await expect(chat(page).getByRole('group', { name: /^100d1000\+3: .*итого \d+$/ })).toBeVisible();
  await message(page).fill('/roll 1d2');
  await message(page).press('Enter');
  await expect(chat(page).getByRole('group', { name: /^1d2: [12], итого [12]$/ })).toBeVisible();
});

test('S09-B19 the dice form opens on demand from the menu and /roll @firefox', async ({ page }) => {
  await openBoard(page);
  await chatButton(page).click();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  await expect(chat(page).getByText('/roll')).toBeVisible();
  await chat(page).getByRole('button', { name: /Открыть бросок кубиков/ }).click();
  const field = chat(page).getByRole('textbox', { name: 'Выражение броска' });
  await expect(field).toBeFocused();
  await field.fill('2d6');
  await field.press('Enter');
  await expect(field).toHaveCount(0);
  await expect(message(page)).toBeFocused();
  await message(page).fill('/roll 2d20+5');
  await message(page).press('Enter');
  const result = chat(page).getByRole('group', { name: /^2d20\+5: \d+, \d+, плюс 5, итого \d+$/ });
  await expect(result).toHaveCount(1);
});

test('S09-B9 one submit gives one roll that stays in the history', async ({ page }) => {
  await openBoard(page);
  await chatButton(page).click();
  await message(page).fill('/roll 3d4');
  await message(page).press('Enter');
  await expect(chat(page).getByRole('group', { name: /^3d4:/ })).toHaveCount(1);
  await message(page).fill('/roll 3d');
  await message(page).press('Enter');
  await expect(message(page)).toHaveValue('/roll 3d');
  await expect(chat(page).getByRole('alert')).toContainText('Нужен вид NdM+K');
  await page.reload();
  await chatButton(page).click();
  await chat(page).getByRole('button', { name: 'Только броски' }).click();
  await expect(chat(page).getByRole('group', { name: /^3d4:/ })).toHaveCount(1);
});

test('S09-B10 the dice pin is a per-member preference in a workspace', async ({ page }) => {
  await openBoard(page);
  await chatButton(page).click();
  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  const pinned = page.waitForResponse(
    (r) => r.url().includes('/preferences') && r.request().method() === 'PUT',
  );
  await chat(page).getByRole('button', { name: 'Закрепить в чатах пространства' }).click();
  await expect(chat(page).getByText('Закреплено')).toBeVisible();
  await pinned;
  await openBoard(page, 'map', 'owner,team');
  await chatButton(page).click();
  await expect(chat(page).getByText('Закреплено')).toBeVisible();
  await openBoard(page, 'map', 'member,team');
  await chatButton(page).click();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
  await openBoard(page, 'gm');
  await chatButton(page).click();
  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  // The pin change is optimistic: wait until the server stores it before reloading the page.
  const stored = page.waitForResponse(
    (r) => r.url().includes('/preferences') && r.request().method() === 'PUT',
  );
  await chat(page).getByRole('button', { name: 'Открепить в чатах пространства' }).click();
  await stored;
  await page.reload();
  await chatButton(page).click();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
});

test('S09-B17 a board without the module has no dice', async ({ page }, info) => {
  await openBoard(page, 'plot', 'owner,team', 'one-shots');
  await chatButton(page).click();
  await expect(chat(page).getByRole('button', { name: 'Меню чата' })).toHaveCount(0);
  await expect(chat(page).getByRole('button', { name: 'Только броски' })).toHaveCount(0);
  await message(page).fill('/roll 1d20');
  await message(page).press('Enter');
  await expect(chat(page).getByRole('log')).toContainText('/roll 1d20');
  await expect(chat(page).getByRole('group', { name: /^1d20:/ })).toHaveCount(0);
  await page.screenshot({ path: info.outputPath('s09-no-module.png') });
});

test('S09-B20 the dice block is inserted from the module group and edited in place', async ({ page }) => {
  await page.goto('/w/campaign/page/world?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
  await body.click();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await slash(page);
  const options = page.getByRole('option');
  await expect(options.last()).toContainText('Бросок кубиков');
  await page.keyboard.type('бросок');
  await page.keyboard.press('Enter');
  const block = page.locator('.kms-diceblock');
  await expect(block).toBeVisible();
  await block.getByRole('button', { name: 'Изменить блок' }).click();
  await block.getByRole('textbox', { name: 'Название' }).fill('Внимательность');
  const expression = block.getByRole('textbox', { name: 'Выражение' });
  await expression.fill('1d20+');
  await expect(block).toContainText('После «+» нужно целое число');
  await expression.fill('1d20+4');
  await block.getByRole('button', { name: 'Сохранить блок' }).click();
  await expect(block.getByRole('heading', { name: 'Внимательность' })).toBeVisible();
  await expect(page.locator('.kms-savestate--saved')).toBeVisible();
  await block.getByRole('button', { name: 'Бросить' }).click();
  await expect(block.getByRole('group', { name: /^1d20\+4: \d+, плюс 4, итого \d+$/ })).toBeVisible();
  await page.goto('/w/chronicles/page/chronicle?scenario=member');
  const plain = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
  await plain.click();
  await slash(page, 'бросок');
  await expect(page.getByRole('option')).toHaveCount(0);
});

test('S09-B6 the dice block keeps five rolls and readers roll without editing', async ({ page }) => {
  await page.goto('/w/campaign/page/world?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
  await body.click();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await slash(page, 'бросок');
  await page.keyboard.press('Enter');
  await expect(page.locator('.kms-savestate--saved')).toBeVisible();
  const block = page.locator('.kms-diceblock');
  for (let roll = 0; roll < 6; roll++) {
    await block.getByRole('button', { name: 'Бросить' }).click();
    await expect(block.locator('.kms-diceblock__history li')).toHaveCount(
      Math.min(roll, 4),
    );
  }
  await page.goto('/w/campaign/page/world?scenario=member,team');
  const reader = page.locator('.kms-diceblock');
  await expect(reader.getByRole('button', { name: 'Изменить блок' })).toHaveCount(0);
  await reader.getByRole('button', { name: 'Бросить' }).click();
  await expect(reader).toContainText('Борис');
});

test('MVP-7 @firefox the GM board opens from the session, keeps its camera, and players see only the shared board', async ({
  page,
}) => {
  await page.goto(session14 + '?scenario=owner,team');
  await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
  await expect(page).toHaveURL(/\/board\/gm/);
  await page.getByRole('button', { name: 'Увеличить' }).press('Enter');
  const card = page.getByRole('link', { name: /Илмар Ворс/ });
  const before = await card.boundingBox();
  const nav = page.getByRole('link', { name: 'Открыть навигацию пространства' });
  await nav.click();
  await expect(page.locator('.kms-board-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.kms-board-drawer')).toHaveCount(0);
  const access = page.getByRole('link', { name: 'Только вы' });
  await access.click();
  await expect(page.getByRole('dialog', { name: /Доступ к доске/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(access).toBeFocused();
  await chatButton(page).click();
  await expect(chat(page)).toBeVisible();
  await chatButton(page).click();
  await expect(chat(page)).toBeHidden();
  expect(await card.boundingBox()).toEqual(before);
  await expect(page.locator('.kms-board__zoomvalue')).toHaveText('125 %');
  await page.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(/session-14/);

  await openBoard(page, 'map', 'owner,team');
  await page.getByRole('link', { name: 'Все участники · могут читать' }).click();
  await page.getByRole('combobox', { name: 'Остальные участники' }).selectOption('none');
  await expect(page.getByRole('link', { name: 'Выбранные участники' })).toBeVisible();
  const player = await page.context().newPage();
  await player.goto(boardUrl('gm', 'member,team'));
  await expect(player.getByRole('heading', { name: 'Нет доступа к этой доске' })).toBeVisible();
  await player.goto(boardUrl('map', 'member,team'));
  await expect(player.getByRole('heading', { name: 'Нет доступа к этой доске' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Остальные участники' }).selectOption('read');
  await expect(page.getByRole('link', { name: 'Все участники · могут читать' })).toBeVisible();
  // The player's open tab shows the published board after a refresh.
  await player.reload();
  await expect(player.getByText('Только просмотр')).toBeVisible();
});

test('MVP-15 @firefox board chat and dice: audiences, the hidden form, /roll, the filter, invalid input and the pin', async ({
  page,
}) => {
  await openBoard(page);
  await chatButton(page).click();
  await expect(chat(page).getByText('Видите только вы')).toBeVisible();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  await chat(page).getByRole('button', { name: /Открыть бросок кубиков/ }).click();
  const field = chat(page).getByRole('textbox', { name: 'Выражение броска' });
  await expect(field).toBeFocused();
  const modified = chat(page).getByRole('group', { name: /^1d20\+3: \d+, плюс 3, итого \d+$/ });
  const earlier = await modified.count();
  await field.fill('1d20+3');
  await field.press('Enter');
  await expect(modified).toHaveCount(earlier + 1);
  await expect(message(page)).toBeFocused();
  await message(page).fill('/roll 2d');
  await message(page).press('Enter');
  await expect(message(page)).toHaveValue('/roll 2d');
  await expect(chat(page).getByRole('alert')).toContainText('Нужен вид NdM+K');
  await expect(chat(page).getByRole('group', { name: /^2d:/ })).toHaveCount(0);
  const pairs = chat(page).getByRole('group', { name: /^2d6:/ });
  const before = await pairs.count();
  await message(page).fill('/roll 2d6');
  await message(page).press('Enter');
  await expect(pairs).toHaveCount(before + 1);
  await message(page).fill('Пометка без броска');
  await message(page).press('Enter');
  await chat(page).getByRole('button', { name: 'Только броски' }).click();
  await expect(chat(page).getByRole('log')).not.toContainText('Пометка без броска');
  await chat(page).getByRole('button', { name: 'Только броски' }).click();

  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  const pinned = page.waitForResponse((r) => r.url().includes('/preferences') && r.request().method() === 'PUT');
  await chat(page).getByRole('button', { name: 'Закрепить в чатах пространства' }).click();
  await pinned;
  // The pin is stored per member and per workspace: the same member elsewhere and another member here stay unpinned.
  const pins = await page.evaluate(async () => {
    const read = async (workspace: string, account: string) =>
      (
        await (
          await fetch('/api/workspaces/' + workspace + '/preferences', {
            headers: { 'x-kms-demo-account': account, 'x-kms-demo-scenario': 'team' },
          })
        ).json()
      ).dicePinned;
    return [await read('campaign', 'owner'), await read('one-shots', 'owner'), await read('campaign', 'boris')];
  });
  expect(pins).toEqual([true, false, false]);
  await page.reload();
  await chatButton(page).click();
  await expect(chat(page).getByText('Закреплено')).toBeVisible();
  await openBoard(page, 'map', 'owner,team');
  await chatButton(page).click();
  await expect(chat(page)).toContainText('— все, кто может открыть доску');
  await expect(chat(page).getByText('Закреплено')).toBeVisible();
  await openBoard(page, 'map', 'member,team');
  await chatButton(page).click();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
  await openBoard(page, 'plot', 'owner,team', 'one-shots');
  await chatButton(page).click();
  await expect(chat(page).getByRole('button', { name: 'Меню чата' })).toHaveCount(0);
  await message(page).fill('/roll 1d20');
  await message(page).press('Enter');
  await expect(chat(page).getByRole('group', { name: /^1d20:/ })).toHaveCount(0);
  await openBoard(page);
  await chatButton(page).click();
  await chat(page).getByRole('button', { name: 'Меню чата' }).click();
  const unpinned = page.waitForResponse((r) => r.url().includes('/preferences') && r.request().method() === 'PUT');
  await chat(page).getByRole('button', { name: 'Открепить в чатах пространства' }).click();
  await unpinned;
  await page.reload();
  await chatButton(page).click();
  await expect(chat(page).getByRole('textbox', { name: 'Выражение броска' })).toHaveCount(0);
});

test(
  'S09-B13 B-17-01 @firefox moving only the image keeps the text and card coordinates after reload at the same zoom',
  caseMeta('US-17', 'B-17-01'),
  async ({ page }) => {
    await newSession(page);
    await page.getByRole('button', { name: 'Открыть экран мастера' }).click();
    await expect(page.getByText('Доска пуста')).toBeVisible();
    const surface = page.locator('.kms-board__surface');
    const box = (await surface.boundingBox())!;
    await tools(page).getByRole('button', { name: 'Текст' }).click();
    await page.mouse.click(box.x + 160, box.y + 80);
    await page.keyboard.type('Точка сбора');
    await page.keyboard.press('Enter');
    await tools(page).getByRole('button', { name: 'Страница или запись' }).click();
    const picker = page.getByRole('combobox', { name: 'Добавить на доску' });
    await picker.fill('Илмар');
    await picker.press('Enter');
    await tools(page).getByRole('button', { name: 'Изображение' }).click();
    await page.getByRole('combobox', { name: 'Добавить на доску' }).press('Enter');
    const text = page.getByRole('note', { name: 'Текст: Точка сбора' });
    const card = page.getByRole('link', { name: /Илмар Ворс/ });
    const image = page.locator('.kms-bitem--image');
    await expect(image.locator('img')).toBeVisible();
    await expect(saved(page)).toBeVisible();
    await page.reload();
    await expect(image.locator('img')).toBeVisible();
    const zoom = () => page.locator('.kms-board__zoomvalue').innerText();
    const startZoom = await zoom();
    expect(startZoom).toMatch(/^\d+ %$/);
    const before = {
      text: (await text.boundingBox())!,
      card: (await card.boundingBox())!,
      image: (await image.boundingBox())!,
    };
    await page.mouse.move(before.image.x + before.image.width / 2, before.image.y + before.image.height / 2);
    await page.mouse.down();
    await page.mouse.move(before.image.x + before.image.width / 2 + 120, before.image.y + before.image.height / 2 + 90, { steps: 6 });
    await page.mouse.up();
    await expect(saved(page)).toBeVisible();
    const moved = (await image.boundingBox())!;
    expect(moved.x - before.image.x).toBeGreaterThan(80);
    await page.reload();
    await expect(image.locator('img')).toBeVisible();
    expect(await zoom()).toBe(startZoom);
    const after = {
      text: (await text.boundingBox())!,
      card: (await card.boundingBox())!,
      image: (await image.boundingBox())!,
    };
    for (const key of ['text', 'card'] as const) {
      expect(Math.abs(after[key].x - before[key].x)).toBeLessThan(2);
      expect(Math.abs(after[key].y - before[key].y)).toBeLessThan(2);
    }
    expect(Math.abs(after.image.x - moved.x)).toBeLessThan(2);
    expect(Math.abs(after.image.y - moved.y)).toBeLessThan(2);
    expect(after.image.width).toBeCloseTo(before.image.width, 0);
  },
);

test(
  'S09-B3 S09-B16 B-18-01 @firefox on a shared board the placeholder follows only the card access after each refresh',
  caseMeta('US-18', 'B-18-01'),
  async ({ page, context }) => {
    const lower = '/w/campaign/page/lower-city?scenario=owner,team';
    const setAccess = async (level: string) => {
      await page.goto(lower);
      await page.getByRole('button', { name: 'Доступ', exact: true }).click();
      const select = page.getByLabel(/^Доступ для Борис/);
      await select.selectOption(level);
      await expect(select).toHaveValue(level);
      await page.keyboard.press('Escape');
    };
    await setAccess('private');
    await openBoard(page, 'map', 'owner,team');
    await tools(page).getByRole('button', { name: 'Страница или запись' }).click();
    const picker = page.getByRole('combobox', { name: 'Добавить на доску' });
    await picker.fill('Нижний город');
    await page.getByRole('option').filter({ hasText: 'Нижний город' }).first().click();
    await expect(page.locator('.kms-board__surface').getByRole('link', { name: /Нижний город/ })).toBeVisible();
    await expect(saved(page)).toBeVisible();

    const member = await context.newPage();
    const placeholders = member.getByText('Нет доступа к материалу');
    const memberCard = member.locator('.kms-board__surface').getByRole('link', { name: /Нижний город/ });
    await openBoard(member, 'map', 'member,team');
    await expect(placeholders.first()).toBeVisible();
    const restricted = await placeholders.count();
    await expect(memberCard).toHaveCount(0);
    for (const [level, visible] of [
      ['read', true],
      ['private', false],
    ] as const) {
      await setAccess(level);
      await member.reload();
      await expect(member.getByRole('heading', { level: 1, name: 'Карта региона' })).toBeVisible();
      await expect(memberCard).toHaveCount(visible ? 1 : 0);
      await expect(placeholders).toHaveCount(visible ? restricted - 1 : restricted);
    }
  },
);

for (const [typed, normalized, min, max] of [
  ['1D6', '1d6', 1, 6],
  ['2D20+5', '2d20+5', 7, 45],
  ['2d6−2', '2d6-2', 0, 10],
] as const) {
  test(
    'S09-B9 B-21-01 @firefox ' + normalized + ' keeps its author, time, expression and a legal total after reload',
    caseMeta('US-21', 'B-21-01'),
    async ({ page }) => {
      await openBoard(page);
      await chatButton(page).click();
      await message(page).fill('/roll ' + typed);
      await message(page).press('Enter');
      const escaped = normalized.replace('+', '\\+');
      const name = new RegExp('^' + escaped + ': .*итого -?\\d+$');
      const roll = chat(page).getByRole('group', { name });
      await expect(roll).toHaveCount(1);
      await page.reload();
      await chatButton(page).click();
      await expect(roll).toHaveCount(1);
      const total = Number((await roll.getAttribute('aria-label'))!.match(/итого (-?\d+)$/)![1]);
      expect(total).toBeGreaterThanOrEqual(min);
      expect(total).toBeLessThanOrEqual(max);
      const entry = chat(page).getByRole('log').getByRole('listitem').filter({ has: page.getByRole('group', { name }) });
      await expect(entry).toContainText('Вика');
      await expect(entry).toContainText(/\d\d:\d\d/);
    },
  );
}

test(
  'S09-B4 B-59-01 @firefox two boards keep their own chat history and order, and the roll filter applies and clears on each',
  caseMeta('US-59', 'B-59-01'),
  async ({ page }) => {
    const boards = [
      { id: 'gm', scenario: 'owner', lines: ['Экран: первая реплика', 'Экран: вторая реплика'], roll: '1d4' },
      { id: 'map', scenario: 'owner,team', lines: ['Карта: первая реплика', 'Карта: вторая реплика'], roll: '1d8' },
    ];
    for (const board of boards) {
      await openBoard(page, board.id, board.scenario);
      await chatButton(page).click();
      for (const line of [board.lines[0], '/roll ' + board.roll, board.lines[1]]) {
        await message(page).fill(line);
        await message(page).press('Enter');
        await expect(message(page)).toHaveValue('');
      }
      await expect(chat(page).getByRole('log')).toContainText(board.lines[1]);
    }
    for (const [index, board] of boards.entries()) {
      const other = boards[1 - index];
      await openBoard(page, board.id, board.scenario);
      await chatButton(page).click();
      const log = chat(page).getByRole('log');
      const text = await log.innerText();
      expect(text.indexOf(board.lines[0])).toBeGreaterThanOrEqual(0);
      expect(text.indexOf(board.lines[0])).toBeLessThan(text.indexOf(board.lines[1]));
      for (const line of other.lines) await expect(log).not.toContainText(line);
      await expect(log.getByRole('group', { name: new RegExp('^' + other.roll + ':') })).toHaveCount(0);
      await chat(page).getByRole('button', { name: 'Только броски' }).click();
      await expect(log).not.toContainText(board.lines[0]);
      await expect(log.getByRole('group', { name: new RegExp('^' + board.roll + ':') })).toHaveCount(1);
      await chat(page).getByRole('button', { name: 'Все сообщения' }).click();
      await expect(log).toContainText(board.lines[0]);
      await expect(log).toContainText(board.lines[1]);
    }
  },
);
