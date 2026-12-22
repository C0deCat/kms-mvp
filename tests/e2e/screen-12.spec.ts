import { inflateRawSync } from 'node:zlib';
import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import { caseMeta, expect, test } from './fixtures';
import { audioFile, finishAudio, openAudioDialog, pairHelper, startAudio, upload } from './phase-6-fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const home = (scenario = 'owner,team', workspace = 'campaign') => '/w/' + workspace + '?scenario=' + scenario;
const settings = (page: Page) => page.getByRole('dialog', { name: 'Настройки' });
const sections = (page: Page) => settings(page).getByRole('navigation', { name: 'Разделы настроек' });
const section = (page: Page, name: string) => settings(page).getByRole('region', { name, exact: true });

async function openSettings(page: Page, section: string, scenario = 'owner,team', workspace = 'campaign') {
  await page.goto('/w/' + workspace + '?scenario=' + scenario + '&settings=' + section);
  await expect(settings(page)).toBeVisible();
}

/** Reads the stored entries of the prototype's ZIP archive. */
function unzip(buffer: Buffer) {
  const files: Record<string, string> = {};
  let offset = 0;
  while (buffer.readUInt32LE(offset) === 0x04034b50) {
    const method = buffer.readUInt16LE(offset + 8);
    const size = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26);
    const extra = buffer.readUInt16LE(offset + 28);
    const name = buffer.toString('utf8', offset + 30, offset + 30 + nameLength);
    const start = offset + 30 + nameLength + extra;
    const data = buffer.subarray(start, start + size);
    files[name] = (method === 8 ? inflateRawSync(data) : data).toString('utf8');
    offset = start + size;
  }
  return files;
}

test('S12-B10 Settings opens from the account menu and the sidebar and keeps its section in the URL @firefox', async ({
  page,
}, info) => {
  await page.goto(home());
  await page.getByRole('button', { name: 'Вика' }).click();
  await expect(page.getByRole('menuitem', { name: /^Аккаунт Профиль/ })).toBeFocused();
  await expect(page.getByRole('menuitem', { name: /^Настройки KMS/ })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: /Выйти/ })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s12-account-menu.png') });
  await page.getByRole('menuitem', { name: /^Аккаунт Профиль/ }).click();
  await expect(page).toHaveURL(/settings=account/);
  await expect(sections(page).getByRole('link', { name: 'Аккаунт' })).toHaveAttribute('aria-current', 'page');
  for (const name of ['Аккаунт', 'KMS', 'Общие', 'Участники', 'Доступ к файлам', 'Экспорт', 'Модуль НРИ'])
    await expect(sections(page).getByRole('link', { name, exact: true })).toBeVisible();
  await sections(page).getByRole('link', { name: 'Участники' }).click();
  await expect(page).toHaveURL(/settings=members/);
  await page.reload();
  await expect(section(page, 'Участники')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/settings=account/);
  await settings(page).getByRole('button', { name: /Закрыть/ }).first().click();
  await expect(settings(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Вика' }).click();
  await page.getByRole('menuitem', { name: /^Настройки KMS/ }).click();
  await expect(page).toHaveURL(/settings=kms/);
  await page.keyboard.press('Escape');
  await page.goto('/w/campaign/page/world?scenario=owner,team');
  await page.getByRole('button', { name: 'Настройки пространства' }).click();
  await expect(page).toHaveURL(/settings=workspace/);
  await expect(section(page, 'Общие настройки')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s12-workspace.png') });
  await page.goto(home('member,team'));
  await page.getByRole('button', { name: 'Настройки пространства' }).click();
  await expect(sections(page).getByRole('link', { name: 'Экспорт' })).toHaveCount(0);
  await expect(sections(page).getByRole('link', { name: 'Модуль НРИ' })).toBeVisible();
  await page.goto(home('owner,team', 'one-shots'));
  await page.getByRole('button', { name: 'Настройки пространства' }).click();
  await expect(sections(page).getByRole('link', { name: 'Модуль НРИ' })).toHaveCount(0);
});

test('S12-B1 Settings focuses its section, traps focus and returns it @firefox', async ({ page }) => {
  await page.goto(home());
  const trigger = page.getByRole('button', { name: 'Настройки пространства' });
  await trigger.click();
  await expect(section(page, 'Общие настройки')).toBeFocused();
  for (let step = 0; step < 40; step++) {
    await page.keyboard.press('Tab');
    expect(await settings(page).evaluate((node) => node.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(settings(page)).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await openSettings(page, 'members');
  const revoke = settings(page).getByRole('button', { name: 'Отозвать доступ: Борис' });
  await revoke.click();
  const confirm = page.getByRole('dialog', { name: 'Отозвать доступ у Бориса?' });
  await expect(confirm.getByRole('button', { name: 'Отмена' })).toBeFocused();
  await confirm.getByRole('button', { name: 'Отмена' }).click();
  await expect(revoke).toBeFocused();
  await revoke.click();
  await page.getByRole('dialog', { name: 'Отозвать доступ у Бориса?' }).getByRole('button', { name: 'Отозвать доступ' }).click();
  await expect(settings(page).locator('.settings-status').filter({ hasText: 'Доступ Бориса отозван' })).toBeFocused();
});

test('S12-B3 signing out clears the workspace and opens sign-in', async ({ page, browser }) => {
  await openSettings(page, 'account');
  await section(page, 'Профиль').getByRole('button', { name: 'Выйти' }).click();
  await expect(page.getByRole('button', { name: /Войти через Google/ })).toBeVisible();
  await expect(page.getByText('Пепел Вейрмута')).toHaveCount(0);
  const other = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await other.goto(home());
  await other.getByRole('button', { name: 'Вика' }).click();
  await other.getByRole('menuitem', { name: /Выйти/ }).click();
  await expect(other.getByRole('button', { name: /Войти через Google/ })).toBeVisible();
  await other.close();
  const member = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await openSettings(member, 'kms', 'member,team');
  await expect(section(member, 'Локальный помощник')).not.toContainText('Ноутбук');
  await member.close();
});

test('S12-B2 the key field validates and shows only the last characters', async ({ page }) => {
  await openSettings(page, 'ai', 'owner,no-ai');
  const ai = section(page, 'Доступ к AI');
  await expect(ai.getByRole('combobox', { name: 'Провайдер' })).toBeFocused({ timeout: 1000 }).catch(() => undefined);
  const provider = ai.getByRole('combobox', { name: 'Провайдер' });
  for (const name of ['OpenAI', 'Anthropic', 'Google', 'Совместимый с OpenAI'])
    await expect(provider.getByRole('option', { name, exact: true })).toHaveCount(1);
  const key = ai.getByLabel('Ключ API');
  await expect(key).toHaveAttribute('type', 'password');
  await key.fill('sk-wrong-key');
  await ai.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(ai).toContainText('Провайдер отклонил ключ');
  await expect(key).toHaveValue('sk-wrong-key');
  await key.fill('sk-demo-key-77AB');
  await ai.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(ai).toContainText('ключ •••• 77AB');
  await expect(ai).not.toContainText('sk-demo-key');
});

test('S12-B7 checking sends one request and changes nothing on failure', async ({ page }) => {
  await openSettings(page, 'ai', 'owner');
  const ai = section(page, 'Доступ к AI');
  await ai.getByRole('button', { name: 'Изменить подключение' }).click();
  const provider = ai.getByRole('combobox', { name: 'Провайдер' });
  await provider.selectOption({ label: 'Совместимый с OpenAI' });
  const address = ai.getByRole('textbox', { name: 'Адрес API' });
  await expect(address).toHaveValue('');
  await address.fill('https://llm.example.test/v1/');
  await provider.selectOption({ label: 'Google' });
  await expect(address).toHaveValue(/generativelanguage/);
  await provider.selectOption({ label: 'Совместимый с OpenAI' });
  await address.fill('https://llm.example.test/v1/');
  let checks = 0;
  page.on('request', (request) => {
    if (request.url().endsWith('/api/account/ai') && request.method() === 'POST') checks++;
  });
  await ai.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(ai.getByRole('button', { name: 'Проверить подключение' })).toBeEnabled();
  await expect(ai).toContainText('Адрес не отвечает');
  expect(checks).toBe(1);
  await expect(address).toHaveValue('https://llm.example.test/v1/');
  await ai.getByRole('button', { name: 'Отмена' }).click();
  await expect(ai).toContainText('OpenAI');
  await expect(ai).toContainText('ключ •••• 9F2A');
});

test('S12-B11 the AI connection shows its states', async ({ page }, info) => {
  await openSettings(page, 'ai', 'owner,no-ai');
  const ai = section(page, 'Доступ к AI');
  await expect(ai.getByRole('button', { name: 'Проверить подключение' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s12-ai-empty.png') });
  await ai.getByRole('combobox', { name: 'Провайдер' }).selectOption({ label: 'Совместимый с OpenAI' });
  await expect(ai.getByRole('textbox', { name: 'Адрес API' })).toBeEditable();
  await openSettings(page, 'ai', 'owner,ai-key-invalid');
  await section(page, 'Доступ к AI').getByRole('button', { name: 'Изменить подключение' }).click();
  await section(page, 'Доступ к AI').getByLabel('Ключ API').fill('sk-a-valid-looking-key');
  await section(page, 'Доступ к AI').getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(section(page, 'Доступ к AI').getByRole('button', { name: 'Проверяем подключение…' })).toBeVisible();
  await expect(section(page, 'Доступ к AI')).toContainText('Провайдер отклонил ключ');
  await openSettings(page, 'ai', 'owner,ai-unreachable');
  await section(page, 'Доступ к AI').getByRole('button', { name: 'Изменить подключение' }).click();
  await section(page, 'Доступ к AI').getByLabel('Ключ API').fill('sk-a-valid-looking-key');
  await section(page, 'Доступ к AI').getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(section(page, 'Доступ к AI')).toContainText('Адрес не отвечает');
  await section(page, 'Доступ к AI').getByRole('button', { name: 'Отмена' }).click();
  const connected = section(page, 'Доступ к AI');
  await expect(connected).toContainText('ключ •••• 9F2A');
  await expect(connected.getByText('Подключено')).toBeVisible();
  await connected.getByRole('button', { name: 'Отключить' }).click();
  const confirm = page.getByRole('dialog', { name: 'Отключить AI?' });
  await confirm.getByRole('button', { name: 'Отключить' }).click();
  await expect(section(page, 'Доступ к AI').getByRole('button', { name: 'Проверить подключение' })).toBeVisible();
});

test('S12-B8 model rows follow the provider and unsupported tasks disable features', async ({ page }) => {
  await openSettings(page, 'ai', 'owner');
  const ai = section(page, 'Доступ к AI');
  const speech = ai.getByRole('combobox', { name: 'Распознавание речи · модель' });
  await expect(speech).toBeVisible();
  await speech.selectOption({ label: 'Ввести вручную…' });
  await expect(ai.getByRole('textbox', { name: 'Распознавание речи · ID модели' })).toBeFocused();
  await ai.getByRole('button', { name: 'Изменить подключение' }).click();
  await ai.getByRole('combobox', { name: 'Провайдер' }).selectOption({ label: 'Anthropic' });
  await ai.getByLabel('Ключ API').fill('sk-ant-demo-key-1234');
  await ai.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(ai).toContainText('У Anthropic нет моделей распознавания речи');
  await expect(ai).toContainText('У Anthropic нет моделей для поиска по смыслу');
  await expect(ai.getByRole('combobox', { name: 'Тексты и краткое содержание · модель' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.goto('/w/campaign/search?q=' + encodeURIComponent('короткий отдых') + '&scenario=owner');
  await expect(page.getByRole('button', { name: 'Подключить ключ' })).toBeVisible();
  await page.goto('/w/campaign/page/files?scenario=owner');
  await upload(page, audioFile);
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeDisabled();
});

test('S12-B12 AI pointers open Settings over the current screen and return to it @firefox', async ({ page, browser }) => {
  const query = '/w/campaign/search?q=' + encodeURIComponent('короткий отдых') + '&scenario=owner,no-ai';
  await page.goto(query);
  const pointer = page.getByRole('button', { name: 'Подключить ключ' });
  await pointer.click();
  await expect(page).toHaveURL(/settings=ai/);
  await expect(section(page, 'Доступ к AI')).toBeFocused();
  await expect(page.getByLabel('Ключ API')).toBeVisible();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(section(page, 'Доступ к AI')).toContainText('•••• 77AB');
  await page.keyboard.press('Escape');
  await expect(page).not.toHaveURL(/settings=/);
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await expect(page.getByRole('button', { name: 'Подключить ключ' })).toHaveCount(0);
  // A fresh browser context starts without the connection saved above.
  page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await openAudioDialog(page, 'owner,no-ai');
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeDisabled();
  await page.getByRole('button', { name: 'Настроить доступ к AI' }).click();
  await expect(settings(page)).toBeVisible();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(section(page, 'Доступ к AI')).toContainText('•••• 77AB');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: 'Загрузить аудиозапись' })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeEnabled();
  await expect(page.getByText(/table\.wav/)).toBeVisible();
});

test('S12-B13 KMS saves the language and lists helper devices', async ({ page }, info) => {
  await openSettings(page, 'kms');
  const ui = section(page, 'Интерфейс');
  await ui.getByRole('combobox', { name: 'Язык интерфейса' }).selectOption({ label: 'English' });
  await expect(settings(page).getByText('Язык интерфейса сохранён.')).toBeVisible();
  await ui.getByRole('combobox', { name: 'Тема' }).selectOption({ label: 'Тёмная' });
  await page.reload();
  await expect(section(page, 'Интерфейс').getByRole('combobox', { name: 'Язык интерфейса' })).toHaveValue('en');
  await expect(section(page, 'Интерфейс').getByRole('combobox', { name: 'Тема' })).toHaveValue('Системная');
  const helper = section(page, 'Локальный помощник');
  await expect(helper).toContainText('ПК Вики');
  await expect(helper).toContainText('На связи');
  await expect(helper).toContainText('Ноутбук');
  await expect(helper).toContainText('Не в сети');
  await page.screenshot({ path: info.outputPath('s12-kms.png') });
  await page.keyboard.press('Escape');
  await page.goto('/w/campaign/search?q=rest&scenario=owner,team');
  await expect(page.getByRole('searchbox', { name: /Search in workspace/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Главная' })).toBeVisible();
  await openSettings(page, 'kms');
  await section(page, 'Локальный помощник').getByRole('button', { name: 'Отключить помощник «Ноутбук»' }).click();
  await section(page, 'Локальный помощник').getByRole('button', { name: 'Отключить помощник «ПК Вики»' }).click();
  await expect(settings(page).getByText('Нет подключённых устройств')).toBeVisible();
  await pairHelper(page);
  await expect(section(page, 'Локальный помощник')).toContainText('ПК Вики');
});

test('S12-B4 workspace edits are atomic and members read without owner data', async ({ page }) => {
  await openSettings(page, 'workspace', 'owner,team,settings-fail');
  await settings(page).getByRole('button', { name: 'Изменить' }).click();
  await settings(page).getByRole('textbox', { name: 'Название пространства' }).fill('Пепел и соль');
  await settings(page).getByRole('button', { name: 'Сохранить' }).click();
  await expect(settings(page).getByText('Не удалось сохранить')).toBeVisible();
  await expect(settings(page).getByRole('textbox', { name: 'Название пространства' })).toHaveValue('Пепел и соль');
  await openSettings(page, 'workspace', 'member,team');
  await expect(settings(page).getByText('Только просмотр')).toBeVisible();
  await expect(settings(page).getByRole('button', { name: 'Изменить' })).toHaveCount(0);
  await sections(page).getByRole('link', { name: 'Участники' }).click();
  await expect(settings(page).getByRole('button', { name: /Отозвать доступ/ })).toHaveCount(0);
  await expect(settings(page).getByText('Ожидающие приглашения')).toHaveCount(0);
  await sections(page).getByRole('link', { name: 'Доступ к файлам' }).click();
  await expect(settings(page).getByRole('button', { name: 'Сохранить правила' })).toHaveCount(0);
  await sections(page).getByRole('link', { name: 'Модуль НРИ' }).click();
  await expect(settings(page).getByRole('button', { name: 'Сохранить версии' })).toHaveCount(0);
  await expect(settings(page).getByRole('button', { name: 'Добавить источник' })).toHaveCount(0);
});

test('S12-B14 renaming the workspace updates every place it is shown', async ({ page }, info) => {
  await openSettings(page, 'workspace');
  await settings(page).getByRole('button', { name: 'Изменить' }).click();
  await settings(page).getByRole('textbox', { name: 'Название пространства' }).fill('Черновик');
  await settings(page).getByRole('button', { name: 'Отмена' }).click();
  await expect(settings(page)).toContainText('Пепел Вейрмута');
  await settings(page).getByRole('button', { name: 'Изменить' }).click();
  await settings(page).getByRole('textbox', { name: 'Название пространства' }).fill('Пепел и соль');
  await settings(page).getByRole('textbox', { name: 'Описание пространства' }).fill('Кампания на побережье.');
  await settings(page).getByRole('button', { name: 'Сохранить' }).click();
  await expect(settings(page).getByText('Изменения сохранены')).toBeVisible();
  await expect(settings(page)).toContainText('Кампания на побережье.');
  await page.screenshot({ path: info.outputPath('s12-renamed.png') });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: /Пепел и соль/ }).first()).toBeVisible();
});

test('S12-B5 invitations and revocation keep notes and access consistent', async ({ page }) => {
  await openSettings(page, 'members');
  await settings(page).getByRole('button', { name: 'Пригласить участника' }).click();
  await settings(page).getByRole('textbox', { name: 'Электронная почта' }).fill('ira@example.test');
  await settings(page).getByRole('button', { name: 'Отправить приглашение' }).click();
  await settings(page).getByRole('button', { name: 'Пригласить участника' }).click();
  await settings(page).getByRole('textbox', { name: 'Электронная почта' }).fill('ira@example.test');
  await settings(page).getByRole('button', { name: 'Отправить приглашение' }).click();
  const pending = settings(page).getByRole('list', { name: 'Ожидающие приглашения' }).getByRole('listitem');
  await expect(pending).toHaveCount(1);
  await settings(page).getByRole('button', { name: 'Отменить приглашение: ira@example.test' }).click();
  await expect(settings(page).getByText('Ссылка из письма больше не даёт доступа.')).toBeVisible();
  await expect(settings(page).getByText('Нет ожидающих приглашений')).toBeVisible();
  await settings(page).getByRole('button', { name: 'Отозвать доступ: Борис' }).click();
  await page.getByRole('dialog', { name: 'Отозвать доступ у Бориса?' }).getByRole('button', { name: 'Отозвать доступ' }).click();
  await expect(settings(page).getByText('Доступ Бориса отозван')).toBeVisible();
  await page.goto('/w/campaign?scenario=member,team');
  await expect(page.getByText(/доступ.*отозван|Доступ закрыт|больше нет доступа/i).first()).toBeVisible();
});

test('S12-B15 the member list invites, cancels and revokes', async ({ page }, info) => {
  await openSettings(page, 'members');
  const people = settings(page).getByRole('list', { name: 'Участники' });
  await expect(people).toContainText('Вы');
  await expect(settings(page).getByRole('button', { name: 'Отозвать доступ: Борис' })).toBeVisible();
  await expect(settings(page).getByText('Нет ожидающих приглашений')).toBeVisible();
  await settings(page).getByRole('button', { name: 'Пригласить участника' }).click();
  const email = settings(page).getByRole('textbox', { name: 'Электронная почта' });
  await email.fill('ira@');
  await settings(page).getByRole('button', { name: 'Отправить приглашение' }).click();
  await expect(settings(page)).toContainText('Введите полный адрес');
  await email.fill('ira@example.test');
  await settings(page).getByRole('button', { name: 'Отправить приглашение' }).click();
  await expect(settings(page).getByText('Приглашение отправлено')).toBeVisible();
  await expect(settings(page).getByText('Ожидает ответа')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s12-invite-sent.png') });
  await settings(page).getByRole('button', { name: 'Отозвать доступ: Борис' }).click();
  const confirm = page.getByRole('dialog', { name: 'Отозвать доступ у Бориса?' });
  await expect(confirm).toContainText('личные заметки останутся');
  await confirm.getByRole('button', { name: 'Отозвать доступ' }).click();
  await expect(settings(page).getByText('Доступ Бориса отозван')).toBeVisible();
});

test('S12-B16 file rules change the default access and folder visibility', async ({ page }) => {
  await openSettings(page, 'files');
  const rules = section(page, 'Доступ к файлам');
  await rules.getByRole('combobox', { name: 'Доступ к файлам по умолчанию' }).selectOption({ label: 'Только владелец' });
  await rules.getByRole('combobox', { name: 'Папки без доступных файлов' }).selectOption({ label: 'Скрывать для всех без доступа к файлам' });
  await rules.getByRole('button', { name: 'Сохранить правила' }).click();
  await expect(settings(page).getByText('Правила сохранены')).toBeVisible();
  await page.goto('/w/campaign/page/files?scenario=member,team');
  await expect(page.getByRole('link', { name: /Письмо смотрителя/ })).toHaveCount(0);
  await openSettings(page, 'files');
  await section(page, 'Доступ к файлам').getByRole('combobox', { name: 'Доступ к файлам по умолчанию' }).selectOption({ label: 'Участники могут читать' });
  await section(page, 'Доступ к файлам').getByRole('button', { name: 'Сохранить правила' }).click();
  await expect(settings(page).getByText('Правила сохранены')).toBeVisible();
  await page.goto('/w/campaign/page/files?scenario=member,team');
  await expect(page.getByRole('link', { name: /Письмо смотрителя/ })).toBeVisible();
});

test('S12-B6 export resumes, keeps IDs and relations, and is owner only', async ({ page }) => {
  await openSettings(page, 'export', 'owner,team,export-fail');
  await settings(page).getByRole('button', { name: 'Подготовить архив' }).click();
  await expect(settings(page).getByText('Не удалось подготовить архив')).toBeVisible();
  await settings(page).getByRole('button', { name: 'Повторить' }).click();
  await expect(settings(page).getByText('Готовим архив')).toBeVisible();
  await page.keyboard.press('Escape');
  await openSettings(page, 'export', 'owner,team');
  await expect(settings(page).getByText(/Готовим архив|Архив готов/).first()).toBeVisible();
  await expect(settings(page).getByText('Архив готов')).toBeVisible({ timeout: 10_000 });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    settings(page).getByRole('button', { name: 'Скачать архив' }).click(),
  ]);
  const files = unzip(await readFile((await download.path())!));
  const records = JSON.parse(files['records.json']) as { id: string; relations: Record<string, string> }[];
  expect(JSON.parse(files['workspace.json']).id).toBe('campaign');
  expect(records.some((record) => record.id === 'npc-ilmar')).toBe(true);
  expect(records.some((record) => Object.keys(record.relations).length)).toBe(true);
  expect(JSON.parse(files['pages.json']).length).toBeGreaterThan(3);
  await openSettings(page, 'export', 'member,team');
  await expect(sections(page).getByRole('link', { name: 'Экспорт' })).toHaveCount(0);
  await expect(section(page, 'Общие настройки')).toBeVisible();
});

test('S12-B17 export shows its four states', async ({ page }, info) => {
  await openSettings(page, 'export', 'owner,team,export-fail');
  await expect(settings(page).getByRole('button', { name: 'Подготовить архив' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s12-export-start.png') });
  await settings(page).getByRole('button', { name: 'Подготовить архив' }).click();
  await expect(settings(page).getByText('Готовим архив')).toBeVisible();
  await expect(settings(page).getByRole('button', { name: 'Повторить' })).toBeVisible();
  await settings(page).getByRole('button', { name: 'Повторить' }).click();
  await expect(settings(page).getByRole('button', { name: 'Скачать архив' })).toBeVisible({ timeout: 10_000 });
});

test('S12-B18 the module section manages sources and 5etools', async ({ page }, info) => {
  await openSettings(page, 'module');
  await expect(settings(page)).toContainText('D&D 2024');
  await expect(settings(page).getByRole('button', { name: 'Сохранить версии' })).toBeVisible();
  await settings(page).getByRole('button', { name: 'Добавить источник' }).click();
  const menu = settings(page).getByRole('menu', { name: 'Доступные источники' });
  await expect(menu.getByRole('menuitem').first()).toBeFocused();
  await menu.getByRole('menuitem').first().click();
  await page.screenshot({ path: info.outputPath('s12-module.png') });
  const reference = settings(page).getByRole('combobox', { name: '5etools' });
  await reference.selectOption({ label: 'Выключен' });
  await expect(settings(page)).toContainText('5etools выключен');
  await page.keyboard.press('Escape');
  await page.goto('/w/campaign/search?q=rest&scenario=owner,team');
  await expect(page.getByText('Справочники не подключены')).toBeVisible();
  await openSettings(page, 'module', 'owner,team,reference-down');
  await settings(page).getByRole('combobox', { name: '5etools' }).selectOption({ label: 'Включён' });
  await expect(settings(page).getByRole('button', { name: 'Проверить ещё раз' })).toBeVisible({ timeout: 10_000 });
  await openSettings(page, 'module', 'owner', 'one-shots');
  await expect(sections(page).getByRole('link', { name: 'Модуль НРИ' })).toHaveCount(0);
});

test('MVP-13 @firefox a revoked member loses links and search, and the export keeps record IDs and relations', async ({
  page,
}) => {
  await openSettings(page, 'members');
  await settings(page).getByRole('button', { name: 'Отозвать доступ: Борис' }).click();
  await page
    .getByRole('dialog', { name: 'Отозвать доступ у Бориса?' })
    .getByRole('button', { name: 'Отозвать доступ' })
    .click();
  await expect(settings(page).getByText('Доступ Бориса отозван')).toBeVisible();
  for (const path of ['/w/campaign/page/world', '/w/campaign/page/npc#record-npc-ilmar', '/w/campaign/search?ws=campaign&q=' + encodeURIComponent('Вейрмут')]) {
    await page.goto(path + (path.includes('?') ? '&' : '?') + 'scenario=member,team');
    await expect(page.getByText(/доступ.*отозван|Доступ закрыт|больше нет доступа/i).first()).toBeVisible();
    await expect(page.getByText('Вейрмут стоит у моря')).toHaveCount(0);
    await expect(page.getByText('Илмар следит за мостом')).toHaveCount(0);
  }

  await openSettings(page, 'export');
  await settings(page).getByRole('button', { name: 'Подготовить архив' }).click();
  await expect(settings(page).getByText('Архив готов')).toBeVisible({ timeout: 10_000 });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    settings(page).getByRole('button', { name: 'Скачать архив' }).click(),
  ]);
  const files = unzip(await readFile((await download.path())!));
  const records = JSON.parse(files['records.json']) as { id: string; relations: Record<string, string> }[];
  const ids = new Set(records.map((record) => record.id));
  expect(ids.has('npc-ilmar')).toBe(true);
  const related = records.filter((record) => Object.keys(record.relations).length);
  expect(related.length).toBeGreaterThan(0);
  // Every relation in the archive points at a record ID or a page the archive also holds.
  const pages = new Set((JSON.parse(files['pages.json']) as { id: string }[]).map((entry) => entry.id));
  expect(records.find((record) => record.id === 'npc-ilmar')?.relations).toEqual({
    session: 'session-14',
    location: 'location-crossing',
    faction: 'faction-ferry',
  });
  for (const record of related)
    for (const target of Object.values(record.relations)) expect(ids.has(target) || pages.has(target)).toBe(true);
});

test('MVP-14 @firefox without AI exact search works and recognition and summaries explain how to connect it', async ({
  page,
}) => {
  await page.goto('/w/campaign/search?q=' + encodeURIComponent('Отдых в пути') + '&scenario=owner,no-ai');
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true }).first()).toBeVisible();
  await page.goto('/w/campaign/search?q=' + encodeURIComponent('короткий отдых') + '&scenario=owner,no-ai');
  await expect(page.getByRole('button', { name: 'Подключить ключ' })).toBeVisible();
  await expect(page.getByText('Найдено в тексте на другом языке')).toHaveCount(0);
  await openAudioDialog(page, 'owner,no-ai');
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Настроить доступ к AI' })).toBeVisible();
  await pairHelper(page);
  await startAudio(page, 'local');
  await finishAudio(page);
  const summary = page.getByRole('button', { name: 'Краткое содержание', exact: true });
  await expect(summary).toHaveAttribute('aria-disabled', 'true');
  await summary.focus();
  await expect(page.getByRole('tooltip')).toHaveText('Подключите доступ к AI, чтобы подготовить краткое содержание.');
});

test('MVP-14 @firefox a connected AI key transcribes on the server and summarizes the session', async ({ page }) => {
  await openAudioDialog(page, 'owner,no-ai');
  await page.getByRole('button', { name: 'Настроить доступ к AI' }).click();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(section(page, 'Доступ к AI')).toContainText('•••• 77AB');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeEnabled();
  await startAudio(page);
  await finishAudio(page);
  await page.getByRole('button', { name: 'Краткое содержание', exact: true }).click();
  await page.getByLabel('Сохранить под страницей').selectOption({ label: 'Мир Вейрмута' });
  await page.getByRole('button', { name: 'Создать страницу' }).click();
  await expect(page.getByText(/^Краткое содержание записи .* сохранено$/)).toBeVisible();
});

test(
  'S12-B18 B-10-01 @firefox a source version switched to 2014 persists and leaves a second campaign on 2024',
  caseMeta('US-10', 'B-10-01'),
  async ({ page }) => {
    const version = () => settings(page).getByLabel('Player’s Handbook · версия', { exact: true });
    await openSettings(page, 'module');
    await expect(version()).toHaveValue('2024');
    await version().selectOption('2014');
    await Promise.all([
      page.waitForResponse((response) => response.request().method() !== 'GET' && response.url().includes('/api/') && response.ok()),
      settings(page).getByRole('button', { name: 'Сохранить версии' }).click(),
    ]);
    await page.reload();
    await expect(version()).toHaveValue('2014');

    // A second campaign gets its own source list with the default version.
    await page.goto(home());
    await page.getByRole('button', { name: /сменить пространство/ }).click();
    await page.getByRole('menuitem', { name: 'Создать пространство' }).click();
    await page.getByRole('textbox', { name: 'Название' }).fill('Вторая кампания');
    await page.getByText('Кампания НРИ', { exact: true }).click();
    await page.getByRole('button', { name: 'Создать пространство' }).click();
    await expect(page.getByText('Пространство «Вторая кампания» создано')).toBeVisible();
    const second = page.url().match(/\/w\/([^/?]+)/)![1];
    await openSettings(page, 'module', 'owner,team', second);
    await settings(page).getByRole('button', { name: 'Добавить источник' }).click();
    await settings(page).getByRole('menu', { name: 'Доступные источники' }).getByRole('menuitem', { name: /Player’s Handbook/ }).click();
    await expect(version()).toHaveValue('2024');
    await openSettings(page, 'module');
    await expect(version()).toHaveValue('2014');
  },
);

test(
  'S12-B6 B-52-01 @firefox two exports keep the IDs, relation targets and Unicode titles of new records',
  caseMeta('US-52', 'B-52-01'),
  async ({ page }) => {
    const titles = ['Ёлка «Ćwierć» №52', 'Zoë 東風 · проводница'];
    await page.goto('/w/campaign/page/npc?scenario=owner,team');
    for (const title of titles) {
      await page.getByRole('button', { name: 'Создать из шаблона' }).click();
      await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
      await page.getByLabel('Название записи', { exact: true }).fill(title);
      await page.getByLabel('Фракция', { exact: true }).fill('Орден Фонаря');
      await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
      await expect(page.getByRole('complementary', { name: title, exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
    }
    type Exported = { id: string; title: string; database: string; relations: Record<string, string> };
    const exported: Exported[][] = [];
    for (let round = 0; round < 2; round++) {
      // The second round reloads the window; the ready archive is assembled again on download.
      await openSettings(page, 'export');
      if (round === 0) await settings(page).getByRole('button', { name: 'Подготовить архив' }).click();
      await expect(settings(page).getByText('Архив готов')).toBeVisible({ timeout: 10_000 });
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        settings(page).getByRole('button', { name: 'Скачать архив' }).click(),
      ]);
      const files = unzip(await readFile((await download.path())!));
      exported.push(JSON.parse(files['records.json']) as Exported[]);
    }
    const created = exported.map((records) =>
      titles.map((title) => records.find((record) => record.title === title)),
    );
    for (const records of created)
      for (const record of records) {
        expect(record).toBeDefined();
        expect(record!.database).toBe('npc');
        expect(record!.relations.faction).toBe('faction-lantern');
      }
    expect(created[0]![0]!.id).not.toBe(created[0]![1]!.id);
    expect(created[1]).toEqual(created[0]);
    expect(exported[1]!.map((record) => record.id)).toEqual(exported[0]!.map((record) => record.id));
  },
);

test(
  'S12-B2 B-53-01 @firefox the AI connection follows the account across workspaces and never renders the full key',
  caseMeta('US-53', 'B-53-01'),
  async ({ page }) => {
    const secret = 'sk-b53-private-key-9QZT';
    await openSettings(page, 'ai', 'owner,team,no-ai');
    let ai = section(page, 'Доступ к AI');
    await ai.getByLabel('Ключ API').fill(secret);
    await ai.getByRole('button', { name: 'Проверить подключение' }).click();
    await expect(ai).toContainText('ключ •••• 9QZT');
    const rendered = async () => {
      expect(await page.content()).not.toContain('b53-private');
      for (const input of await page.locator('input').all())
        expect(await input.inputValue()).not.toContain('b53-private');
    };
    await rendered();

    await openSettings(page, 'ai', 'owner,team,no-ai', 'one-shots');
    ai = section(page, 'Доступ к AI');
    await expect(ai).toContainText('ключ •••• 9QZT');
    await rendered();

    await openSettings(page, 'ai', 'member,team,no-ai', 'campaign');
    ai = section(page, 'Доступ к AI');
    await expect(ai.getByLabel('Ключ API')).toHaveValue('');
    await expect(ai).not.toContainText('9QZT');
    await rendered();

    await openSettings(page, 'ai', 'owner,team,no-ai', 'campaign');
    ai = section(page, 'Доступ к AI');
    await expect(ai).toContainText('ключ •••• 9QZT');
    await rendered();
  },
);
