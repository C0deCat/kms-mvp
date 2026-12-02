import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const phoneSize = { width: 390, height: 844 };
const boardUrl = (stem) => '/canvas/DS-Board-Phone-' + stem + '.dc.html';

async function openPhone(page, stem) {
  await page.setViewportSize(phoneSize);
  await page.goto(boardUrl(stem));
  await page.waitForFunction(() => window.__dc?.ready);
}

test('phone board drags and pinches the scene, with directional and keyboard controls', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: phoneSize, hasTouch: true, isMobile: true });
  try {
    const page = await context.newPage();
    await openPhone(page, 'Gm');
    const surface = page.locator('.kms-board__surface');
    const initial = await surface.getAttribute('style');
    const touch = await context.newCDPSession(page);
    const send = (type, touchPoints) => touch.send('Input.dispatchTouchEvent', { type, touchPoints });

    await send('touchStart', [{ id: 1, x: 120, y: 650 }]);
    await send('touchMove', [{ id: 1, x: 215, y: 570 }]);
    await send('touchEnd', []);
    await expect(surface).not.toHaveAttribute('style', initial);
    await expect(page.locator('.kms-board__zoomvalue')).toHaveText('100 %');

    await send('touchStart', [{ id: 1, x: 116, y: 639 }, { id: 2, x: 239, y: 639 }]);
    await send('touchMove', [{ id: 1, x: 77, y: 639 }, { id: 2, x: 277, y: 639 }]);
    await send('touchEnd', []);
    await expect(page.locator('.kms-board__zoomvalue')).not.toHaveText('100 %');

    await page.getByRole('button', { name: 'Показать всю доску' }).tap();
    const fitted = await surface.getAttribute('style');
    const card = page.getByRole('link', { name: /Илмар Ворс/ });
    const area = await page.locator('[data-board-camera]').boundingBox();
    const cardBounds = await card.boundingBox();
    expect(cardBounds.width).toBeGreaterThanOrEqual(44);
    expect(cardBounds.height).toBeGreaterThanOrEqual(44);
    expect(cardBounds.x + cardBounds.width).toBeLessThanOrEqual(area.x + area.width);
    await page.getByRole('button', { name: 'Перемещение по доске' }).tap();
    await page.getByRole('button', { name: 'Перейти правее' }).tap();
    await expect(surface).not.toHaveAttribute('style', fitted);
    await page.locator('[data-board-camera]').press('0');
    await expect(surface).toHaveAttribute('style', fitted);
    await expect(page.getByRole('link', { name: /Илмар Ворс/ })).toHaveAttribute('href', '#artboard-DS-Board-Phone-Peek');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    await expect(page.getByRole('toolbar', { name: 'Инструменты доски' })).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test('phone session, board, chat and card preview keep the original camera and draft', async ({ page }) => {
  await page.setViewportSize({ width: 1160, height: 940 });
  await page.goto('/#artboard-DS-Session-Phone-Plan');
  const panel = (id) => page.frameLocator('iframe[title="/canvas/DS-' + id + '.dc.html"]');
  const gm = panel('Board-Phone-Gm');
  await panel('Session-Phone-Plan').getByRole('link', { name: 'Открыть экран мастера', exact: true }).click();
  await expect(gm.getByRole('heading', { name: 'Сессия 14 · экран мастера' })).toBeVisible();
  await gm.getByRole('button', { name: 'Увеличить' }).click();
  const surface = gm.locator('.kms-board__surface');
  const camera = await surface.getAttribute('style');

  await gm.getByRole('link', { name: 'Открыть чат' }).click();
  const chat = panel('Board-Phone-GmChat');
  await expect(chat.locator('.kms-board__surface')).toHaveAttribute('style', camera);
  await expect(chat.locator('.kms-phone-board__backdrop')).toHaveAttribute('inert', '');
  await expect(chat.getByRole('region', { name: 'Доска' })).toHaveCount(0);
  await chat.getByRole('textbox', { name: 'Сообщение' }).fill('Черновик для проверки');
  await chat.getByRole('link', { name: /Открыть карточку/ }).click();
  const peek = panel('Board-Phone-PeekFromChat');
  await expect(peek.getByRole('heading', { name: 'Илмар Ворс' })).toBeVisible();
  await peek.getByRole('link', { name: 'К чату' }).click();
  await expect(chat.getByRole('textbox', { name: 'Сообщение' })).toHaveValue('Черновик для проверки');
  await chat.getByRole('link', { name: 'Закрыть чат' }).click();
  await expect(surface).toHaveAttribute('style', camera);
  await gm.getByRole('button', { name: 'Показать всю доску' }).click();
  await gm.getByRole('link', { name: /Илмар Ворс/ }).click();
  await panel('Board-Phone-Peek').getByRole('link', { name: 'К доске' }).click();
  await gm.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(/#artboard-DS-Session-Phone-Plan$/);

  await page.goto('/#artboard-DS-Session-Phone-Empty');
  await panel('Session-Phone-Empty').getByRole('link', { name: 'Открыть экран мастера', exact: true }).click();
  const created = panel('Board-Phone-Created');
  await expect(created.getByText('Доска создана', { exact: true })).toBeVisible();
  await created.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(/#artboard-DS-Session-Phone-Empty$/);
});

test('phone chat posts rolls once, protects invalid drafts and keeps pinning personal', async ({ page }) => {
  await openPhone(page, 'GmChat');
  const message = page.getByRole('textbox', { name: 'Сообщение' });
  const dice = page.getByRole('textbox', { name: 'Выражение броска' });
  const log = page.getByRole('log');
  await expect(dice).toHaveCount(0);
  await message.fill('/roll');
  await message.press('Enter');
  await expect(dice).toBeFocused();
  await dice.fill('d0+x');
  await dice.press('Enter');
  await expect(dice).toHaveAttribute('aria-invalid', 'true');
  await expect(dice).toHaveValue('d0+x');
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(2);
  await dice.fill('1d4');
  await page.getByRole('button', { name: 'Бросить', exact: true }).click();
  await expect(dice).toHaveCount(0);
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(3);
  await message.fill('/roll d0+x');
  await message.press('Enter');
  await expect(message).toHaveValue('/roll d0+x');
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(3);
  await message.fill('/roll 2d20+5');
  await message.press('Enter');
  await page.getByRole('button', { name: 'Только броски' }).click();
  await expect(log.locator('li')).toHaveCount(4);

  await page.getByRole('button', { name: 'Меню чата' }).click();
  await page.getByRole('button', { name: 'Закрепить в чатах пространства', exact: true }).click();
  await openPhone(page, 'GroupChat');
  await expect(dice).toBeVisible();
  await page.getByRole('button', { name: 'Меню чата' }).click();
  await page.getByRole('button', { name: 'Открепить в чатах пространства', exact: true }).click();
  await openPhone(page, 'PlayerChat');
  await expect(dice).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Сообщение' }).fill('/roll 1d8');
  await page.getByRole('button', { name: 'Отправить' }).click();
  await expect(log.getByText('1d8', { exact:true })).toBeVisible();
  await openPhone(page, 'NoModule');
  await expect(page.getByRole('button', { name: 'Меню чата' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Только броски' })).toHaveCount(0);
  await expect(message).toBeVisible();

  for (const stem of ['DiceOpen', 'DicePinned', 'PlayerDice', 'RollError']) {
    await openPhone(page, stem);
    const composer = await page.locator('.kms-chat__composer').boundingBox();
    const send = await page.getByRole('button', { name: 'Отправить', exact: true }).boundingBox();
    expect(send.y + send.height, stem).toBeLessThanOrEqual(composer.y + composer.height);
    const form = await page.locator('.kms-dicecomposer').boundingBox();
    const detail = await (stem === 'RollError'
      ? page.locator('.kms-dicecomposer__help--error')
      : page.getByRole('button', { name: 'Выбрать d100' })).boundingBox();
    expect(detail.y + detail.height, stem).toBeLessThanOrEqual(form.y + form.height);
  }
});

test('player board and denial fixtures carry no restricted data', async ({ page }) => {
  const root = path.resolve('design/canvas-phone/project');
  for (const file of fs.readdirSync(root).filter((file) => /^DS-Board-Phone-/.test(file))) {
    const raw = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, id] of raw.matchAll(/#artboard-(DS-[\w-]+)/g)) {
      expect(id, file).toContain('-Phone');
      expect(fs.existsSync(path.join(root, id + '.dc.html')), file + ' → ' + id).toBe(true);
    }
    if (!/^DS-Board-Phone-(?:Player\w*|NoAccess)\.dc\.html$/.test(file)) continue;
    expect(raw, file).not.toMatch(/Ночной дозорный|Видели у моста ночью|Олег опаздывает|Тайный ход|Сессия (14|15) · экран мастера|DS-Board-Phone-(?:Gm|WatchPeek|Created)/);
  }
  await openPhone(page, 'Player');
  await expect(page.getByText('Нет доступа к материалу', { exact: true })).toBeVisible();
  await expect(page.getByText('Только просмотр', { exact: true })).toBeVisible();
  await openPhone(page, 'NoAccess');
  await expect(page.getByText('Нет доступа к этой доске')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Доска' })).toHaveCount(0);
});

test('phone page dice keeps the result and history on the corresponding block', async ({ page }) => {
  await openPhone(page, 'DiceBlock');
  const hp = page.getByRole('region', { name: 'Хиты Илмара' });
  const check = page.getByRole('region', { name: 'Проницательность' });
  const roll = hp.getByRole('button', { name: 'Бросить', exact: true });
  await expect(hp.getByRole('listitem')).toHaveCount(3);
  await roll.click();
  await expect(hp.getByRole('listitem')).toHaveCount(4);
  await expect(check.getByRole('listitem')).toHaveCount(1);
  await expect(hp.getByRole('status')).toBeVisible();
});

test('phone page dice validates and saves the selected block expression', async ({ page }) => {
  await openPhone(page, 'DiceSetup');
  const label = page.getByRole('textbox', { name: 'Название' });
  const expression = page.getByRole('textbox', { name: 'Выражение' });
  await label.fill('Проверка броска');
  await expression.fill('1d8+');
  await page.getByRole('link', { name: 'Сохранить блок' }).click();
  await expect(expression).toHaveAttribute('aria-invalid', 'true');
  await expect(expression).toHaveValue('1d8+');
  await expect(page.getByRole('button', { name: 'Сохранить блок' })).toHaveAttribute('aria-disabled', 'true');
  await expression.fill('2d6+2');
  await page.getByRole('link', { name: 'Сохранить блок' }).click();
  await openPhone(page, 'DiceAdded');
  const block = page.getByRole('region', { name: 'Проверка броска' });
  await expect(block.getByText('2d6+2', { exact: true })).toBeVisible();
  for (let count = 0; count < 6; count++) await block.getByRole('button', { name: 'Бросить', exact: true }).click();
  await expect(block.getByRole('listitem')).toHaveCount(5);
  await openPhone(page, 'DiceBlock');
  await expect(block.getByRole('listitem')).toHaveCount(5);
});
