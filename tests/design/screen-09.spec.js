import { expect, test } from '@playwright/test';

async function openBoard(page, stem) {
  await page.goto(`/canvas/DS-Board-${stem}.dc.html`);
  await page.waitForFunction(() => window.__dc?.ready);
}

test('session and board overlays preserve the canvas and return to their origins', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#artboard-DS-Session-Empty');
  const panel = (id) => page.frameLocator(`iframe[title="/canvas/DS-${id}.dc.html"]`);
  const created = panel('Board-Created');
  await panel('Session-Empty').getByRole('link', { name: 'Открыть экран мастера' }).click();
  await expect(created.getByRole('heading', { name: 'Сессия 15 · экран мастера' })).toBeVisible();
  await expect(created.getByRole('complementary', { name: 'Чат' })).toHaveCount(0);
  await created.getByRole('link', { name: 'К плану сессии' }).click();
  await expect(page).toHaveURL(/#artboard-DS-Session-Empty$/);

  await page.goto('/#artboard-DS-Board-Gm');
  const gm = panel('Board-Gm');
  const canvas = gm.getByRole('region', { name: 'Доска' });
  await expect(canvas).toBeVisible();
  const initial = await canvas.evaluate((element) => element.getBoundingClientRect().toJSON());
  expect(initial).toMatchObject({ x: 0, y: 0, width: 1440, height: 900 });
  const note = gm.getByText('Сцена 1. Смотритель у сторожки ждёт письмо до заката.');
  const initialNote = await note.evaluate((element) => element.getBoundingClientRect().toJSON());

  await gm.getByRole('link', { name: 'Открыть чат' }).click();
  const chat = panel('Board-GmChat');
  const duringChat = await chat.getByText('Сцена 1. Смотритель у сторожки ждёт письмо до заката.')
    .evaluate((element) => element.getBoundingClientRect().toJSON());
  expect(duringChat).toEqual(initialNote);
  await chat.getByRole('textbox', { name: 'Сообщение' }).fill('/roll 1d4');
  await chat.getByRole('textbox', { name: 'Сообщение' }).press('Enter');
  await expect(chat.getByRole('log').getByText('1d4', { exact: true })).toBeVisible();
  await chat.getByRole('link', { name: /Илмар Ворс/ }).click();
  await panel('Board-PeekFromChat').getByRole('link', { name: 'Закрыть боковой просмотр' }).click();
  await expect(chat.getByRole('log').getByText('1d4', { exact: true })).toBeVisible();
  await chat.getByRole('complementary', { name: 'Чат' }).getByRole('link', { name: 'Закрыть чат' }).click();

  await gm.getByRole('link', { name: 'Только вы' }).click();
  const access = panel('Board-GmAccess').getByRole('dialog');
  await expect(access).toContainText('Нет доступа');
  await access.getByRole('link', { name: 'Закрыть настройки доступа' }).click();
  await gm.getByRole('link', { name: 'Открыть навигацию пространства' }).click();
  await expect(panel('Board-GmNav').getByRole('navigation', { name: 'Навигация по пространству' })).toBeVisible();
  await panel('Board-GmNav').getByRole('link', { name: 'Закрыть навигацию пространства' }).click();
  await gm.getByRole('link', { name: /Илмар Ворс/ }).click();
  await panel('Board-Peek').getByRole('link', { name: 'Закрыть боковой просмотр' }).click();
  await expect(page).toHaveURL(/#artboard-DS-Board-Gm$/);
});

test('dice can be opened and dismissed by keyboard and slash rolls post once', async ({ page }) => {
  await openBoard(page, 'GmChat');
  const message = page.getByRole('textbox', { name: 'Сообщение' });
  const expression = page.getByRole('textbox', { name: 'Выражение броска' });
  const menu = page.getByRole('button', { name: 'Меню чата' });
  const log = page.getByRole('log');
  await expect(expression).toHaveCount(0);
  await menu.press('Enter');
  await page.getByRole('button', { name: /Открыть бросок кубиков/ }).press('Enter');
  await expect(expression).toBeFocused();
  await expression.press('Escape');
  await expect(message).toBeFocused();

  await message.fill('/roll');
  await message.press('Enter');
  await expect(expression).toBeFocused();
  await expression.fill('d0+x');
  await expression.press('Enter');
  await expect(expression).toHaveAttribute('aria-invalid', 'true');
  await expect(expression).toHaveValue('d0+x');
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(2);
  await expression.fill('1d4');
  await expression.press('Enter');
  await expect(expression).toHaveCount(0);
  await expect(message).toBeFocused();
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(3);

  await message.fill('/roll d0+x');
  await message.press('Enter');
  await expect(message).toHaveValue('/roll d0+x');
  await expect(message).toHaveAttribute('aria-invalid', 'true');
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(3);
  await message.fill('/roll 2d20+5');
  await page.getByRole('button', { name: 'Отправить' }).click();
  await expect(log.locator('.kms-chatmsg--roll')).toHaveCount(4);
  await expect(log.getByText('2d20+5', { exact: true })).toBeVisible();
  await expect(expression).toHaveCount(0);
  await page.getByRole('button', { name: 'Только броски' }).click();
  await expect(log.locator('li')).toHaveCount(4);
});

test('pin persists per workspace member and plain chat has no dice extension', async ({ page }) => {
  await openBoard(page, 'GmChat');
  const expression = page.getByRole('textbox', { name: 'Выражение броска' });
  const menu = page.getByRole('button', { name: 'Меню чата' });
  await menu.click();
  await page.getByRole('button', { name: 'Закрепить в чатах пространства', exact: true }).click();
  await expect(expression).toBeFocused();
  await page.reload();
  await expect(expression).toBeVisible();
  await openBoard(page, 'GroupChat');
  await expect(expression).toBeVisible();
  await openBoard(page, 'PlayerChat');
  await expect(page.getByText('Только просмотр', { exact: true })).toBeVisible();
  await expect(page.getByText('Нет доступа к материалу')).toBeVisible();
  await expect(expression).toHaveCount(0);
  await openBoard(page, 'NoModule');
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Только броски' })).toHaveCount(0);

  await openBoard(page, 'GroupChat');
  await menu.click();
  await page.getByRole('button', { name: 'Открепить в чатах пространства', exact: true }).click();
  await openBoard(page, 'GmChat');
  await expect(expression).toHaveCount(0);
});

for (const width of [390, 800]) {
  test(`chat menu and header actions remain reachable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await openBoard(page, 'GmChat');
    const header = page.locator('.kms-pagehead--board');
    const chat = page.getByRole('complementary', { name: 'Чат' });
    const actions = header.getByRole('link', { name: 'Закрыть чат' });
    await actions.click({ trial: true });
    const headerPosition = await actions.boundingBox();
    const chatPosition = await chat.boundingBox();
    expect(headerPosition.y + headerPosition.height).toBeLessThan(chatPosition.y);
    await chat.getByRole('button', { name: 'Меню чата' }).click();
    const pin = chat.getByRole('button', { name: 'Закрепить в чатах пространства' });
    await pin.click({ trial: true });
    const pinPosition = await pin.boundingBox();
    expect(pinPosition.x).toBeGreaterThanOrEqual(chatPosition.x);
    expect(pinPosition.x + pinPosition.width).toBeLessThan(chatPosition.x + chatPosition.width);
  });
}
