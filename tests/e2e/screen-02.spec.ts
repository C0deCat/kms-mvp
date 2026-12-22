import { fileURLToPath } from 'node:url';
import { caseMeta, test, expect } from './fixtures';
import type { Page } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 } });

const archive = (name: string) =>
  fileURLToPath(new URL('./fixtures/notion/' + name, import.meta.url));
const home = (flags = 'owner,import') => '/w/weirmouth?scenario=' + flags;
const check = (page: Page) => page.getByRole('button', { name: 'Проверить архив' });
const picker = (page: Page) => page.getByLabel(/ZIP-архив из Notion/);
const importButton = (page: Page) => page.getByRole('button', { name: 'Импортировать' });

async function openWizard(page: Page, flags?: string) {
  await page.goto(home(flags));
  await page.getByRole('link', { name: 'Импорт из Notion' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Импорт из Notion' })).toBeVisible();
}

async function readArchive(page: Page, name = 'Вейрмут.zip') {
  await picker(page).setInputFiles(archive(name));
  await check(page).click();
}

async function runImport(page: Page, name = 'Вейрмут.zip', flags?: string) {
  await openWizard(page, flags);
  await readArchive(page, name);
  await expect(page.getByRole('region', { name: 'Сопоставление полей' })).toBeVisible();
  await importButton(page).click();
}

test('S02-B6 the blank workspace offers the import and the wizard opens on its first step', async ({
  page,
  axe,
}, info) => {
  await page.goto(home());
  const start = page.getByRole('region', { name: 'Пространство пока пустое' });
  await expect(start).toBeVisible();
  await page.screenshot({ path: info.outputPath('s02-home-blank.png') });
  for (const name of ['Новая страница', 'Новая база', 'Загрузить файлы', 'Импорт из Notion'])
    await expect(start.getByRole(name === 'Новая страница' || name === 'Новая база' ? 'button' : 'link', { name })).toBeVisible();
  await start.getByRole('link', { name: 'Импорт из Notion' }).click();
  await expect(page).toHaveURL(/\/w\/weirmouth\/import/);
  const crumbs = page.getByRole('navigation', { name: 'Путь' });
  await expect(crumbs).toContainText('Пепел Вейрмута');
  await expect(crumbs).toContainText('Импорт из Notion');
  await expect(page.getByText('Один раз переносит страницы, базы и файлы из экспорта Notion')).toBeVisible();
  const stepper = page.getByRole('navigation', { name: 'Шаги импорта' });
  await expect(stepper.locator('[aria-current="step"]')).toHaveText(/Архив/);
  await expect(page.getByLabel('Куда импортировать')).toHaveValue('weirmouth');
  await page.screenshot({ path: info.outputPath('s02-archive.png') });
  await expect(page.getByLabel('Куда импортировать').locator('option')).toHaveText([
    'Пепел Вейрмута',
    'Заметки по ваншотам',
    'Закрытый архив',
  ]);
  await axe();
});

test('S02-B6 the start panel creates a page and a database and then gives way to the home', async ({
  page,
}) => {
  await page.goto(home());
  await page.getByRole('button', { name: 'Новая база' }).click();
  await expect(page).toHaveURL(/\/page\/db-/);
  await expect(page.getByRole('heading', { level: 1, name: 'Новая база' })).toBeVisible();
  await page.goto(home());
  await expect(page.getByRole('heading', { name: 'Пространство пока пустое' })).toHaveCount(0);
});

test('S02-B6 «Новая страница» creates an untitled page and opens it for writing', async ({ page }) => {
  await page.goto(home());
  await page.getByRole('button', { name: 'Новая страница' }).click();
  await expect(page).toHaveURL(/\/page\/page-/);
  await expect(page.getByRole('heading', { level: 1, name: 'Без названия' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Заметка' }).first()).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: 'Навигация по пространству' }).getByRole('link', { name: 'Без названия' }),
  ).toBeVisible();
});

test('S02-B1 @firefox Tab reaches the destination, the archive and the check, enabled only for a ZIP', async ({
  page,
}) => {
  await openWizard(page);
  await expect(check(page)).toBeDisabled();
  await picker(page).setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('x') });
  await expect(check(page)).toBeDisabled();
  await picker(page).setInputFiles(archive('Вейрмут.zip'));
  await expect(page.getByText('Вейрмут.zip', { exact: true })).toBeVisible();
  await expect(check(page)).toBeEnabled();
  await page.getByLabel('Куда импортировать').focus();
  await page.keyboard.press('Tab');
  await expect(picker(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(check(page)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Читаем Вейрмут.zip')).toBeVisible();
});

test('S02-B2 reading can be cancelled without writes and Back keeps the mapping until the archive changes', async ({
  page,
  axe,
}, info) => {
  const previews: string[] = [];
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'POST') return;
    if (request.url().includes('/imports/preview')) previews.push(request.url());
    else if (request.url().includes('/imports')) writes.push(request.url());
  });
  await openWizard(page);
  await readArchive(page);
  await expect(page.getByText('В пространство пока ничего не записано: отмена ничего не изменит.')).toBeVisible();
  await page.getByRole('button', { name: 'Отменить' }).click();
  await expect(check(page)).toBeFocused();
  await expect(page.getByText('Вейрмут.zip', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Куда импортировать')).toHaveValue('weirmouth');
  await page.goto(home());
  await expect(page.getByRole('heading', { name: 'Пространство пока пустое' })).toBeVisible();
  expect(writes).toEqual([]);

  await openWizard(page);
  await readArchive(page);
  // Reading ends by itself, so the slower checks of this state come after the cancel.
  await expect(page.getByText('Читаем Вейрмут.zip')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s02-reading.png') });
  await axe();
  const faction = page.getByLabel('Свойство для «Фракция»');
  await faction.selectOption('text');
  await page.getByRole('button', { name: 'Назад' }).click();
  await expect(page.getByRole('navigation', { name: 'Шаги импорта' }).locator('[aria-current="step"]')).toHaveText(/Архив/);
  const before = previews.length;
  await check(page).click();
  await expect(faction).toHaveValue('text');
  expect(previews.length).toBe(before);
  await page.getByRole('button', { name: 'Назад' }).click();
  await page.getByLabel('Куда импортировать').selectOption('one-shots');
  await check(page).click();
  await expect(page.getByText(/Вейрмут\.zip → «Заметки по ваншотам»/)).toBeVisible();
  await expect(faction).toHaveValue('relation');
  expect(previews.length).toBe(before + 1);
  expect(writes).toEqual([]);
});

test('S02-B3 a damaged archive keeps the destination and focuses the picker', async ({ page, axe }, info) => {
  await openWizard(page);
  await page.getByLabel('Куда импортировать').selectOption('one-shots');
  for (const name of ['Повреждённый.zip', 'Фото.zip']) {
    await readArchive(page, name);
    await expect(page.getByText('Не удалось прочитать ' + name)).toBeVisible();
    await expect(page.getByText(name + ' · не прочитан')).toBeVisible();
    await expect(page.getByLabel('Куда импортировать')).toHaveValue('one-shots');
    await expect(check(page)).toBeDisabled();
    await expect(picker(page)).toBeFocused();
    await expect(page.getByText('Выбрать другой ZIP-файл')).toBeVisible();
    if (name === 'Повреждённый.zip') {
      await page.screenshot({ path: info.outputPath('s02-error.png') });
      await axe();
    }
  }
  await page.getByText('Выбрать другой ZIP-файл').click();
  await expect(picker(page)).toBeFocused();
  await picker(page).setInputFiles(archive('Вейрмут.zip'));
  await expect(check(page)).toBeEnabled();
  await expect(page.getByText(/Не удалось прочитать/)).toHaveCount(0);
});

test('S02-B7 the mapping lists the databases, fields and skipped items, and the choice decides the result', async ({
  page,
  axe,
}, info) => {
  await openWizard(page);
  await readArchive(page);
  await expect(page.getByText('Вейрмут.zip → «Пепел Вейрмута»: 12 страниц, 3 базы, 6 файлов.')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s02-mapping.png'), fullPage: true });
  await axe();
  const mapping = page.getByRole('region', { name: 'Сопоставление полей' });
  await expect(mapping.getByRole('heading', { level: 3 })).toHaveText([
    /NPC\s*48 записей/,
    /Сессии\s*14 записей/,
    /Фракции\s*6 записей/,
    'Не будут перенесены',
  ]);
  await expect(mapping.getByText('Всегда переносится в название')).toHaveCount(3);
  await expect(page.getByLabel('Свойство для «Фракция»').locator('option')).toHaveText([
    'Связь с базой «Фракции»',
    'Текст',
  ]);
  await expect(page.getByLabel('Свойство для «Статус»').locator('option')).toHaveText(['Выбор', 'Текст']);
  await expect(page.getByLabel('Свойство для «Дата»').locator('option')).toHaveText(['Дата', 'Текст']);
  const skipped = mapping.locator('.kms-import__table--skip tbody tr');
  await expect(skipped).toHaveText([
    /NPC › Влияние\s*Вычисляемое поле «Формула»: значения не переносятся/,
    /NPC › По фракциям\s*Представление «Доска»: записи перенесутся, вид — нет/,
    /Сессии › Новая сессия\s*Кнопка Notion: в KMS нет кнопок/,
  ]);
  await page.getByLabel('Свойство для «Фракция»').selectOption('text');
  await importButton(page).click();
  await expect(page.getByText(/Перенесено в «Пепел Вейрмута»/)).toBeVisible({ timeout: 20000 });
  await expect(page.getByText('Связь «Фракция»')).toHaveCount(0);
  // With the relation turned into text, the report checks the next relation instead.
  await expect(page.getByText('У Сессии связь «NPC» ведёт в базу «NPC»')).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Навигация по пространству' })
    .getByRole('link', { name: /^NPC/ })
    .click();
  const table = page.getByRole('table').first();
  await expect(table).toContainText('Орден Пепла');
  await expect(table.getByRole('link', { name: 'Орден Пепла' })).toHaveCount(0);
});

test('S02-B4 @firefox the import starts once, shows its progress and focuses the report', async ({ page, axe }, info) => {
  const starts: string[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST' && /\/imports$/.test(request.url())) starts.push(request.url());
  });
  await openWizard(page);
  await readArchive(page);
  await importButton(page).dblclick();
  await expect(page.getByText(/Переносим материалы · \d+ из 12 страниц/)).toBeVisible();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s02-progress.png') });
  await axe();
  await expect(page.getByText('Базы и файлы перенесутся после страниц.', { exact: false })).toBeVisible();
  const heading = page.getByRole('heading', { name: 'Что проверить' });
  await expect(heading).toBeFocused({ timeout: 20000 });
  await expect(page.getByRole('status').filter({ hasText: 'Перенесено в' })).toBeVisible();
  expect(starts).toHaveLength(1);
});

test('S02-B8 an interrupted import keeps what was transferred and cannot resume', async ({ page }) => {
  await runImport(page, 'Вейрмут.zip', 'owner,import,import-fail');
  await expect(page.getByText('Импорт остановился на странице «Правила»')).toBeVisible({ timeout: 20000 });
  await expect(
    page.getByText(
      'Перенесено в «Пепел Вейрмута»: 8 страниц, 0 баз, 0 файлов. Не перенесено: 4 страницы, 3 базы, 6 файлов.',
    ),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: /Продолжить/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'На главную' })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Импорт остановился на странице «Правила»')).toBeVisible();
  const sidebar = page.getByRole('navigation', { name: 'Навигация по пространству' });
  await expect(sidebar.getByRole('link', { name: 'Мир Вейрмута' })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: 'Заметки мастера' })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: /^Правила/ })).toHaveCount(0);
  await expect(sidebar.getByRole('link', { name: /^NPC/ })).toHaveCount(0);
});

test('S02-B9 the report gives the counts, the checks and the skipped items, and its links open the import', async ({
  page,
  axe,
}, info) => {
  await runImport(page);
  await expect(
    page.getByText('Перенесено в «Пепел Вейрмута»: 12 страниц, 3 базы, 6 файлов. Пропущено 3 объекта.'),
  ).toBeVisible({ timeout: 20000 });
  const checks = page.locator('.kms-import__checks li');
  await expect(checks).toHaveText([
    /Вложенные страницы и файлы\s*Карта переправы\.png на странице «Северная переправа»\s*Мир Вейрмута › Северная переправа/,
    /Записи и связи\s*У NPC связь «Фракция» ведёт в базу «Фракции»\s*База «NPC»/,
    /Файлы\s*6 файлов в папках «Правила» и «Карты»\s*Все файлы/,
  ]);
  await expect(page.locator('.kms-import__table--skip tbody tr')).toHaveCount(3);
  await page.screenshot({ path: info.outputPath('s02-report.png'), fullPage: true });
  await expect(page.getByRole('navigation', { name: 'Шаги импорта' }).locator('[aria-current="step"]')).toHaveText(/Отчёт/);
  await axe();
  const sidebar = page.getByRole('navigation', { name: 'Навигация по пространству' });
  await expect(sidebar.getByRole('link', { name: /^NPC/ })).toContainText('48');
  await expect(sidebar.getByRole('link', { name: /^Все файлы/ })).toContainText('6');

  await page.getByRole('link', { name: 'Мир Вейрмута › Северная переправа' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Северная переправа' })).toBeVisible();
  await expect(page.getByText('Карта переправы.png')).toBeVisible();
  await page.goBack();
  await expect(page.getByText(/Перенесено в «Пепел Вейрмута»/)).toBeVisible();
  await page.getByRole('link', { name: 'Все файлы' }).last().click();
  // The «Правила» and «Карты» pages share their names with the folders, which carry counts.
  await expect(sidebar.getByRole('link', { name: 'Правила 3', exact: true })).toBeVisible();
  await expect(sidebar.getByRole('link', { name: 'Карты 3', exact: true })).toBeVisible();
  await page.goBack();
  await page.getByRole('link', { name: 'На главную' }).click();
  await expect(page).toHaveURL(/\/w\/weirmouth\?/);
});

test('S02-B5 imported pages resolve nesting, attachments and links, and NPC keeps its faction', async ({
  page,
}) => {
  await runImport(page);
  await expect(page.getByText(/Перенесено в «Пепел Вейрмута»/)).toBeVisible({ timeout: 20000 });
  await page.getByRole('link', { name: 'Мир Вейрмута › Северная переправа' }).click();
  await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText('Мир Вейрмута');
  await expect(page.getByRole('button', { name: 'Карта переправы.png' })).toBeVisible();
  await page.getByRole('link', { name: 'Нижний город', exact: true }).last().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Нижний город' })).toBeVisible();
  const sidebar = page.getByRole('navigation', { name: 'Навигация по пространству' });
  for (const [name, count] of [
    ['NPC', '48'],
    ['Сессии', '14'],
    ['Фракции', '6'],
  ])
    await expect(sidebar.getByRole('link', { name: new RegExp('^' + name) })).toContainText(count);
  await sidebar.getByRole('link', { name: /^NPC/ }).click();
  const npc = page.getByRole('table').first();
  await expect(npc.locator('tbody tr')).toHaveCount(48);
  await expect(npc.getByRole('row', { name: /Мара Вест/ }).getByRole('link', { name: 'Орден Пепла' })).toBeVisible();
  await npc.getByRole('row', { name: /Мара Вест/ }).getByRole('link', { name: 'Орден Пепла' }).click();
  // The relation opens the faction's record in the «Фракции» database.
  await expect(page).toHaveURL(/#record-impdb-/);
  await expect(page.getByRole('heading', { name: 'Орден Пепла' }).first()).toBeVisible();
});

test('S02-B10 MVP-1 @firefox every supported property type imports and the unsupported ones are reported', async ({
  page,
}) => {
  await runImport(page, 'Все типы.zip');
  await expect(page.getByText(/Пропущено 5 объектов\./)).toBeVisible({ timeout: 20000 });
  await expect(page.locator('.kms-import__table--skip tbody tr')).toHaveText([
    /Все типы › Этап/,
    /Все типы › Сила/,
    /Все типы › Открыть/,
    /Все типы › Галерея/,
    /Все типы › Календарь/,
  ]);
  await page.getByRole('navigation', { name: 'Навигация по пространству' }).getByRole('link', { name: /^Все типы/ }).click();
  const table = page.getByRole('table').first();
  for (const column of ['Описание', 'Уровень', 'Отношение', 'Метки', 'Встреча', 'Готово', 'Источник', 'Место', 'Ответственный'])
    await expect(table.getByRole('columnheader', { name: column })).toBeVisible();
  await expect(table.getByRole('row', { name: /Вторая/ })).toContainText('Рынок');
});

test('MVP-1 @firefox a reviewed Notion import opens its pages, nesting, files and links and reports what was skipped', async ({
  page,
}) => {
  await openWizard(page);
  await readArchive(page);
  const mapping = page.getByRole('region', { name: 'Сопоставление полей' });
  await expect(mapping.getByRole('heading', { level: 3 })).toHaveText([
    /NPC\s*48 записей/,
    /Сессии\s*14 записей/,
    /Фракции\s*6 записей/,
    'Не будут перенесены',
  ]);
  await expect(page.getByLabel('Свойство для «Фракция»')).toHaveValue(/relation/);
  await importButton(page).click();
  await expect(page.getByText(/Перенесено в «Пепел Вейрмута»/)).toBeVisible({ timeout: 20000 });
  await expect(page.getByText(/Пропущено 3 объект/)).toBeVisible();
  await expect(page.locator('.kms-import__table--skip tbody tr')).toHaveText([
    /NPC › Влияние/,
    /NPC › По фракциям/,
    /Сессии › Новая сессия/,
  ]);
  await page.getByRole('link', { name: 'Мир Вейрмута › Северная переправа' }).click();
  await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText('Мир Вейрмута');
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Карта переправы.png' }).click(),
  ]);
  expect(file.suggestedFilename()).toBe('Карта переправы.png');
  await page.getByRole('link', { name: 'Нижний город', exact: true }).last().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Нижний город' })).toBeVisible();
  const sidebar = page.getByRole('navigation', { name: 'Навигация по пространству' });
  await sidebar.getByRole('link', { name: /^NPC/ }).click();
  const npc = page.getByRole('table').first();
  await expect(npc.locator('tbody tr')).toHaveCount(48);
  await npc.getByRole('row', { name: /Мара Вест/ }).getByRole('link', { name: 'Орден Пепла' }).click();
  await expect(page.getByRole('heading', { name: 'Орден Пепла' }).first()).toBeVisible();
});

test(
  'S02-B9 S02-B5 B-02-01 @firefox after a reload the report destinations open the imported page, file and relation by ID',
  caseMeta('US-02', 'B-02-01'),
  async ({ page }) => {
    await runImport(page);
    await expect(page.getByText(/Перенесено в «Пепел Вейрмута»/)).toBeVisible({ timeout: 20000 });
    const childLink = page.getByRole('link', { name: 'Мир Вейрмута › Северная переправа' });
    const recordsLink = page.getByRole('link', { name: 'База «NPC»' });
    const child = await childLink.getAttribute('href');
    const records = await recordsLink.getAttribute('href');
    expect(child).toMatch(/\/page\/[^/?#]+/);
    expect(records).toMatch(/\/page\/[^/?#]+/);
    await page.reload();

    // The child page persists under its ID, inside its parent, with its attachment.
    await page.goto(child!);
    await expect(page.getByRole('heading', { level: 1, name: 'Северная переправа' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText('Мир Вейрмута');
    const childId = new URL(page.url()).pathname.split('/').pop();
    expect(child).toContain(childId!);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Карта переправы.png' }).click(),
    ]);
    expect(download.suggestedFilename()).toBe('Карта переправы.png');

    // The relation keeps its target record ID.
    await page.goto(records!);
    const npc = page.getByRole('table').first();
    const faction = npc.getByRole('row', { name: /Мара Вест/ }).getByRole('link', { name: 'Орден Пепла' });
    const target = await faction.getAttribute('href');
    expect(target).toMatch(/#record-impdb-/);
    await page.goto(target!);
    await page.reload();
    await expect(page).toHaveURL(new RegExp(target!.split('#')[1]));
    await expect(page.getByRole('heading', { name: 'Орден Пепла' }).first()).toBeVisible();
  },
);
