import { writeFileSync } from 'node:fs';
import type { Page, TestInfo } from '@playwright/test';
import { caseMeta, expect, test } from './fixtures';
import { audioFile, documentFile, fileRow, openFiles, upload } from './phase-6-fixtures';

test.use({ viewport: { width: 1440, height: 1000 } });
const firefox = { tag: '@firefox' };

const library = (folder = 'files', scenario = 'owner,library', extra = '') =>
  '/w/campaign/page/' + folder + '?scenario=' + scenario + extra;
const sidebar = (page: Page) => page.getByRole('navigation', { name: 'Навигация по пространству' });
const peek = (page: Page) => page.locator('.kms-peek');
const queue = (page: Page) => page.locator('.kms-uploads');
const row = (page: Page, name: string) => fileRow(page, name);
const pngBytes = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

function onDisk(info: TestInfo, name: string, size: number) {
  const path = info.outputPath(name);
  writeFileSync(path, Buffer.alloc(size, 37));
  return path;
}
/** Records the offset of every upload chunk, keyed by upload. */
function chunkLog(page: Page) {
  const log: Record<string, number[]> = {};
  page.on('request', (request) => {
    const match = request.url().match(/library\/uploads\/([^/?]+)\?offset=(\d+)/);
    if (match && request.method() === 'PUT') (log[match[1]] ??= []).push(Number(match[2]));
  });
  return log;
}
async function dragFiles(page: Page, files: { name: string; type: string; size: number }[]) {
  return page.evaluateHandle((list) => {
    const transfer = new DataTransfer();
    for (const file of list)
      transfer.items.add(new File([new Uint8Array(file.size)], file.name, { type: file.type }));
    return transfer;
  }, files);
}
async function openPeek(page: Page, name: string) {
  await row(page, name).click();
  await expect(peek(page).getByRole('heading', { name })).toBeFocused();
}

test('S05-S1 S05-B8 @firefox the chooser checks type and size before any request and the queue reports each file', async ({
  page,
}, info) => {
  const log = chunkLog(page);
  await page.goto(library('rules-files'));
  await expect(row(page, 'PHB 2024.pdf')).toBeVisible();
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles([
      onDisk(info, 'Таверны побережья.pdf', 40_000),
      onDisk(info, 'Атлас Вейрмута.pdf', 72 * 1024 * 1024),
      onDisk(info, 'Музыка для боя.zip', 2_000),
    ]);
  await expect(page.getByRole('alert')).toHaveText(
    '«Атлас Вейрмута.pdf» не загружен. «Музыка для боя.zip» не загружен.',
  );
  await expect(queue(page)).toContainText(
    'Не загружен: 72 МБ, а можно до 50 МБ. Проверено до загрузки. Уменьшите файл или разделите его на части.',
  );
  await expect(queue(page)).toContainText(
    'Архивы не загружаются. Распакуйте его и загрузите файлы по отдельности.',
  );
  await expect(queue(page).getByText('Загружен · текст распознаётся')).toBeVisible();
  await expect(queue(page).getByRole('status')).toHaveText('1 загружен, 2 с ошибкой');
  await expect(page.locator('[role=status].kms-uploads__summary')).toHaveCount(1);
  expect(Object.keys(log)).toHaveLength(1);
  await expect(row(page, 'Таверны побережья.pdf')).toBeVisible();
  const added = page.getByRole('row', { name: /Таверны побережья\.pdf/ });
  await expect(added).toContainText('Все участники');
  await page.screenshot({ path: info.outputPath('s05-upload-queue.png') });
  await queue(page).getByRole('button', { name: 'Убрать «Атлас Вейрмута.pdf»' }).click();
  await expect(queue(page).getByText('Атлас Вейрмута.pdf')).toHaveCount(0);
  await expect(queue(page).getByText('Музыка для боя.zip')).toBeVisible();
  expect(await queue(page).evaluate((node) => node.contains(document.activeElement))).toBe(true);
  await queue(page).getByRole('button', { name: 'Скрыть загрузки' }).click();
  await expect(queue(page)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Загрузить', exact: true })).toBeFocused();
});

test('S05-S1 S05-B7 @firefox a dropped file shows the drop area and keeps uploading while the member moves on', async ({
  page,
}, info) => {
  const log = chunkLog(page);
  await page.goto(library('rules-files'));
  await expect(row(page, 'PHB 2024.pdf')).toBeVisible();
  const area = page.locator('.file-library');
  const transfer = await dragFiles(page, [
    { name: 'Таверны побережья.pdf', type: 'application/pdf', size: 1_400_000 },
  ]);
  await area.dispatchEvent('dragover', { dataTransfer: transfer });
  const zone = page.locator('.kms-dropzone');
  await expect(zone).toContainText('Отпустите, чтобы загрузить в «Правила»');
  await expect(zone).toContainText(
    'Файлы до 50 МБ получат доступ папки «Правила»: все участники. Аудиозаписи до 2 ГБ сначала откроют выбор, где их распознать: на этом компьютере или на сервере.',
  );
  await page.screenshot({ path: info.outputPath('s05-dropzone.png') });
  await area.dispatchEvent('dragleave', { dataTransfer: transfer });
  await expect(zone).toHaveCount(0);
  expect(Object.keys(log)).toHaveLength(0);
  await area.dispatchEvent('dragover', { dataTransfer: transfer });
  await area.dispatchEvent('drop', { dataTransfer: transfer });
  await expect(queue(page).getByText(/Загружается… \d+%/)).toBeVisible();
  await sidebar(page).getByRole('link', { name: /^Домашние правила/ }).click();
  await expect(page.getByRole('heading', { name: 'Домашние правила', level: 1 })).toBeVisible();
  await page.goBack();
  await expect(row(page, 'Таверны побережья.pdf')).toBeVisible({ timeout: 8000 });
  const offsets = Object.values(log)[0];
  expect(offsets[0]).toBe(0);
  expect(offsets.length).toBeGreaterThan(1);
});

test('S05-B9 @firefox a lost connection pauses the upload and resumes from the byte it reached', async ({
  page,
  context,
}, info) => {
  const log = chunkLog(page);
  await page.goto(library('rules-files'));
  await expect(row(page, 'PHB 2024.pdf')).toBeVisible();
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles([onDisk(info, 'Таверны побережья.pdf', 3 * 1024 * 1024)]);
  await expect(queue(page).getByText(/Загружается… ([1-9]\d)%/)).toBeVisible();
  await context.setOffline(true);
  const paused = queue(page).getByText(/Связь прервалась на (\d+)%\. Загрузка продолжится сама, когда связь вернётся\./);
  await expect(paused).toBeVisible();
  await expect(queue(page).getByRole('heading')).toContainText('Загрузки · 0 из 1');
  await page.screenshot({ path: info.outputPath('s05-upload-paused.png') });
  const percent = Number((await paused.innerText()).match(/на (\d+)%/)![1]);
  expect(percent).toBeGreaterThan(0);
  const before = Object.values(log)[0].length;
  await context.setOffline(false);
  await expect(row(page, 'Таверны побережья.pdf')).toBeVisible({ timeout: 10_000 });
  const offsets = Object.values(log)[0];
  const resumed = offsets.slice(before);
  expect(resumed[0]).toBeGreaterThan(0);
  expect(Math.floor((resumed[0] * 100) / (3 * 1024 * 1024))).toBe(percent);
  expect(offsets.filter((offset) => offset === 0)).toHaveLength(1);
  expect([...offsets].sort((a, b) => a - b)).toEqual(offsets);
});

test('S05-B9 @firefox cancelling a paused upload removes it and leaves no file', async ({
  page,
  context,
}, info) => {
  await page.goto(library('rules-files'));
  await expect(row(page, 'PHB 2024.pdf')).toBeVisible();
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles([onDisk(info, 'Таверны побережья.pdf', 3 * 1024 * 1024)]);
  await expect(queue(page).getByText(/Загружается… ([1-9]\d?)%/)).toBeVisible();
  await context.setOffline(true);
  await queue(page).getByRole('button', { name: 'Отменить «Таверны побережья.pdf»' }).click();
  await expect(queue(page)).toHaveCount(0);
  await context.setOffline(false);
  await page.reload();
  await expect(row(page, 'PHB 2024.pdf')).toBeVisible();
  await expect(row(page, 'Таверны побережья.pdf')).toHaveCount(0);
});

test('S05-B10 an audio file opens the route choice and starts no upload', async ({ page }) => {
  const log = chunkLog(page);
  await openFiles(page);
  await upload(page, audioFile);
  await expect(page.getByRole('heading', { name: 'Загрузить аудиозапись' })).toBeVisible();
  expect(Object.keys(log)).toHaveLength(0);
});

test('S05-S2 @firefox OCR progresses without AI and search finds only recognized pages', async ({
  page,
}, info) => {
  await openFiles(page, 'owner,no-ai');
  await upload(page);
  await expect(fileRow(page)).toBeVisible();
  const search = (term: string) =>
    page.goto(
      '/w/campaign/search?ws=campaign&q=' + encodeURIComponent(term) + '&scenario=owner,no-ai',
    );
  await search('Соляная гавань · третья страница');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(documentFile.name, { exact: true })).toHaveCount(0);
  await openFiles(page, 'owner,no-ai');
  await fileRow(page).click();
  const state = peek(page).locator('.kms-peek__state');
  await expect(state).toContainText(/Готово \d (страница|страницы|страниц) из 3, их уже находит поиск/);
  await expect(page.locator('.kms-filestate').filter({ hasText: /Распознаётся · \d+%/ }).first()).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-ocr-progress.png') });
  await expect(state).toContainText('Текст распознан на всех страницах', { timeout: 9000 });
  await search('Соляная гавань · третья страница');
  await expect(page.getByText(documentFile.name, { exact: true }).first()).toBeVisible();
});

test('S05-S2 S05-B3 the seeded scans and images explain their text states', async ({
  page,
}, info) => {
  await page.goto(library());
  await expect(page.getByRole('row', { name: /Бестиарий побережья/ })).toContainText(/Распознаётся · (40|41)%/);
  await openPeek(page, 'Бестиарий побережья, скан.pdf');
  await expect(peek(page)).toContainText(
    /Готово 3[89] страниц из 96, их уже находит поиск\. Осталось около 6 минут\. Можно закрыть страницу: распознавание идёт на сервере\./,
  );
  await page.screenshot({ path: info.outputPath('s05-ocr-partial.png') });
  await page.goto(library('files', 'owner,library', '&file=gm-notes-scan'));
  await expect(peek(page)).toContainText('Не распознано: файл защищён паролем');
  await expect(peek(page).getByRole('button', { name: 'Заменить файл' })).toBeVisible();
  await expect(peek(page).getByRole('button', { name: 'Повторить' })).toHaveCount(0);
  await page.screenshot({ path: info.outputPath('s05-ocr-error.png') });
  await page.goto(library('files', 'owner,library', '&file=coast-map'));
  await expect(peek(page)).toContainText(
    'Подписи на карте распознаны: «Соляная гавань», «Маяк Отлива» и ещё 14. Поиск находит карту по ним.',
  );
  await page.goto(library('files', 'owner,library', '&file=port-night'));
  await expect(peek(page)).toContainText('Без текста');
  await expect(peek(page)).toContainText('На изображении нет надписей, которые нашёл бы поиск.');
  await page.goto(library('files', 'owner,library', '&file=pdf-rest'));
  await expect(peek(page)).toContainText(
    'У книги есть свой текстовый слой: поиск находит все страницы.',
  );
  await page.goto(library('files', 'owner,library', '&file=session-12-audio'));
  await expect(peek(page)).toContainText('Транскрипт · аудио на ПК Вики');
  const rows = page.getByRole('table');
  await expect(rows).toContainText('Есть текстовый слой');
  await expect(rows).toContainText('Текст распознан');
  await expect(rows).toContainText('Не распознано');
  await expect(rows).toContainText('Распознаётся на ПК Вики');
  await expect(rows).toContainText('Транскрипт готов');
});

test('S05-B11 replacing a password-protected scan keeps its links and access and restarts OCR', async ({
  page,
}) => {
  await page.goto(library('rules-files', 'owner,library', '&file=gm-notes-scan'));
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  const picker = page.getByRole('combobox', { name: 'Привязать к странице' });
  await picker.fill('Правила');
  await picker.press('Enter');
  await expect(page.getByText('Файл привязан к странице «Правила»')).toBeVisible();
  await expect(peek(page).getByRole('link', { name: 'Правила' })).toBeVisible();
  await page.getByLabel('Выбрать файл на замену').setInputFiles({
    ...documentFile,
    name: 'Заметки мастера, скан.pdf',
  });
  await expect(page.getByText('Файл заменён. Ссылки и доступ сохранены, текст распознаётся заново.')).toBeVisible();
  await expect(peek(page)).not.toContainText('защищён паролем');
  await expect(peek(page).getByRole('link', { name: 'Правила' })).toBeVisible();
  await expect(peek(page).locator('.kms-peek__access')).toContainText('Только вы');
});

test('S05-S3 S05-B6 Борис sees only the files he may open and no editing controls', async ({
  page,
}, info) => {
  await page.goto(library('files', 'member,library'));
  const nav = sidebar(page);
  await expect(nav.getByRole('link', { name: 'Все файлы 3' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Правила 2' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Карты 1' })).toBeVisible();
  await expect(nav.getByRole('link', { name: /Аудиозаписи/ })).toHaveCount(0);
  await expect(page.getByRole('table')).toContainText('3 файла · 87,1 МБ');
  for (const hidden of ['DMG 2024.pdf', 'Заметки мастера', 'Карта побережья.png', 'Голоса NPC'])
    await expect(page.getByText(hidden)).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Аудио/ })).toContainText('0');
  for (const control of ['Новая папка', 'Загрузить'])
    await expect(page.getByRole('button', { name: control, exact: true })).toHaveCount(0);
  await openPeek(page, 'PHB 2024.pdf');
  await expect(peek(page)).toContainText(
    'Так задано для папки «Правила». Менять доступ может Вика, владелец пространства.',
  );
  for (const control of ['Привязать к странице', 'Изменить доступ'])
    await expect(peek(page).getByRole('button', { name: control })).toHaveCount(0);
  await expect(peek(page).getByRole('link', { name: 'Открыть', exact: true })).toBeVisible();
  await expect(peek(page).getByRole('button', { name: 'Скачать' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-reader.png') });
  await page.goto(library('maps-files', 'member,library'));
  await expect(page.getByRole('button', { name: 'Доступ к папке' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Загрузить', exact: true })).toHaveCount(0);
  await page.goto(library('files', 'member,library', '&file=coast-map'));
  await expect(peek(page)).toHaveCount(0);
  const denied = await page.evaluate(async () => {
    const headers = { 'x-kms-demo-account': 'boris', 'x-kms-demo-scenario': 'member,library' };
    const responses = await Promise.all([
      fetch('/api/workspaces/campaign/attachments/coast-map', { headers }),
      fetch('/api/workspaces/campaign/library/coast-map', { headers }),
      fetch('/api/workspaces/campaign/attachments/pdf-dmg', { headers }),
      fetch('/api/workspaces/campaign/library/port-night', {
        method: 'PUT',
        headers: { ...headers, 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'link', page: 'rules' }),
      }),
    ]);
    return Promise.all(responses.map(async (response) => [response.status, (await response.json()).code]));
  });
  expect(denied).toEqual([
    [404, 'missing'],
    [404, 'missing'],
    [404, 'missing'],
    [403, 'denied'],
  ]);
});

test('S05-B26 Аня uploads and links in the folder she edits but has no access controls', async ({
  page,
}) => {
  await page.goto(library('files', 'reader,library'));
  await expect(page.getByRole('button', { name: 'Загрузить', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Новая папка' })).toHaveCount(0);
  await page.goto(library('maps-files', 'reader,library'));
  await expect(page.getByRole('button', { name: 'Загрузить', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Доступ к папке' })).toHaveCount(0);
  await expect(page.getByRole('row', { name: /Карта побережья/ })).toContainText('Вы и Вика');
  await openPeek(page, 'Порт ночью.jpg');
  await expect(peek(page).getByRole('button', { name: 'Изменить доступ' })).toHaveCount(0);
  await peek(page).getByRole('button', { name: 'Действия с файлом' }).click();
  await expect(page.getByRole('menuitem', { name: 'Вернуть доступ папки' })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  await page.getByRole('combobox', { name: 'Привязать к странице' }).fill('Хроника');
  await page.getByRole('option', { name: /Хроника кампании/ }).click();
  await expect(page.getByText('Файл привязан к странице «Хроника кампании»')).toBeVisible();
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles({ name: 'Гербы гильдий.png', mimeType: 'image/png', buffer: pngBytes });
  await expect(row(page, 'Гербы гильдий.png')).toBeVisible();
  const status = await page.evaluate(async () => {
    const response = await fetch('/api/workspaces/campaign/library/port-night', {
      method: 'PUT',
      headers: {
        'x-kms-demo-account': 'anya',
        'x-kms-demo-scenario': 'reader,library',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ action: 'access', access: 'private' }),
    });
    return response.status;
  });
  expect(status).toBe(403);
});

test('S05-S4 @firefox arrows move between rows and the panel returns focus to its row', async ({
  page,
}, info) => {
  await page.goto(library('rules-files'));
  const names = page.locator('.kms-files__name');
  await expect(names).toHaveCount(4);
  await names.first().focus();
  await names.first().press('ArrowDown');
  await expect(names.nth(1)).toBeFocused();
  await names.nth(1).press('Enter');
  const heading = page.locator('.kms-peek__title');
  await expect(heading).toBeFocused();
  await expect(heading).toHaveText('DMG 2024.pdf');
  await page.screenshot({ path: info.outputPath('s05-file-peek.png') });
  await heading.press('Escape');
  await expect(names.nth(1)).toBeFocused();
  await names.nth(2).click();
  await expect(heading).toHaveText('Бестиарий побережья, скан.pdf');
  await page.getByRole('button', { name: 'Закрыть панель файла' }).click();
  await expect(names.nth(2)).toBeFocused();
});

test('S05-S5 S05-B20 @firefox the picker shows paths and reasons, links by keyboard and by pointer, and leaves access unchanged', async ({
  page,
}, info) => {
  await page.goto(library('maps-files', 'owner,library'));
  await openPeek(page, 'Порт ночью.jpg');
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  const picker = page.getByRole('combobox', { name: 'Привязать к странице' });
  await expect(picker).toBeFocused();
  await expect(peek(page)).toContainText(
    'Страница покажет файл только тем, кто может открыть и страницу, и сам файл. Доступ к файлу от этого не меняется.',
  );
  await picker.fill('Лич');
  const personal = page.getByRole('option', { name: /Личные заметки Бориса/ });
  await expect(personal).toHaveAttribute('aria-disabled', 'true');
  await expect(personal).toContainText('Личная заметка Бориса: файлы к ней привязывает только он');
  await picker.fill('Нижний');
  await expect(page.getByRole('option', { name: /Нижний город/ })).toContainText('Мир Вейрмута');
  await page.screenshot({ path: info.outputPath('s05-picker.png') });
  await picker.press('Escape');
  await expect(peek(page).getByRole('button', { name: 'Привязать к странице' })).toBeFocused();
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  await picker.fill('Сессия 14');
  await picker.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Файл привязан к странице «Сессия 14 · Затопленный архив»' })).toBeVisible();
  await expect(peek(page).getByRole('link', { name: 'Сессия 14 · Затопленный архив' })).toBeVisible();
  await expect(peek(page)).toContainText('прикреплён к странице');
  await expect(page.getByRole('row', { name: /Порт ночью/ })).toContainText('+1');
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  await picker.fill('Хроника');
  await page.getByRole('option', { name: /Хроника кампании/ }).click();
  await expect(page.getByText('Файл привязан к странице «Хроника кампании»')).toBeVisible();
  await expect(peek(page).locator('.kms-peek__access')).toContainText('Все участники');
});

test('S05-S6 S05-B19 the folder panel spares files with their own access and Борис sees the result', async ({
  page,
}, info) => {
  await page.goto(library('maps-files', 'owner,library'));
  const button = page.getByRole('button', { name: 'Доступ к папке' });
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  const panel = page.getByRole('dialog', { name: 'Доступ к папке «Карты»' });
  await expect(panel).toBeVisible();
  await expect(panel).not.toHaveAttribute('aria-modal', 'true');
  await expect(panel).toContainText(
    'Действует для новых файлов и для всех файлов папки без своего доступа.',
  );
  await expect(panel).toContainText('Не изменится 1 файл со своим доступом: «Карта побережья.png».');
  await expect(panel.getByRole('combobox', { name: 'Доступ для Аня' })).toHaveValue('Может редактировать');
  await page.screenshot({ path: info.outputPath('s05-folder-access.png') });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(button).toBeFocused();
  await button.click();
  await panel.getByRole('combobox', { name: 'Все участники' }).selectOption('Нет доступа');
  await expect(page.getByRole('status').filter({ hasText: 'Доступ изменён' })).toBeVisible();
  await expect(page.getByRole('row', { name: /Карта побережья/ })).toContainText('Вы и Аня');
  await expect(page.getByRole('row', { name: /Порт ночью/ })).toContainText('Вы и Аня');
  await panel.getByRole('button', { name: 'Закрыть' }).click();
  await expect(button).toBeFocused();
  await page.goto(library('files', 'member,library'));
  await expect(sidebar(page).getByRole('link', { name: 'Все файлы 2' })).toBeVisible();
  await expect(sidebar(page).getByRole('link', { name: /^Карты/ })).toHaveCount(0);
});

test('S05-B18 S05-B28 S05-B16 the file access editor and the file menu', async ({ page }, info) => {
  await page.goto(library('maps-files', 'owner,library'));
  await openPeek(page, 'Карта побережья.png');
  const disclosure = peek(page).getByRole('button', { name: 'Изменить доступ' });
  await disclosure.click();
  const collapse = peek(page).getByRole('button', { name: 'Свернуть настройки доступа' });
  await expect(collapse).toBeFocused();
  await expect(collapse).toHaveAttribute('aria-expanded', 'true');
  const editor = peek(page).locator('.kms-peek__access-editor');
  await expect(editor).toContainText('Для этого файла задан свой доступ. В папке «Карты» доступ есть у всех участников.');
  await expect(editor).toContainText('Владелец');
  await expect(editor.getByRole('combobox', { name: 'Доступ для Аня' })).toHaveValue('Может читать');
  await expect(editor.getByRole('combobox', { name: 'Остальные участники' })).toHaveValue('Нет доступа');
  await expect(editor).toContainText(
    'Борис и Олег не увидят файл в папке, на странице «Мир Вейрмута» и в поиске. Вернуть доступ папки можно в меню файла.',
  );
  await page.screenshot({ path: info.outputPath('s05-file-access.png') });
  await editor.getByRole('combobox', { name: 'Открыть файл участнику' }).fill('Борис');
  await editor.getByRole('button', { name: 'Добавить' }).click();
  await expect(page.getByRole('row', { name: /Карта побережья/ })).toContainText('Вы, Борис и Аня');
  await expect(editor).toContainText('Олег не увидит файл');
  await editor.getByRole('combobox', { name: 'Доступ для Аня' }).focus();
  await page.keyboard.press('Escape');
  await expect(editor).toHaveCount(0);
  await expect(disclosure).toBeFocused();
  const menu = peek(page).getByRole('button', { name: 'Действия с файлом' });
  await menu.click();
  await expect(page.getByRole('menuitem', { name: 'Скопировать ссылку' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('menuitem', { name: 'Вернуть доступ папки' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Доступ изменён' })).toBeVisible();
  await expect(peek(page).locator('.kms-peek__access')).toContainText('Все участники');
  await expect(peek(page)).toContainText('Как у папки «Карты».');
  await menu.click();
  await expect(page.getByRole('menuitem', { name: 'Вернуть доступ папки' })).toHaveCount(0);
});

test('S05-B13 @firefox «Открыть» on a PDF returns to the folder, filter and file by «К файлам» and by Back', async ({
  page,
}) => {
  await page.goto(library('rules-files', 'owner,library', '&type=pdf&file=pdf-rest'));
  const open = peek(page).getByRole('link', { name: 'Открыть', exact: true });
  await expect(open).toBeFocused();
  await open.click();
  await expect(page.locator('.pdf-paper canvas')).toBeVisible();
  await expect(page.locator('.pdf-text-line').first()).not.toBeEmpty();
  await page.getByRole('link', { name: 'К файлам' }).click();
  await expect(page).toHaveURL(/\/page\/rules-files\?.*type=pdf.*file=pdf-rest|\/page\/rules-files\?.*file=pdf-rest.*type=pdf/);
  await expect(page.getByRole('button', { name: /^PDF/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(peek(page).getByRole('link', { name: 'Открыть', exact: true })).toBeFocused();
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  await expect(page.locator('.pdf-paper canvas')).toBeVisible();
  await page.goBack();
  await expect(peek(page).getByRole('heading', { name: 'PHB 2024.pdf' })).toBeVisible();
  await expect(page.getByRole('button', { name: /^PDF/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(peek(page).getByRole('link', { name: 'Открыть', exact: true })).toBeFocused();
});

test('S05-B14 @firefox images open in the viewer and recordings open their transcript', async ({
  page,
}, info) => {
  await page.goto(library('maps-files', 'owner,library', '&file=coast-map'));
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Карта побережья.png', level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Карта побережья.png' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-image-viewer.png') });
  await page.getByRole('link', { name: 'К файлам' }).click();
  await expect(peek(page).getByRole('link', { name: 'Открыть', exact: true })).toBeFocused();
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  await expect(page.getByRole('img', { name: 'Карта побережья.png' })).toBeVisible();
  await page.goBack();
  await expect(peek(page).getByRole('heading', { name: 'Карта побережья.png' })).toBeVisible();
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles({ name: 'Гербы гильдий.png', mimeType: 'image/png', buffer: pngBytes });
  await row(page, 'Гербы гильдий.png').click();
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  const uploaded = page.getByRole('img', { name: 'Гербы гильдий.png' });
  await expect(uploaded).toBeVisible();
  expect(await uploaded.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1);
  await page.goto(library('audio-files', 'owner,library', '&file=npc-voices'));
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
  await page.goto(library('maps-files', 'member,library', '&file=port-night'));
  await peek(page).getByRole('link', { name: 'Открыть', exact: true }).click();
  await expect(page.getByRole('img', { name: 'Порт ночью.jpg' })).toBeVisible();
});

test('S05-B15 «Скачать» downloads the original and a hidden file has no working URL', async ({
  page,
}) => {
  await page.goto(library('rules-files', 'member,library', '&file=pdf-rest'));
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    peek(page).getByRole('button', { name: 'Скачать' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('PHB 2024.pdf');
  const path = await download.path();
  const { readFileSync } = await import('node:fs');
  expect(readFileSync(path).subarray(0, 5).toString()).toBe('%PDF-');
  await page.goto(library('maps-files', 'member,library', '&file=port-night'));
  const [image] = await Promise.all([
    page.waitForEvent('download'),
    peek(page).getByRole('button', { name: 'Скачать' }).click(),
  ]);
  expect(image.suggestedFilename()).toBe('Порт ночью.jpg');
});

test('S05-B1 S05-B2 S05-B22 S05-B27 the table, sidebar and counts match the board', async ({ page }, info) => {
  await page.goto(library());
  await expect(page.getByRole('heading', { name: 'Все файлы', level: 1 })).toBeVisible();
  await expect(page.locator('.file-library-header .kms-note')).toHaveText(
    '9 файлов · 184,1 МБ. Текст сканов распознаётся для поиска. Доступ к файлу задаёт его папка, если у файла нет своего.',
  );
  await expect(page.getByRole('columnheader')).toHaveText([
    'Название',
    'Текст',
    'Доступ',
    'Связанные страницы',
    'Размер',
    'Изменён',
  ]);
  await expect(page.getByRole('row', { name: /PHB 2024\.pdf/ })).toContainText('Правила · PDF, 384 с.');
  await expect(page.getByRole('row', { name: /PHB 2024\.pdf/ })).toContainText('+2');
  const filters = page.getByRole('group', { name: 'Фильтр по типу файла' });
  await expect(filters.getByRole('button')).toHaveText(['Все9', 'PDF4', 'Изображения2', 'Аудио3']);
  const nav = sidebar(page);
  await expect(nav.getByRole('link', { name: 'Все файлы 9' })).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'Правила 4' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Карты 2' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Аудиозаписи 3' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-files.png') });
  await row(page, 'Карта побережья.png').click();
  await expect(page.getByRole('columnheader')).toHaveCount(4);
  await expect(row(page, 'Карта побережья.png')).toHaveAttribute('aria-current', 'true');
  await nav.getByRole('link', { name: 'Карты 2' }).click();
  await expect(page.getByRole('navigation', { name: 'Путь к папке' })).toHaveText(/Файлы.*Карты/);
  await expect(page.getByRole('table')).toContainText('2 файла · 15,1 МБ');
  await expect(page.getByRole('row', { name: /Порт ночью/ })).toContainText('2400 × 1600');
  await page.getByRole('navigation', { name: 'Путь к папке' }).getByRole('link', { name: 'Файлы' }).click();
  await expect(page.getByRole('heading', { name: 'Все файлы', level: 1 })).toBeVisible();
  await page.goto(library('maps-files', 'member,library'));
  await expect(page.getByRole('table')).toContainText('1 файл · 3,1 МБ');
  await page.goto(library('rules-files'));
  await page.getByLabel('Выбрать файлы для загрузки').setInputFiles(documentFile);
  await expect(page.getByRole('table')).toContainText(/^.*5 файлов · .*$/);
});

test('S05-B4 the type filter shows the board message and resets into the table', async ({
  page,
}, info) => {
  await page.goto(library('rules-files', 'owner,library', '&type=audio'));
  await expect(page.getByText('В папке «Правила» нет аудио', { exact: true })).toBeVisible();
  await expect(page.getByText('Фильтр «Аудио» скрывает 4 файла этой папки.')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-filter-empty.png') });
  await page.locator('.kms-state').getByRole('button', { name: 'Сбросить фильтр' }).click();
  await expect(page.locator('.kms-files__name').first()).toBeFocused();
  await expect(page.locator('.kms-files__name')).toHaveCount(4);
  await page.getByRole('button', { name: /^Изображения/ }).isDisabled();
  await page.goto(library('files', 'member,library'));
  await page.getByRole('button', { name: /^PDF/ }).click();
  await expect(page.locator('.kms-files__name')).toHaveCount(2);
  await expect(page).toHaveURL(/type=pdf/);
});

test('S05-B5 S05-B25 @firefox an empty library and an empty folder take uploads with their access', async ({
  page,
}, info) => {
  await page.goto('/w/one-shots/page/files?scenario=owner');
  const empty = page.getByText('Здесь будут книги правил, карты и записи сессий', { exact: true });
  await expect(empty).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-empty.png') });
  const area = page.locator('.file-library');
  const transfer = await dragFiles(page, [
    { name: 'Гербы гильдий.png', type: 'image/png', size: 2_000 },
  ]);
  await area.dispatchEvent('dragover', { dataTransfer: transfer });
  await expect(page.locator('.kms-dropzone')).toContainText(
    'Файлы до 50 МБ попадут вне папок и получат доступ пространства: все участники.',
  );
  await area.dispatchEvent('drop', { dataTransfer: transfer });
  await expect(queue(page).getByText('Загружен вне папок · текст распознаётся')).toBeVisible();
  await expect(row(page, 'Гербы гильдий.png')).toBeVisible();
  await page.getByRole('button', { name: 'Новая папка' }).click();
  await page.getByRole('textbox', { name: 'Название папки' }).fill('Карты');
  await page.keyboard.press('Enter');
  await sidebar(page).getByRole('link', { name: /^Карты/ }).click();
  await expect(page.getByText('В папке «Карты» пока пусто', { exact: true })).toBeVisible();
  await expect(
    page.getByText('Новые файлы этой папки получат её доступ: все участники. Изменить его можно в «Доступ к папке».'),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-empty-folder.png') });
  await page.getByRole('button', { name: 'Загрузить в «Карты»' }).click();
  await page.getByLabel('Выбрать файлы для загрузки').setInputFiles(documentFile);
  await expect(queue(page).getByText('Загружен · текст распознаётся')).toBeVisible();
  await expect(row(page, documentFile.name)).toBeVisible();
  await expect(page.getByRole('row', { name: new RegExp(documentFile.name.replace('.', '\\.')) })).toContainText('Все участники');
});

test('S05-B24 «Новая папка» names the folder inline by keyboard and by pointer', async ({ page }) => {
  await page.goto(library());
  const button = page.getByRole('button', { name: 'Новая папка' });
  await button.click();
  const field = page.getByRole('textbox', { name: 'Название папки' });
  await expect(field).toBeFocused();
  await field.fill('Черновики');
  await field.press('Escape');
  await expect(field).toHaveCount(0);
  await expect(button).toBeFocused();
  await expect(sidebar(page).getByRole('link', { name: /^Черновики/ })).toHaveCount(0);
  await button.press('Enter');
  await field.fill('Черновики');
  await field.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Папка «Черновики» создана' })).toBeVisible();
  await expect(button).toBeFocused();
  await expect(sidebar(page).getByRole('link', { name: /^Черновики/ })).toBeVisible();
  await button.click();
  await field.fill('Сцены');
  await page.getByRole('button', { name: 'Создать папку' }).click();
  await expect(sidebar(page).getByRole('link', { name: /^Сцены/ })).toBeVisible();
  await button.click();
  await field.fill('Карты');
  await field.press('Enter');
  await expect(page.getByRole('alert')).toHaveText('Папка «Карты» уже есть. Выберите другое название.');
});

test('S05-S3 an empty folder follows the workspace setting in both directions', async ({ page }) => {
  await page.goto(library());
  await page.getByRole('button', { name: 'Новая папка' }).click();
  await page.getByRole('textbox', { name: 'Название папки' }).fill('Черновики');
  await page.keyboard.press('Enter');
  await expect(sidebar(page).getByRole('link', { name: /^Черновики/ })).toBeVisible();
  const settings = (value: string) =>
    page.evaluate(async (folders) => {
      const response = await fetch('/api/workspaces/campaign/settings/files', {
        method: 'PUT',
        headers: {
          'x-kms-demo-account': 'owner',
          'x-kms-demo-scenario': 'owner,library',
          'content-type': 'application/json',
        },
        body: JSON.stringify({ access: 'read', folders }),
      });
      return response.status;
    }, value);
  expect(await settings('hide')).toBeLessThan(300);
  await page.reload();
  await expect(sidebar(page).getByRole('link', { name: 'Правила 4' })).toBeVisible();
  await expect(sidebar(page).getByRole('link', { name: /^Черновики/ })).toHaveCount(0);
  expect(await settings('creators')).toBeLessThan(300);
  await page.reload();
  await expect(sidebar(page).getByRole('link', { name: /^Черновики/ })).toBeVisible();
});

test('S05-B17 a linked page opens and Back returns to the library with the panel', async ({
  page,
}) => {
  await page.goto(library('rules-files', 'owner,library', '&file=pdf-rest'));
  await peek(page).getByRole('link', { name: 'Домашние правила' }).click();
  await expect(page.getByRole('heading', { name: 'Домашние правила', level: 1 })).toBeVisible();
  await page.goBack();
  await expect(peek(page).getByRole('heading', { name: 'PHB 2024.pdf' })).toBeVisible();
  await page.getByRole('row', { name: /Порт|Бестиарий/ }).first().getByRole('link').first().click();
  await page.getByRole('table').getByRole('link', { name: 'Правила', exact: true }).first().click();
  await expect(page.getByRole('heading', { name: 'Правила', level: 1 })).toBeVisible();
  await page.goBack();
  await expect(peek(page)).toBeVisible();
});

test.describe('dates in a fixed time zone', () => {
  // The upload date is shown in the member's time zone, so the test fixes one.
  test.use({ timezoneId: 'Europe/Moscow' });
  test('S05-B12 the panel shows the meta and its sections in order', async ({ page }) => {
    await page.goto(library('maps-files', 'owner,library', '&file=coast-map'));
    await expect(peek(page).locator('.kms-peek__meta')).toHaveText(
      'Изображение PNG · 4096 × 3072 · 12 МБ · загрузила Вика 28 нояб.',
    );
    await expect(peek(page).locator('.kms-peek__heading')).toHaveText([
      'Текст для поиска',
      'Связанные страницы',
      'Доступ',
    ]);
    await expect(peek(page)).toContainText('Мир Вейрмута — прикреплён к странице');
    await expect(peek(page).locator('.kms-peek__access')).toContainText('Вы и Аня');
    await expect(peek(page)).toContainText(
      'Задан для этого файла вместо доступа папки «Карты» (все участники).',
    );
    await page.goto(library('rules-files', 'owner,library', '&file=pdf-rest'));
    await expect(peek(page).locator('.kms-peek__meta')).toHaveText('PDF · 384 страницы · 46 МБ');
    await expect(peek(page)).toContainText('Домашние правила — цитата, с. 181');
  });
});

test('S05-B12 @firefox the file list never covers the panel in a narrow window', async ({ page }) => {
  await page.goto(library('maps-files', 'owner,library', '&file=coast-map'));
  await expect(peek(page)).toBeVisible();
  for (const width of [1440, 1280, 1180, 1024, 961]) {
    await page.setViewportSize({ width, height: 900 });
    const edge = (await page.locator('.file-peek').boundingBox())!.x;
    for (const part of ['.file-library-header', '.file-table-area', '.file-main .kms-tablewrap']) {
      const box = (await page.locator(part).boundingBox())!;
      expect(box.x + box.width, part + ' at ' + width).toBeLessThanOrEqual(edge);
    }
    // The covered button could not be clicked before.
    await page.getByRole('button', { name: 'Загрузить', exact: true }).click({ trial: true });
  }
});

test('S05-B21 every Files state passes axe', async ({ page, axe }) => {
  await page.goto(library('maps-files', 'owner,library', '&file=coast-map'));
  await expect(peek(page)).toBeVisible();
  await axe();
  await peek(page).getByRole('button', { name: 'Изменить доступ' }).click();
  await axe();
  await page.keyboard.press('Escape');
  await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
  await axe();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Доступ к папке' }).click();
  await axe();
  await page.keyboard.press('Escape');
  await page
    .getByLabel('Выбрать файлы для загрузки')
    .setInputFiles([{ name: 'Музыка для боя.zip', mimeType: 'application/zip', buffer: Buffer.from('zip') }]);
  await expect(queue(page)).toBeVisible();
  await axe();
  const transfer = await dragFiles(page, [{ name: 'a.pdf', type: 'application/pdf', size: 10 }]);
  await page.locator('.file-library').dispatchEvent('dragover', { dataTransfer: transfer });
  await expect(page.locator('.kms-dropzone')).toBeVisible();
  await axe();
  await page.goto('/w/one-shots/page/files?scenario=owner');
  await expect(page.getByText('Здесь будут книги правил, карты и записи сессий', { exact: true })).toBeVisible();
  await axe();
});

test('MVP-4 @firefox recognized Russian and English scans are found, also by a query in the other language, and open in Files', async ({
  page,
}) => {
  const english = { ...documentFile, name: 'Harbour log, scan.pdf' };
  await openFiles(page);
  await upload(page);
  await upload(page, english);
  await fileRow(page).click();
  await expect(peek(page).locator('.kms-peek__state')).toContainText('Текст распознан на всех страницах', {
    timeout: 12000,
  });
  await fileRow(page, english.name).click();
  await expect(peek(page).locator('.kms-peek__state')).toContainText('Текст распознан на всех страницах', {
    timeout: 12000,
  });
  const search = (term: string) =>
    page.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent(term) + '&scenario=owner');
  await search('Соляная гавань');
  await expect(page.getByRole('link', { name: documentFile.name, exact: true })).toBeVisible();
  await search('Salt Harbour');
  await expect(page.getByRole('link', { name: english.name, exact: true })).toBeVisible();
  // An English query also finds Russian text, and the result says it matched in another language.
  await search('short rest');
  await expect(
    page.getByRole('article', { name: 'Соляные ворота' }).getByText('Найдено в тексте на другом языке'),
  ).toBeVisible();
  await search('короткий отдых');
  const result = page.getByRole('article', { name: english.name });
  await expect(result).toContainText('Найдено в тексте на другом языке');
  await result.getByRole('link', { name: english.name, exact: true }).click();
  await expect(peek(page).getByRole('heading', { name: english.name })).toBeVisible();
  await expect(peek(page)).toContainText('Текст распознан на всех страницах');
});

test(
  'S05-B17 B-07-01 a file linked to two pages lists both after reload and opens each destination',
  { ...firefox, ...caseMeta('US-07', 'B-07-01') },
  async ({ page }) => {
    await page.goto(library('files', 'owner,library', '&file=coast-map'));
    for (const [query, name] of [
      ['Правила', 'Правила'],
      ['Нижний', 'Нижний город'],
    ]) {
      await peek(page).getByRole('button', { name: 'Привязать к странице' }).click();
      const picker = page.getByRole('combobox', { name: 'Привязать к странице' });
      await picker.fill(query);
      await page.getByRole('option').filter({ hasText: name }).first().click();
      await expect(page.getByText('Файл привязан к странице «' + name + '»')).toBeVisible();
    }
    await page.reload();
    const links = peek(page).getByRole('link');
    for (const [name, path] of [
      ['Правила', /\/page\/rules\?/],
      ['Нижний город', /\/page\/lower-city\?/],
    ] as const) {
      await expect(peek(page).getByRole('link', { name, exact: true })).toHaveCount(1);
      await peek(page).getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue(name);
      await page.goBack();
      await expect(peek(page).getByRole('heading', { name: /Карта побережья/ })).toBeVisible();
    }
    await expect(links.filter({ hasText: /^(Правила|Нижний город)$/ })).toHaveCount(2);
  },
);

test(
  'S05-S2 S05-B11 B-09-01 a failed recognition explains itself, and a replacement becomes searchable only after recognition',
  { ...firefox, ...caseMeta('US-09', 'B-09-01') },
  async ({ page }) => {
    const term = 'Соляная гавань · третья страница';
    const search = (scenario: string) =>
      page.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent(term) + '&scenario=' + scenario);
    await openFiles(page, 'owner,no-ai,ocr-fail');
    await upload(page);
    await fileRow(page).click();
    const state = peek(page).locator('.kms-peek__state');
    await expect(peek(page)).toContainText('Не распознано', { timeout: 9000 });
    await expect(peek(page).getByRole('button', { name: 'Заменить файл' })).toBeVisible();
    await search('owner,no-ai');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText(documentFile.name, { exact: true })).toHaveCount(0);

    // Without the failure flag, a supported replacement restarts recognition.
    await openFiles(page, 'owner,no-ai');
    await fileRow(page).click();
    await page.getByLabel('Выбрать файл на замену').setInputFiles(documentFile);
    await expect(page.getByText('Файл заменён. Ссылки и доступ сохранены, текст распознаётся заново.')).toBeVisible();
    await expect(peek(page)).not.toContainText('Не распознано');
    await expect(state).not.toContainText('Текст распознан на всех страницах');
    await search('owner,no-ai');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText(documentFile.name, { exact: true })).toHaveCount(0);
    await openFiles(page, 'owner,no-ai');
    await fileRow(page).click();
    await expect(state).toContainText('Текст распознан на всех страницах', { timeout: 9000 });
    await search('owner,no-ai');
    await expect(page.getByText(documentFile.name, { exact: true }).first()).toBeVisible();
  },
);
