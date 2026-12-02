import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const settings = (state = '') => 'Settings-Phone' + (state ? '-' + state : '');

async function openPreview(page, id) {
  await page.setViewportSize({ width: 1160, height: 940 });
  await page.goto('/#artboard-DS-' + id);
  return frame(page, id);
}

function frame(page, id) {
  return page.frameLocator('iframe[title="/canvas/DS-' + id + '.dc.html"]');
}

test('phone settings lists one section per row and keeps workspace actions out of the member path', async ({ page }) => {
  const drawer = await openPreview(page, 'Home-Phone-Drawer');
  await drawer.getByRole('link', { name: 'Настройки', exact: true }).click();
  const owner = frame(page, settings());
  const account = owner.getByRole('link', { name: 'Аккаунт' });
  const kms = owner.getByRole('link', { name: 'KMS' });
  const accountBox = await account.boundingBox();
  const kmsBox = await kms.boundingBox();
  expect(accountBox.x).toBe(kmsBox.x);
  expect(accountBox.width).toBe(kmsBox.width);
  expect(accountBox.y + accountBox.height).toBeLessThanOrEqual(kmsBox.y);
  await owner.getByRole('link', { name: 'Экспорт' }).click();
  await frame(page, settings('ExportStart')).getByRole('link', { name: 'Подготовить архив' }).click();
  await expect(frame(page, settings('Export')).getByText('Готовим архив')).toBeVisible();

  const player = await openPreview(page, 'Board-Phone-PlayerNav');
  await player.getByRole('link', { name: 'Настройки', exact: true }).click();
  const member = frame(page, settings('MemberList'));
  await expect(member.getByRole('link', { name: 'Экспорт' })).toHaveCount(0);
  await member.getByRole('link', { name: 'Участники' }).click();
  const roster = frame(page, settings('MemberPeople'));
  await expect(roster.getByText('Только просмотр', { exact: true })).toBeVisible();
  await expect(roster.getByRole('link', { name: /отозвать|пригласить/i })).toHaveCount(0);

  const helper = await openPreview(page, settings('Helper'));
  await expect(helper.getByText('Доступно на компьютере с помощником', { exact: true })).toBeVisible();
  await expect(helper.getByRole('link', { name: /подключить|скачать/i })).toHaveCount(0);
});

test('phone settings validates invite addresses and preserves the selected action on confirmation', async ({ page }) => {
  const roster = await openPreview(page, settings('Members'));
  await roster.getByRole('link', { name: 'Пригласить участника' }).click();
  const invite = frame(page, settings('InviteStart'));
  const address = invite.getByRole('textbox', { name: 'Электронная почта' });
  await address.fill('invalid@');
  await invite.getByRole('button', { name: 'Отправить приглашение' }).click();
  await expect(address).toHaveAttribute('aria-invalid', 'true');
  await expect(address).toHaveValue('invalid@');
  await address.fill('tester@example.test');
  await invite.getByRole('button', { name: 'Отправить приглашение' }).click();
  const sent = frame(page, settings('InviteSent'));
  await expect(sent.getByText('tester@example.test', { exact: true })).toBeVisible();
  await sent.getByRole('link', { name: 'Отменить приглашение: tester@example.test' }).click();
  const dialog = frame(page, settings('InviteCancelledAsk')).getByRole('alertdialog');
  await expect(dialog.getByText('tester@example.test', { exact: true })).toBeVisible();
  await dialog.getByRole('link', { name: 'Отменить приглашение' }).click();
  const cancelled = frame(page, settings('InviteCancelled'));
  await expect(cancelled.getByText('Нет ожидающих приглашений')).toBeVisible();

  const beforeRevoke = await openPreview(page, settings('Members'));
  await beforeRevoke.getByRole('link', { name: 'Отозвать доступ: Борис' }).click();
  const revoke = frame(page, settings('Revoke'));
  await expect(revoke.locator('.kms-phone-board__backdrop')).toHaveAttribute('inert', '');
  const confirm = revoke.getByRole('alertdialog');
  await expect(confirm).toContainText('Его личные заметки останутся в пространстве.');
  await confirm.getByRole('link', { name: 'Отменить', exact: true }).click();
  await expect(beforeRevoke.getByText('Борис', { exact: true })).toBeVisible();
  await beforeRevoke.getByRole('link', { name: 'Отозвать доступ: Борис' }).click();
  await confirm.getByRole('link', { name: 'Отозвать доступ', exact: true }).click();
  const result = frame(page, settings('Revoked'));
  await expect(result.getByText('Доступ Бориса отозван')).toBeVisible();
  await expect(result.getByText('Борис', { exact: true })).toHaveCount(0);
  await expect(result.getByText('Олег', { exact: true })).toBeVisible();
});

test('phone AI keeps failed inputs, offers a manual model and never calls a provider in the workbench', async ({ page }) => {
  const providerRequests = [];
  page.on('request', (request) => {
    if (/api\.openai\.com|provider\.example\.invalid/.test(request.url())) providerRequests.push(request.url());
  });
  const ai = await openPreview(page, settings('AI'));
  const key = ai.getByLabel('Ключ API', { exact: true });
  const check = ai.getByRole('button', { name: 'Проверить подключение' });
  await key.fill('demo-rejected');
  await check.click();
  await expect(key).toHaveAttribute('aria-invalid', 'true');
  await expect(key).toHaveValue('demo-rejected');
  await expect(key).toBeFocused();
  await ai.getByRole('combobox', { name: 'Провайдер' }).selectOption('compatible');
  const address = ai.getByRole('textbox', { name: 'Адрес API' });
  await address.fill('https://provider.example.invalid/v1');
  await key.fill('example-only');
  await check.click();
  await expect(address).toHaveAttribute('aria-invalid', 'true');
  await expect(address).toHaveValue('https://provider.example.invalid/v1');
  await expect(key).toHaveValue('example-only');
  await ai.getByRole('combobox', { name: 'Провайдер' }).selectOption('openai');
  await key.fill('example-only');
  await check.click();
  await expect(ai.getByText('Подключено', { exact: true })).toBeVisible();
  await expect(key).toHaveCount(0);
  await ai.getByRole('combobox', { name: 'Распознавание речи · модель' }).selectOption('__manual');
  const manual = ai.getByRole('textbox', { name: 'Распознавание речи · ID модели' });
  await expect(manual).toBeFocused();
  await manual.fill('example/speech');
  await expect(manual).toHaveValue('example/speech');
  expect(providerRequests).toEqual([]);
});

for (const [origin, setup, end, button, marker] of [
  ['Audio-Phone-NoAI', 'AudioAI', 'Audio-Phone-Start', 'Вернуться к аудиофайлу', 'Сессия 14.m4a · 184 МБ'],
  ['Audio-Phone-FileNoAI', 'FileAI', 'Audio-Phone-FileStart', 'Вернуться к аудиофайлу', 'Голоса NPC.m4a · 22 МБ'],
  ['Transcript-Phone-NoAI', 'RecapAI', 'Transcript-Phone-AIRestored', 'Вернуться к транскрипту', 'Я передаю ему письмо из Вейрмута и печать гильдии.'],
  ['Search-Phone-NoAI', 'SearchAI', 'Search-Phone', 'Вернуться к поиску', null],
]) {
  test('AI recovery returns to the same phone context from ' + origin, async ({ page }) => {
    const start = await openPreview(page, origin);
    await start.getByRole('link', { name: 'Подключить AI', exact: true }).click();
    const ai = frame(page, settings(setup));
    const back = ai.getByRole('link', { name: 'К исходному экрану' });
    await expect(back).toHaveAttribute('href', '#artboard-DS-' + origin);
    await ai.getByRole('link', { name: 'Отменить', exact: true }).click();
    await expect(page).toHaveURL(new RegExp('#artboard-DS-' + origin + '$'));
    await start.getByRole('link', { name: 'Подключить AI', exact: true }).click();
    await ai.getByLabel('Ключ API', { exact: true }).fill('example-only');
    await ai.getByRole('button', { name: 'Проверить подключение' }).click();
    await expect(back).toHaveAttribute('href', '#artboard-DS-' + end);
    await ai.getByRole('link', { name: button, exact: true }).click();
    const restored = frame(page, end);
    if (marker) await expect(restored.getByText(marker, { exact: true })).toBeVisible();
    else await expect(restored.getByRole('searchbox')).toHaveValue('короткий отдых');
  });
}

test('phone AI recovery is unavailable when the provider lacks a model for the task', async ({ page }) => {
  const ai = await openPreview(page, settings('AudioAI'));
  await ai.getByRole('combobox', { name: 'Провайдер' }).selectOption('anthropic');
  await ai.getByLabel('Ключ API', { exact: true }).fill('example-only');
  await ai.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(ai.getByText('Для этой задачи нужна модель', { exact: true })).toBeVisible();
  await expect(ai.getByRole('link', { name: 'Вернуться к аудиофайлу' })).toHaveCount(0);
  await expect(ai.getByRole('link', { name: 'К исходному экрану' })).toHaveAttribute('href', '#artboard-DS-Audio-Phone-NoAI');
});

test('phone Settings anchors resolve and member fixtures contain no owner-only actions or invites', async () => {
  const root = path.resolve('design/canvas-phone/project');
  for (const file of fs.readdirSync(root).filter((file) => /^DS-Settings-Phone/.test(file))) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, id] of html.matchAll(/#artboard-(DS-[\w-]+)/g)) {
      expect(id, file).toContain('-Phone');
      expect(fs.existsSync(path.join(root, id + '.dc.html')), file + ' → ' + id).toBe(true);
    }
    if (/-Member[A-Z]/.test(file)) expect(html, file).not.toMatch(/ira@example\.test|vika@example\.test|DS-Settings-Phone-(?:Invite|Revoke|Export)/);
  }
});

test('rule source picker and version saving preserve the selected source and version', async ({ page }) => {
  const empty = await openPreview(page, settings('ModuleEmpty'));
  await empty.getByRole('link', { name: 'Добавить источник' }).click();
  await frame(page, settings('ModuleSource')).getByRole('menuitem', { name: /Player’s Handbook/ }).click();
  const added = frame(page, settings('ModuleAddedBook'));
  const selected = added.getByRole('combobox', { name: 'Player’s Handbook · версия' });
  await expect(added.getByRole('combobox', { name: 'Basic Rules · версия' })).toHaveCount(0);
  await selected.selectOption('2014');
  await added.getByRole('button', { name: 'Сохранить версии' }).click();
  const saved = frame(page, settings('ModuleBookSaved'));
  await expect(saved.getByText('Версия источника сохранена')).toBeVisible();
  await expect(saved.getByRole('combobox', { name: 'Player’s Handbook · версия' })).toHaveValue('2014');
});

test('a member can cancel or confirm disconnecting their active AI connection', async ({ page }) => {
  const connection = await openPreview(page, settings('MemberAI'));
  const provider = connection.getByLabel('Провайдер');
  await provider.selectOption('anthropic');
  await connection.getByLabel('Ключ API', { exact: true }).fill('example-only');
  await connection.getByRole('button', { name: 'Проверить подключение' }).click();
  const model = connection.getByRole('combobox', { name: 'Тексты и краткое содержание · модель' });
  await model.selectOption('claude-haiku');

  const disconnect = connection.getByRole('button', { name: 'Отключить', exact: true });
  const confirm = connection.getByRole('alertdialog');
  const cancel = confirm.getByRole('button', { name: 'Отменить', exact: true });
  await disconnect.click();
  await expect(confirm.getByText('Anthropic', { exact: true })).toBeVisible();
  await expect(cancel).toBeFocused();
  await cancel.click();
  await expect(disconnect).toBeFocused();
  await expect(model).toHaveValue('claude-haiku');
  await expect(connection.getByRole('status').getByText('Anthropic', { exact: true })).toBeVisible();

  await disconnect.click();
  await cancel.press('Escape');
  await expect(confirm).toBeHidden();
  await expect(model).toHaveValue('claude-haiku');

  await disconnect.click();
  await confirm.getByRole('button', { name: 'Отключить AI', exact: true }).click();
  await expect(connection.getByRole('button', { name: 'Проверить подключение' })).toBeVisible();
  await expect(provider).toBeFocused();
});
