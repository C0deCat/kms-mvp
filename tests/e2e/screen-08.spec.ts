import { expect, insertMenu, slash, test } from './fixtures';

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
