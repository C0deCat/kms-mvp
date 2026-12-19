import { caseMeta, expect, insertMenu, slash, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const sessions = '/w/campaign/page/sessions';

test('S08-B1 session row opens a peek and template creates an outlined record @firefox', async ({
  page,
}, testInfo) => {
  await page.goto(sessions + '?scenario=owner');
  const row = page.getByRole('link', { name: /Открыть «Сессия 14/ });
  await row.press('Enter');
  await expect(page.getByRole('complementary', { name: /Сессия 14/ })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Дата' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Статус' })).toBeVisible();
  const table = await page.getByRole('region', { name: 'Сессии', exact: true }).boundingBox();
  const preview = await page.getByRole('complementary', { name: /Сессия 14/ }).boundingBox();
  expect(preview!.x).toBeGreaterThanOrEqual(table!.x + table!.width - 1);
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  await expect(row).toBeFocused();
  await row.press('Enter');
  const previewPane = page.getByRole('complementary', { name: /Сессия 14/ });
  await expect(previewPane.getByRole('heading', { name: /Сессия 14/ })).toBeFocused();
  await expect(previewPane.getByText('Участники', { exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('session-editable-peek.png') });
  const resize = previewPane.getByRole('separator', { name: 'Ширина бокового просмотра' });
  await resize.press('End');
  await expect(resize).toHaveAttribute('aria-valuenow', '70');
  await previewPane.getByRole('button', { name: 'Изменить «Место»', exact: true }).click();
  await previewPane.getByRole('textbox', { name: 'Место', exact: true }).fill('Нижний город');
  await expect(previewPane.getByRole('status').filter({ hasText: 'Сохранено' })).toBeVisible();
  const draft = previewPane.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  await draft.fill('Сцена изменена в боковом просмотре.');
  await page.getByRole('link', { name: 'Открыть как страницу' }).click();
  await expect(page).toHaveURL(/session-14/);
  await expect(page.getByRole('link', { name: 'К списку сессий' })).toBeVisible();
  await expect(page.getByRole('definition').filter({ hasText: 'Нижний город' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1)).toHaveText(
    'Сцена изменена в боковом просмотре.',
  );
  await page.getByRole('link', { name: 'К списку сессий' }).click();
  await expect(row).toBeFocused();
  await page.getByRole('button', { name: 'Создать из шаблона' }).click();
  await page.getByRole('button', { name: 'План сессии', exact: true }).click();
  await expect(page).toHaveURL(/session-[a-f0-9]{8}-/);
  for (const title of ['Сцены', 'НПС', 'События', 'Сюжетные зацепки'])
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Сессия 15 · аудиозапись' })).toBeVisible();
});

const session = '/w/campaign/page/session-14';

test('S08-B2 focused slash picker inserts a record by ID and restores focus one level at a time @firefox', async ({
  page,
}) => {
  await page.goto(session + '?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  await body.press('Home');
  await slash(page, 'карточка');
  await page.keyboard.press('Enter');
  const picker = page.getByRole('combobox', { name: 'Найти запись' });
  await expect(picker).toBeFocused();
  await picker.press('Escape');
  // One level back: the insert menu again, with focus in the block after the slash (ADR 0071).
  await expect(insertMenu(page)).toBeVisible();
  const typing = page.locator('[data-note-text]').nth(1);
  await expect(typing).toBeFocused();
  await expect(typing).toHaveText('/Спуск в затопленный архив.');
  await page.keyboard.type('карточка');
  await page.keyboard.press('Enter');
  await picker.fill('Мара');
  await expect(page.getByRole('option').filter({ hasText: 'Мара Вест' })).toHaveCount(2);
  await expect(page.getByRole('option').filter({ hasText: 'НПС-05' })).toContainText(
    'Нижний город',
  );
  await picker.press('ArrowDown');
  await expect(page.getByRole('option', { selected: true })).toContainText('Мара Веста');
  await picker.press('ArrowUp');
  await picker.press('Enter');
  await expect(body).toBeFocused();
  const card = page.locator('.kms-record').getByRole('link', { name: 'Мара Вест' });
  await expect(card).toHaveAttribute('href', /#record-npc-mara$/);
  await expect(page.locator('.kms-record')).toContainText('НПС-05');
  await expect(page.locator('.kms-record')).toContainText('Нижний город');
  await page.getByRole('button', { name: 'Изменить «Мара Вест»' }).click();
  await page.getByLabel('Название записи').fill('Мара Вест, проводник');
  await page.getByRole('button', { name: 'Сохранить запись' }).click();
  await expect(
    page.locator('.kms-record').getByRole('link', { name: 'Мара Вест, проводник' }),
  ).toBeVisible();
});

test('S08-B3 linked view retains the plan, filters to the session and projects authorized records @firefox', async ({
  page,
}) => {
  await page.goto(session + '?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  async function setupView() {
    await body.press('Home');
    await slash(page, 'связанное');
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('dialog', { name: 'Настройка связанного представления' }),
    ).toBeVisible();
  }
  await setupView();
  await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  await expect(body).toHaveText('Спуск в затопленный архив.');
  await expect(body).toBeFocused();
  await expect(page.getByRole('region', { name: 'НПС', exact: true })).toHaveCount(1);
  await setupView();
  await page.getByRole('button', { name: 'Применить', exact: true }).click();
  await expect(page.getByRole('region', { name: 'НПС', exact: true })).toHaveCount(2);
  await expect(page.getByText('Хранитель архива', { exact: true })).toHaveCount(2);
  await expect(page.getByText('Иона', { exact: true })).toHaveCount(0);
  await expect(body).toHaveText('Спуск в затопленный архив.');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await setupView();
  await page.getByLabel('Источник').selectOption('gm-npc');
  await page.getByRole('button', { name: 'Применить', exact: true }).click();
  await expect(page.getByRole('region', { name: 'НПС мастера', exact: true })).toContainText(
    'Астрид',
  );
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const publicView = page
    .locator('.note-block')
    .filter({
      has: page.getByRole('region', { name: 'НПС', exact: true }),
    })
    .first();
  await publicView.getByRole('button', { name: 'Новая запись', exact: true }).click();
  await page.getByLabel('Название записи').fill('Проводник у ворот');
  await page.getByRole('button', { name: 'Сохранить запись' }).click();
  await expect(page.getByRole('region', { name: 'НПС', exact: true }).first()).toContainText(
    'Проводник у ворот',
  );
  const linkedBlock = page.locator('#block-session-npcs');
  const firstView = linkedBlock.getByRole('region', { name: 'НПС', exact: true });
  await linkedBlock.getByRole('button', { name: 'Изменить фильтр', exact: true }).click();
  let filters = page.getByRole('region', { name: 'Расширенный фильтр', exact: true });
  await filters.getByRole('button', { name: 'Добавить условие', exact: true }).click();
  await filters.getByLabel('Значение', { exact: true }).last().fill('Гарен');
  await filters.getByRole('button', { name: 'Отмена', exact: true }).click();
  await expect(firstView).toContainText('Проводник у ворот');
  await linkedBlock.getByRole('button', { name: 'Изменить фильтр', exact: true }).click();
  filters = page.getByRole('region', { name: 'Расширенный фильтр', exact: true });
  await filters.getByRole('button', { name: 'Добавить группу', exact: true }).click();
  const nested = filters.getByRole('group', { name: 'Вложенная группа' });
  await nested.getByLabel('Значение', { exact: true }).fill('Гарен');
  await nested.getByRole('button', { name: 'Добавить условие', exact: true }).click();
  await nested.getByLabel('Значение', { exact: true }).last().fill('Мара');
  await filters.getByRole('button', { name: 'Применить', exact: true }).click();
  await expect(firstView.locator('tbody tr')).toHaveCount(2);
  await expect(firstView).not.toContainText('Проводник у ворот');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const member = await page.context().newPage();
  await member.goto(session + '?scenario=member');
  const view = member
    .locator('#block-session-npcs')
    .getByRole('region', { name: 'НПС', exact: true });
  await expect(view).toContainText('Мара Вест');
  await expect(view).toContainText('Гарен');
  await expect(view.locator('tbody tr')).toHaveCount(2);
  await expect(view).not.toContainText('Проводник у ворот');
  await expect(member.getByText('Хранитель архива', { exact: true })).toHaveCount(0);
  await expect(member.getByRole('region', { name: 'НПС мастера', exact: true })).toHaveCount(0);
  await expect(member.getByText('Астрид', { exact: true })).toHaveCount(0);
  await expect(member.getByRole('button', { name: /Изменить|Новая запись/ })).toHaveCount(0);
  await expect(member.getByText('Новая запись', { exact: true })).toHaveCount(0);
});

test(
  'S08-B3 B-06-02 @firefox a row edited out of the linked view filter leaves the plan and stays in the source table',
  caseMeta('US-06', 'B-06-02'),
  async ({ page }) => {
    await page.goto(session + '?scenario=owner');
    const linkedBlock = page.locator('#block-session-npcs');
    const view = linkedBlock.getByRole('region', { name: 'НПС', exact: true });
    await expect(view).toContainText('Мара Вест');
    await linkedBlock.getByRole('button', { name: 'Изменить фильтр', exact: true }).click();
    const filters = page.getByRole('region', { name: 'Расширенный фильтр', exact: true });
    await filters.getByRole('button', { name: 'Добавить условие', exact: true }).click();
    await filters.getByLabel('Значение', { exact: true }).last().fill('Мара');
    await filters.getByRole('button', { name: 'Применить', exact: true }).click();
    await expect(view.locator('tbody tr')).toHaveCount(1);
    await expect(view.getByRole('link', { name: 'Мара Вест', exact: true })).toBeVisible();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();

    // Edit the row in the source table so that it no longer matches.
    await page.goto('/w/campaign/page/npc?scenario=owner');
    await page.getByRole('link', { name: 'Открыть «Мара Вест»', exact: true }).click();
    const title = page.getByRole('textbox', { name: 'Название записи', exact: true });
    await title.fill('Вест, проводница');
    await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();

    await page.goto(session + '?scenario=owner');
    await page.reload();
    await expect(view.locator('tbody tr')).toHaveCount(0);
    await expect(view).not.toContainText('Вест, проводница');
    await page.goto('/w/campaign/page/npc?scenario=owner');
    await expect(
      page.getByRole('region', { name: 'НПС', exact: true }).getByRole('link', { name: 'Открыть «Вест, проводница»' }),
    ).toBeVisible();
  },
);

test(
  'S08-B2 B-16-01 @firefox scenes, events, hooks and two NPC cards keep their order and links after reload, apart from another session',
  caseMeta('US-16', 'B-16-01'),
  async ({ page }) => {
    await page.goto(sessions + '?scenario=owner');
    await page.getByRole('button', { name: 'Создать из шаблона' }).click();
    await page.getByRole('button', { name: 'План сессии', exact: true }).click();
    await expect(page).toHaveURL(/session-[a-f0-9]{8}-/);
    const plan = page.url();
    const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
    const after = async (heading: string) => {
      const field = blocks.filter({ hasText: new RegExp('^' + heading + '$') });
      await field.click();
      await field.press('End');
      await field.press('Enter');
      await expect(page.locator(':focus')).toHaveText('');
    };
    await after('Сцены');
    await page.keyboard.type('Сцена Б16: засада у моста');
    await after('События');
    await page.keyboard.type('Событие Б16: прилив затопил нижний ярус');
    await after('Сюжетные зацепки');
    await page.keyboard.type('Зацепка Б16: письмо без подписи');
    for (const [query, name] of [
      ['Илмар', 'Илмар Ворс'],
      ['Мара', 'Мара Вест'],
    ]) {
      await after('НПС');
      await slash(page, 'карточка');
      await page.keyboard.press('Enter');
      const picker = page.getByRole('combobox', { name: 'Найти запись' });
      await picker.fill(query);
      await page.getByRole('option').filter({ hasText: name }).first().click();
      await expect(page.locator('.kms-record').getByRole('link', { name, exact: true })).toBeVisible();
    }
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.reload();

    const order = [
      'Сцены',
      'Сцена Б16: засада у моста',
      'НПС',
      'Мара Вест',
      'Илмар Ворс',
      'События',
      'Событие Б16: прилив затопил нижний ярус',
      'Сюжетные зацепки',
      'Зацепка Б16: письмо без подписи',
    ];
    await expect(page.locator('.kms-record')).toHaveCount(2);
    await expect(page.getByText('Зацепка Б16: письмо без подписи')).toBeVisible();
    const texts = await page.locator('.note-block').allInnerTexts();
    const positions = order.map((text) => texts.findIndex((block) => block.includes(text)));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);

    const cards = page.locator('.kms-record');
    await expect(cards.getByRole('link', { name: 'Илмар Ворс', exact: true })).toHaveAttribute('href', /#record-npc-ilmar$/);
    await expect(cards.getByRole('link', { name: 'Мара Вест', exact: true })).toHaveAttribute('href', /#record-npc-mara$/);
    await cards.getByRole('link', { name: 'Мара Вест', exact: true }).click();
    await expect(page).toHaveURL(/#record-npc-mara$/);
    await expect(page.getByRole('heading', { name: 'Мара Вест' }).first()).toBeVisible();

    await page.goto(session + '?scenario=owner');
    await expect(page.getByRole('main')).not.toContainText('Б16');
    await page.goto(plan);
    await expect(page.getByRole('main')).toContainText('Зацепка Б16: письмо без подписи');
  },
);
