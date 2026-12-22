import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 890 } });

const npc = '/w/campaign/page/npc?scenario=';
const ilmar = 'Илмар Ворс';
const region = (page: Page, label = 'НПС') =>
  page.getByRole('region', { name: label, exact: true });
const open = (page: Page, title = ilmar) =>
  page.getByRole('link', { name: 'Открыть «' + title + '»', exact: true });
const peek = (page: Page, title = ilmar) =>
  page.getByRole('complementary', { name: title, exact: true });

test('S04-B1 peek and full record preserve selection, search, offset and originating focus @firefox', async ({
  page,
}, testInfo) => {
  await page.goto(npc + 'owner');
  await page.getByRole('button', { name: 'Поиск', exact: true }).click();
  const search = page.getByRole('searchbox', { name: 'Поиск в базе' });
  await search.fill('Илмар');
  await page.getByRole('checkbox', { name: 'Выбрать «Илмар Ворс»' }).check();
  await region(page).evaluate((node) => {
    node.scrollLeft = 85;
  });
  await open(page).focus();
  await open(page).press('Enter');
  await expect(peek(page)).toBeVisible();
  await expect(search).toHaveValue('Илмар');
  await expect(page.getByRole('checkbox', { name: 'Выбрать «Илмар Ворс»' })).toBeChecked();
  await page.getByRole('button', { name: 'Открыть как страницу' }).click();
  await expect(page).toHaveURL(/#record-npc-ilmar$/);
  await page.goBack();
  await expect(open(page)).toBeFocused();
  await expect(search).toHaveValue('Илмар');
  await expect(page.getByRole('checkbox', { name: 'Выбрать «Илмар Ворс»' })).toBeChecked();
  expect(await region(page).evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
  await page.screenshot({ path: testInfo.outputPath('npc-filtered-selection.png') });
});

test('S04-B2 nested filters, saved view, scoped selection and bulk actions @firefox', async ({
  page,
}, testInfo) => {
  await page.goto(npc + 'owner');
  await page.getByRole('button', { name: 'Фильтр', exact: true }).click();
  const filter = page.getByRole('region', { name: 'Расширенный фильтр' });
  await filter.getByRole('button', { name: 'Добавить группу' }).first().click();
  const group = filter.getByRole('group', { name: 'Вложенная группа' });
  await group.getByLabel('Значение', { exact: true }).fill('Илмар');
  await group.getByRole('button', { name: 'Добавить условие' }).click();
  await group.getByLabel('Значение', { exact: true }).nth(1).fill('Лена');
  await filter.getByRole('button', { name: 'Применить' }).click();
  await expect(
    region(page)
      .getByRole('row')
      .filter({ hasText: /Илмар|Лена/ }),
  ).toHaveCount(2);
  await expect(region(page).getByText('Гарен', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Вид', exact: true }).click();
  await page.getByLabel('Название представления').fill('У переправы');
  await page.getByLabel('Группировка').selectOption('disposition');
  await page.getByRole('checkbox', { name: 'Переносить текст в строках' }).check();
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByRole('link', { name: 'У переправы' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await page.reload();
  await expect(region(page).getByText('Лена Край', { exact: true })).toBeVisible();
  await expect(region(page).getByRole('table')).toHaveClass(/kms-record-table--wrap/);
  await region(page).getByRole('cell', { name: 'Количество 2' }).focus();
  await expect(region(page).getByRole('cell', { name: 'Количество 2' })).toBeFocused();
  await expect(region(page).getByText('Гарен', { exact: true })).toHaveCount(0);
  const all = page.getByRole('checkbox', { name: 'Выбрать все видимые записи' });
  await all.focus();
  await all.press('Space');
  const selection = page.getByRole('group', { name: 'Выбранные записи' });
  await expect(selection).toContainText('Выбрано записей: 2');
  await page.screenshot({ path: testInfo.outputPath('database-selection.png') });
  await selection.getByRole('button', { name: 'Изменить свойство' }).click();
  await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  await expect(selection).toContainText('Выбрано записей: 2');
  await selection.getByRole('button', { name: 'Отменить выбор' }).press('Enter');
  await expect(all).toBeFocused();
  await all.press('Space');
  await selection.getByRole('button', { name: 'Изменить свойство' }).click();
  await page.getByLabel('Свойство', { exact: true }).selectOption('owner');
  await page.getByLabel('Значение', { exact: true }).fill('Вика');
  await page.getByRole('button', { name: 'Применить', exact: true }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Обновлено записей: 2' })).toBeVisible();
  await all.press('Space');
  await selection.getByRole('button', { name: 'Дублировать' }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'Дублировано записей: 2' }),
  ).toBeVisible();
  await expect(region(page).getByText('Илмар Ворс · копия', { exact: true })).toBeVisible();
  await expect(region(page).getByText('Гарен · копия')).toHaveCount(0);
});

test('S04-B3 table controls remain available beside a peek and template defaults are copied @firefox', async ({
  page,
}) => {
  await page.goto(npc + 'owner');
  await open(page).click();
  await expect(peek(page)).toBeVisible();
  const table = region(page);
  const width = table.getByRole('button', { name: 'Ширина свойства: Имя' });
  const before = (await width.evaluate((node) => node.parentElement!.getBoundingClientRect()))
    .width;
  await width.press('ArrowRight');
  expect(
    (await width.evaluate((node) => node.parentElement!.getBoundingClientRect())).width,
  ).toBeGreaterThan(before);
  await table.getByRole('button', { name: 'Свойство: Локация' }).click();
  await page.getByRole('button', { name: 'Переместить вправо', exact: true }).click();
  await expect(table.getByRole('columnheader').nth(1)).toContainText('Имя');
  await expect(table.getByRole('columnheader').nth(2)).toContainText('Фракция');
  await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  await page.getByRole('button', { name: 'Сортировка', exact: true }).click();
  await page.getByRole('button', { name: 'Добавить сортировку' }).click();
  await page.getByLabel('Порядок').selectOption('desc');
  await page.getByRole('button', { name: 'Готово', exact: true }).click();
  await expect(peek(page)).toBeVisible();
  await expect(table.locator('tbody tr').first()).toContainText('Хранитель архива');
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  const templates = page.getByRole('button', { name: 'Создать из шаблона' });
  await templates.click();
  await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
  await page.getByLabel('Название записи', { exact: true }).fill('Новый проводник');
  await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
  const old = peek(page, 'Новый проводник');
  await expect(old).toContainText('Северная переправа');
  const number = await old.getByText(/^№ /).innerText();
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  await templates.click();
  await page.getByRole('button', { name: 'Изменить шаблон «НПС · базовый»' }).click();
  await page.getByLabel('Локация', { exact: true }).fill('Нижний город');
  await page.getByRole('button', { name: 'Сохранить шаблон' }).click();
  await templates.click();
  await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
  await page.getByLabel('Название записи', { exact: true }).fill('Новый проводник у ворот');
  await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
  const next = peek(page, 'Новый проводник у ворот');
  await expect(next).toContainText('Нижний город');
  await expect(next.getByText(/^№ /)).not.toHaveText(number);
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  await open(page, 'Новый проводник').click();
  await expect(old).toContainText('Северная переправа');
});

test('S04-B4 reader projection removes restrictions before searching and drawing @firefox', async ({
  page,
}) => {
  await page.goto(npc + 'reader');
  const table = region(page);
  await expect(table.getByText(ilmar, { exact: true })).toBeVisible();
  await expect(table).not.toContainText(
    /Заметки мастера|Ночной дозорный|Хранитель архива|Ждёт ответ/,
  );
  await page.getByRole('button', { name: 'Поиск', exact: true }).click();
  const projection = await page.evaluate(async () => {
    const response = await fetch('/api/workspaces/campaign/pages/npc', {
      headers: { 'x-kms-demo-account': 'anya' },
    });
    return (await response.json()).note.records as {
      id: string;
      body?: string;
      session?: string;
      values?: Record<string, string>;
    }[];
  });
  expect(projection.every((row) => !row.body && !row.values?.secret)).toBe(true);
  expect(projection.find((row) => row.id === 'npc-mara-archive')?.session).toBeUndefined();
  await page.getByRole('searchbox', { name: 'Поиск в базе' }).fill('Ждёт ответ');
  await expect(page.getByText('Записи не найдены')).toBeVisible();
  const status = await page.evaluate(async () => {
    const response = await fetch('/api/workspaces/campaign/records/npc-ilmar', {
      method: 'PUT',
      headers: { 'x-kms-demo-account': 'anya', 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Переименовано' }),
    });
    return response.status;
  });
  expect(status).toBe(403);
  await page.goto('/w/campaign/page/encounters?scenario=reader');
  await expect(region(page, 'Случайные встречи')).not.toContainText('Зов архива');
  await expect(region(page, 'Случайные встречи')).toContainText('Сумма весов 6');
  await page.goto(npc + 'member');
  await open(page, 'Лена Край').click();
  await peek(page, 'Лена Край')
    .getByRole('textbox', { name: 'Название записи' })
    .fill('Лена Край, проводник');
  await expect(peek(page, 'Лена Край, проводник')).toBeVisible();
  await expect(
    peek(page, 'Лена Край, проводник').getByRole('status').filter({ hasText: 'Сохранено' }),
  ).toBeVisible();
});

test('S04-B5 a weighted draw opens one eligible card and explains an empty draw @firefox', async ({
  page,
}, testInfo) => {
  await page.addInitScript(() => {
    Math.random = () => 0.12;
  });
  await page.goto('/w/campaign/page/encounters?scenario=owner');
  const draw = page.getByRole('button', { name: 'Бросить', exact: true });
  await draw.click();
  await expect(page.getByText('Выпало: Торговцы на рассвете')).toBeVisible();
  await expect(peek(page, 'Северная переправа')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('weighted-draw.png') });
  await page.getByRole('button', { name: 'Поиск', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Поиск в базе' }).fill('нет такой встречи');
  await expect(draw).toHaveAttribute('aria-disabled', 'true');
  await draw.focus();
  await expect(
    page.getByText('Добавьте строку с положительным весом и связанной карточкой.'),
  ).toBeVisible();
});

test('S04-B6 pointer and keyboard resize the peek and persist per reader @firefox', async ({
  page,
}) => {
  await page.goto(npc + 'owner');
  await open(page).click();
  const handle = page.getByRole('separator', { name: 'Ширина бокового просмотра' });
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await handle.press('ArrowLeft');
  await expect(handle).toHaveAttribute('aria-valuenow', '55');
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '30');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '70');
  await handle.press('ArrowRight');
  await handle.press('ArrowRight');
  await handle.press('ArrowRight');
  await handle.press('ArrowRight');
  const box = (await handle.boundingBox())!;
  await page.mouse.move(box.x + box.width - 3, box.y + 120);
  await page.mouse.down();
  await page.mouse.move(box.x + 90, box.y + 120, { steps: 5 });
  await page.mouse.up();
  const dragged = Number(await handle.getAttribute('aria-valuenow'));
  expect(dragged).toBeLessThan(50);
  await page.reload();
  await open(page).click();
  await expect(handle).toHaveAttribute('aria-valuenow', String(dragged));
  await page.goto(npc + 'reader');
  await open(page).click();
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
});

test('S04-B7 editable peek keeps immediate draft on expand and restores keyboard focus @firefox', async ({
  page,
}, testInfo) => {
  await page.goto(npc + 'owner');
  await open(page).focus();
  await open(page).press('Enter');
  await expect(peek(page).getByRole('heading', { name: ilmar, exact: true })).toBeFocused();
  const history = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await history.fill(
    'История отредактирована в боковой панели.\n' + 'Подробности встречи.\n'.repeat(70),
  );
  const scroller = page.locator('.record-pane');
  await scroller.evaluate((element) => {
    element.scrollTop = 110;
  });
  await page.getByRole('button', { name: 'Открыть как страницу' }).click();
  await expect(history).toContainText('История отредактирована в боковой панели.');
  await expect.poll(() => scroller.evaluate((element) => element.scrollTop)).toBe(110);
  await expect(page.getByRole('status').filter({ hasText: 'Сохранено' })).toBeVisible();
  await page.reload();
  await expect(history).toContainText('История отредактирована в боковой панели.');
  await page.getByRole('button', { name: 'К таблице' }).click();
  await open(page).press('Enter');
  await page.keyboard.press('Escape');
  await expect(open(page)).toBeFocused();
  await open(page).click();
  await page.screenshot({ path: testInfo.outputPath('database-editable-peek.png') });
});

test('S04-B8 the reader peek offers no edit targets and omits restricted data @firefox', async ({
  page,
}, testInfo) => {
  await page.goto(npc + 'reader');
  await open(page).click();
  await expect(peek(page)).toBeVisible();
  await expect(peek(page).getByRole('textbox')).toHaveCount(0);
  await expect(peek(page)).not.toContainText(/Заметки мастера|Ждёт ответ/);
  await expect(
    page.getByRole('button', { name: /Добавить свойство|Создать из шаблона/ }),
  ).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath('database-reader-peek.png') });
  await page.goto(npc + 'reader#record-npc-watch');
  await expect(page.getByText('Запись недоступна')).toBeVisible();
  await expect(page.getByText('Ночной дозорный')).toHaveCount(0);
});

test('MVP-2 an NPC from a template links to a faction, filters in a saved view and appears in the session plan @firefox', async ({
  page,
}) => {
  const plan = page.getByRole('region', { name: /НПС/ }).first();
  await page.goto('/w/campaign/page/session-14?scenario=owner');
  await expect(plan.getByText(ilmar)).toBeVisible();
  await expect(plan.getByText('Мира Солт', { exact: true })).toHaveCount(0);
  await page.goto(npc + 'owner');
  // The NPC joins the session because it is created in the view filtered to that session.
  await page.getByRole('link', { name: 'Сессия 14', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Сессия 14', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'Создать из шаблона' }).click();
  await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
  await page.getByLabel('Название записи', { exact: true }).fill('Мира Солт');
  await page.getByLabel('Фракция', { exact: true }).fill('Орден Фонаря');
  await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
  const card = peek(page, 'Мира Солт');
  await expect(card).toContainText('Северная переправа');
  await expect(card.getByRole('link', { name: 'Орден Фонаря' })).toBeVisible();
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  await page.getByRole('button', { name: 'Фильтр', exact: true }).click();
  const filter = page.getByRole('region', { name: 'Расширенный фильтр' });
  await filter.getByRole('button', { name: 'Добавить условие' }).first().click();
  await filter.getByLabel('Свойство', { exact: true }).last().selectOption('faction');
  await filter.getByLabel('Значение', { exact: true }).last().fill('Фонар');
  await filter.getByRole('button', { name: 'Применить' }).click();
  await page.getByRole('button', { name: 'Вид', exact: true }).click();
  await page.getByLabel('Название представления').fill('Люди Фонаря');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Люди Фонаря', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(open(page, 'Мира Солт')).toBeVisible();
  await expect(open(page)).toHaveCount(0);
  await open(page, 'Мира Солт').click();
  await expect(card).toBeVisible();
  await page.getByRole('button', { name: 'Открыть как страницу' }).click();
  await expect(page.getByRole('heading', { name: 'Мира Солт' })).toBeVisible();
  await page.goto('/w/campaign/page/session-14?scenario=owner');
  await expect(plan.getByText('Мира Солт', { exact: true })).toBeVisible();
});

test('MVP-12 a weighted draw opens the card and an empty table explains why nothing is drawn @firefox', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Math.random = () => 0.12;
  });
  await page.goto('/w/campaign/page/encounters?scenario=owner');
  const draw = page.getByRole('button', { name: 'Бросить', exact: true });
  await draw.click();
  await expect(page.getByText('Выпало: Торговцы на рассвете')).toBeVisible();
  const card = peek(page, 'Северная переправа');
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Открыть как страницу' }).click();
  await expect(page.getByRole('heading', { name: 'Северная переправа' })).toBeVisible();
  await page.goBack();
  await page.getByRole('button', { name: 'Поиск', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Поиск в базе' }).fill('нет такой встречи');
  await expect(draw).toHaveAttribute('aria-disabled', 'true');
  await draw.focus();
  await expect(
    page.getByText('Добавьте строку с положительным весом и связанной карточкой.'),
  ).toBeVisible();
});

const lena = 'Лена Край';
const editCell = (page: Page, field: string, row = ilmar) =>
  region(page).getByRole('button', { name: field + ' · ' + row, exact: true });
const editor = (page: Page) => page.getByRole('dialog');
const saveCell = async (page: Page) => {
  await editor(page).getByRole('button', { name: 'Сохранить' }).click();
  await expect(editor(page)).toHaveCount(0);
};

test('S04-B1 S04-B4 C-04-01 @firefox inline date respects row permissions', {
  annotation: [{ type: 'story', description: 'US-04' }, { type: 'case', description: 'C-04-01' }],
}, async ({ page, context }) => {
  await page.goto(npc + 'member');
  await expect(open(page, lena)).toBeVisible();
  await expect(editCell(page, 'Встреча')).toHaveCount(0);
  const cell = editCell(page, 'Встреча', lena);
  await cell.press('Enter');
  const date = editor(page).getByLabel('Встреча', { exact: true });
  await date.fill('2027-02-16');
  await date.press('Escape');
  await expect(cell).toBeFocused();
  await expect(cell.locator('time')).toHaveAttribute('datetime', '2026-11-28');
  await cell.click();
  await date.fill('2027-02-16');
  await saveCell(page);
  await expect(peek(page, lena)).toHaveCount(0);
  await page.reload();
  await expect(cell.locator('time')).toHaveAttribute('datetime', '2027-02-16');
  const reader = await context.newPage();
  await reader.goto(npc + 'reader');
  const row = region(reader).getByRole('row').filter({ hasText: lena });
  await expect(row.locator('time')).toHaveAttribute('datetime', '2027-02-16');
  await expect(editCell(reader, 'Встреча', lena)).toHaveCount(0);
  expect(await reader.evaluate(async () => (await fetch('/api/workspaces/campaign/records/npc-lena', {
    method: 'PUT', headers: { 'x-kms-demo-account': 'anya', 'Content-Type': 'application/json' },
    body: JSON.stringify({ values: { meeting: '2028-01-01', tags: 'Запрещено' } }),
  })).status)).toBe(403);
});

test('S04-B1 S08-B1 C-04-01 @firefox the session date uses the session write path', {
  annotation: [{ type: 'story', description: 'US-04' }, { type: 'case', description: 'C-04-01' }],
}, async ({ page }) => {
  await page.goto('/w/campaign/page/sessions?scenario=owner');
  const cell = region(page, 'Сессии').getByRole('button', { name: /^Дата · Сессия 14/ });
  await cell.click();
  await editor(page).getByLabel('Дата', { exact: true }).fill('2027-04-10');
  await saveCell(page);
  await page.reload();
  await expect(cell.locator('time')).toHaveAttribute('datetime', '2027-04-10');
  await expect(page.getByRole('complementary', { name: /Сессия 14/ })).toHaveCount(0);
});

test('S04-B2 S04-B4 C-04-02 @firefox reuse single and multiple choices across rows', {
  annotation: [{ type: 'story', description: 'US-04' }, { type: 'case', description: 'C-04-02' }],
}, async ({ page, context }, info) => {
  await page.goto(npc + 'owner');
  const input = editor(page).getByRole('textbox');
  const option = (name: string) => editor(page).getByRole('button', { name, exact: true });
  const enter = async (name: string) => {
    await input.fill(name);
    await input.press('Enter');
  };
  await editCell(page, 'Отношение').click();
  await expect(input).toBeFocused();
  await expect(editor(page).getByRole('radio')).toHaveCount(0);
  await expect(option('Сохранить')).toHaveCount(0);
  await editor(page).screenshot({ path: info.outputPath('single.png') });
  await enter('Союз');
  await expect(editCell(page, 'Отношение')).toHaveText('Союз');
  await editCell(page, 'Отношение').click();
  await option('Союзник').click();
  await editCell(page, 'Отношение').click();
  await enter('союз');
  await expect(editCell(page, 'Отношение')).toHaveText('Союз');
  await editCell(page, 'Отношение').click();
  await enter('Посредник');
  await expect(editor(page)).toHaveCount(0);
  await expect(editCell(page, 'Отношение')).toHaveText('Посредник');
  await editCell(page, 'Отношение').click();
  await option('Союзник').click();
  await editCell(page, 'Метки').click();
  await enter('Порт');
  await expect(option('Убрать «Порт»')).toBeVisible();
  await enter('Совет');
  await expect(option('Убрать «Совет»')).toBeVisible();
  await input.press('Escape');
  await expect(editCell(page, 'Метки')).toBeFocused();
  await page.reload();
  await editCell(page, 'Отношение', lena).click();
  await expect(option('Порт')).toHaveCount(0);
  await input.fill('поср');
  await expect(option('Союзник')).toHaveCount(0);
  await option('Посредник').click();
  await editCell(page, 'Метки', lena).click();
  await option('Порт').click();
  await option('Совет').click();
  await expect(option('Убрать «Совет»')).toBeVisible();
  await expect(editor(page).getByRole('checkbox')).toHaveCount(0);
  await editor(page).screenshot({ path: info.outputPath('multiple.png') });
  await option('Убрать «Порт»').click();
  await expect(option('Порт')).toHaveAttribute('aria-pressed', 'false');
  await option('Порт').click();
  await expect(option('Убрать «Порт»')).toBeVisible();
  await option('Настроить «Порт»').click();
  await editor(page).screenshot({ path: info.outputPath('color.png') });
  await page.keyboard.press('Escape');
  await expect(option('Зелёный')).toHaveCount(0);
  await expect(input).toBeFocused();
  await option('Настроить «Порт»').click();
  await option('Зелёный').click();
  await expect(option('Порт').locator('.kms-select')).toHaveClass(/success/);
  const order = editor(page).locator('.kms-choice__option');
  await option('Переместить «Совет»').press('ArrowUp');
  await expect(order).toHaveText(['Совет', 'Порт']);
  await option('Переместить «Порт»').dragTo(option('Совет'));
  await expect(order).toHaveText(['Порт', 'Совет']);
  await option('Переместить «Порт»').press('ArrowDown');
  await expect(order).toHaveText(['Совет', 'Порт']);
  await page.screenshot({ path: info.outputPath('choices.png') });
  await page.reload();
  await expect(editCell(page, 'Отношение', lena)).toHaveText('Посредник');
  await expect(editCell(page, 'Отношение')).toHaveText('Союзник');
  for (const title of [ilmar, lena]) {
    const tags = editCell(page, 'Метки', title);
    await expect(tags.locator('.kms-select')).toHaveCount(2);
    await expect(tags.locator('.kms-select--success')).toHaveText('Порт');
  }
  await editCell(page, 'Метки').click();
  await expect(order).toHaveText(['Совет', 'Порт']);
  const reader = await context.newPage();
  await reader.goto(npc + 'reader');
  const row = region(reader).getByRole('row').filter({ hasText: lena });
  await expect(row.locator('.kms-choice-values .kms-select')).toHaveText(['Посредник','Совет','Порт']);
  await expect(editCell(reader, 'Метки', lena)).toHaveCount(0);
  await reader.goto(npc + 'member');
  await editCell(reader, 'Отношение', lena).click();
  await expect(editor(reader).getByRole('button', {name:'Посредник',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(editor(reader)).not.toContainText('Враждебное');
  await expect(editor(reader).getByRole('button',{name:/Настроить/})).toHaveCount(0);
  expect(await reader.evaluate(async () => (await fetch('/api/workspaces/campaign/records/npc-lena', {
    method:'PUT', headers:{'x-kms-demo-account':'boris','Content-Type':'application/json'},
    body:JSON.stringify({configure:{property:'tags',options:[]}}),
  })).status)).toBe(403);
});

const caseMeta = (story: string, id: string) => ({
  annotation: [
    { type: 'story', description: story },
    { type: 'case', description: id },
  ],
});

test(
  'S04-B9 B-04-01 @firefox a renamed property stays one column after reload and keeps row values',
  caseMeta('US-04', 'B-04-01'),
  async ({ page }) => {
    await page.goto(npc + 'owner');
    const table = region(page);
    await page.getByRole('button', { name: 'Добавить свойство', exact: true }).click();
    await page.getByLabel('Название свойства', { exact: true }).fill('Прозвище');
    await page.getByLabel('Тип свойства', { exact: true }).selectOption('text');
    await page
      .getByRole('region', { name: 'Свойство', exact: true })
      .getByText('Добавить свойство', { exact: true })
      .click();
    await editCell(page, 'Прозвище').click();
    await editor(page).locator('input').fill('Тихий');
    await saveCell(page);
    await editCell(page, 'Прозвище', lena).click();
    await editor(page).locator('input').fill('Перо');
    await saveCell(page);
    await table.getByRole('button', { name: 'Свойство: Прозвище' }).click();
    await page.getByLabel('Название свойства', { exact: true }).fill('Кличка');
    await page.getByRole('region', { name: 'Свойство', exact: true }).getByText('Сохранить', { exact: true }).click();
    await expect(table.getByRole('columnheader', { name: 'Кличка' })).toHaveCount(1);
    await page.reload();
    await expect(table.getByRole('columnheader', { name: 'Кличка' })).toHaveCount(1);
    await expect(table.getByRole('columnheader', { name: 'Прозвище' })).toHaveCount(0);
    await expect(editCell(page, 'Кличка')).toContainText('Тихий');
    await expect(editCell(page, 'Кличка', lena)).toContainText('Перо');
  },
);

test(
  'S04-B10 B-05-01 @firefox the faction link of a new NPC opens the faction by ID and survives reopening',
  caseMeta('US-05', 'B-05-01'),
  async ({ page }) => {
    await page.goto(npc + 'owner');
    await page.getByRole('button', { name: 'Создать из шаблона' }).click();
    await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
    await page.getByLabel('Название записи', { exact: true }).fill('Ирма Брод');
    await page.getByLabel('Фракция', { exact: true }).fill('Орден Фонаря');
    await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
    const card = peek(page, 'Ирма Брод');
    const faction = card.getByRole('link', { name: 'Орден Фонаря' });
    const href = await faction.getAttribute('href');
    expect(href).toContain('faction-lantern');
    await faction.click();
    await expect(page).toHaveURL(/faction-lantern/);
    await expect(page.getByRole('heading', { name: 'Орден Фонаря' }).first()).toBeVisible();
    await page.goBack();
    await page.reload();
    await open(page, 'Ирма Брод').click();
    await expect(card.getByRole('link', { name: 'Орден Фонаря' })).toHaveAttribute('href', href!);
  },
);

test(
  'S04-B2 B-06-01 @firefox two views over the same rows keep their own grouping, sort and properties after reload',
  caseMeta('US-06', 'B-06-01'),
  async ({ page }) => {
    await page.goto(npc + 'owner');
    const table = region(page);
    const view = async (name: string, group: string, hide?: string, descending = false) => {
      if (descending) {
        await page.getByRole('button', { name: 'Сортировка', exact: true }).click();
        await page.getByRole('button', { name: 'Добавить сортировку' }).click();
        await page.getByLabel('Порядок').selectOption('desc');
        await page.getByRole('button', { name: 'Готово', exact: true }).click();
      }
      await page.getByRole('button', { name: 'Вид', exact: true }).click();
      await page.getByLabel('Название представления').fill(name);
      await page.getByLabel('Группировка').selectOption(group);
      if (hide)
        await page
          .getByRole('region', { name: 'Параметры представления' })
          .getByRole('checkbox', { name: hide, exact: true })
          .uncheck();
      await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
      await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'page');
    };
    await view('По отношению', 'disposition', 'Локация', true);
    await page.getByRole('link', { name: 'Сессия 14', exact: true }).click();
    await view('Плоский список', '');
    await page.reload();
    const rows = table.locator('tbody tr').filter({ hasNot: page.locator('.kms-db__group') });
    await page.getByRole('link', { name: 'По отношению', exact: true }).click();
    await expect(table.locator('.kms-db__group').first()).toBeVisible();
    await expect(table.getByRole('columnheader', { name: 'Локация' })).toHaveCount(0);
    const grouped = await table.getByRole('link', { name: /^Открыть «/ }).allInnerTexts();
    await page.getByRole('link', { name: 'Плоский список', exact: true }).click();
    await expect(table.locator('.kms-db__group')).toHaveCount(0);
    await expect(table.getByRole('columnheader', { name: 'Локация' })).toHaveCount(1);
    await expect(rows.first()).not.toContainText('Хранитель архива');
    const flat = await table.getByRole('link', { name: /^Открыть «/ }).allInnerTexts();
    expect([...flat].sort()).toEqual([...grouped].sort());
    await page.getByRole('link', { name: 'По отношению', exact: true }).click();
    await expect(table.getByRole('columnheader', { name: 'Локация' })).toHaveCount(0);
  },
);

test(
  'S04-B3 B-15-01 @firefox a template body change applies only to records created after it',
  caseMeta('US-15', 'B-15-01'),
  async ({ page }) => {
    await page.goto(npc + 'owner');
    const templates = page.getByRole('button', { name: 'Создать из шаблона' });
    const create = async (name: string) => {
      await templates.click();
      await page.getByRole('button', { name: 'НПС · базовый', exact: true }).click();
      await page.getByLabel('Название записи', { exact: true }).fill(name);
      await page.getByRole('button', { name: 'Создать запись', exact: true }).click();
      await expect(peek(page, name)).toBeVisible();
      await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
    };
    const body = (name: string) => peek(page, name).getByRole('textbox', { name: 'Заметка', exact: true }).first();
    await templates.click();
    await page.getByRole('button', { name: 'Изменить шаблон «НПС · базовый»' }).click();
    await page.getByLabel('История', { exact: true }).fill('Старая история из шаблона');
    await page.getByRole('button', { name: 'Сохранить шаблон' }).click();
    await create('Запись А');
    await templates.click();
    await page.getByRole('button', { name: 'Изменить шаблон «НПС · базовый»' }).click();
    await page.getByLabel('История', { exact: true }).fill('Новая история из шаблона');
    await page.getByRole('button', { name: 'Сохранить шаблон' }).click();
    await page.reload();
    await create('Запись Б');
    await open(page, 'Запись А').click();
    await expect(body('Запись А')).toContainText('Старая история из шаблона');
    await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
    await open(page, 'Запись Б').click();
    await expect(body('Запись Б')).toContainText('Новая история из шаблона');
    await body('Запись Б').fill('Правка записи Б');
    await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();
    await page.reload();
    await open(page, 'Запись А').click();
    await expect(body('Запись А')).toContainText('Старая история из шаблона');
    await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
    await open(page, 'Запись Б').click();
    await expect(body('Запись Б')).toContainText('Правка записи Б');
  },
);

test(
  'S04-B5 B-48-01 @firefox weights 3, 2 and 1 draw the first, second and third card at 0.1, 0.6 and 0.95',
  caseMeta('US-48', 'B-48-01'),
  async ({ page }) => {
    await page.goto('/w/campaign/page/encounters?scenario=reader');
    const draw = page.getByRole('button', { name: 'Бросить', exact: true });
    await expect(region(page, 'Случайные встречи').getByText('Зов архива')).toHaveCount(0);
    for (const [random, result, card] of [
      [0.1, 'Письмо у моста', ilmar],
      [0.6, 'Торговцы на рассвете', 'Северная переправа'],
      [0.95, 'Гильдейский обход', 'Гильдия паромщиков'],
    ] as const) {
      // Fix Math.random for the whole draw: a background request may also take a number.
      await page.evaluate((value) => {
        const target = window as unknown as { originalRandom?: () => number };
        target.originalRandom ??= Math.random;
        Math.random = () => value;
      }, random);
      await draw.click();
      await expect(page.getByText('Выпало: ' + result)).toBeVisible();
      await expect(peek(page, card)).toBeVisible();
      await page.evaluate(() => {
        Math.random = (window as unknown as { originalRandom: () => number }).originalRandom;
      });
      await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
    }
  },
);
