import { expect, test } from './fixtures';

const sessions = '/w/campaign/page/sessions';

test('S08-B1 session row opens a peek and template creates an outlined record', async ({
  page,
}) => {
  await page.goto(sessions + '?scenario=owner');
  const row = page.getByRole('button', { name: /Сессия 14/ });
  await row.press('Enter');
  await expect(page.getByRole('complementary', { name: /Сессия 14/ })).toBeVisible();
  const table = await page.getByRole('table', { name: 'Сессии' }).boundingBox();
  const preview = await page.getByRole('complementary', { name: /Сессия 14/ }).boundingBox();
  expect(preview!.x).toBeGreaterThan(table!.x + table!.width);
  await page.getByRole('button', { name: 'Закрыть боковой просмотр' }).click();
  await expect(row).toBeFocused();
  await row.press('Enter');
  await page.getByRole('link', { name: 'Открыть как страницу' }).click();
  await expect(page).toHaveURL(/session-14/);
  await page.getByRole('link', { name: 'К списку сессий' }).click();
  await expect(row).toBeFocused();
  await page.getByRole('button', { name: 'Создать из шаблона' }).click();
  await expect(page).toHaveURL(/session-[a-f0-9]{8}-/);
  for (const title of ['Сцены', 'НПС', 'События', 'Сюжетные зацепки'])
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Сессия 15 · аудиозапись' })).toBeVisible();
});

const session = '/w/campaign/page/session-14';

test('S08-B2 focused slash picker inserts a record by ID and restores focus one level at a time', async ({
  page,
}) => {
  await page.goto(session + '?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  await body.press('Home');
  await body.press('/');
  const types = page.getByRole('combobox', { name: 'Тип блока' });
  await types.fill('карточка');
  await types.press('Enter');
  const picker = page.getByRole('combobox', { name: 'Найти запись' });
  await expect(picker).toBeFocused();
  await picker.press('Escape');
  await expect(types).toBeFocused();
  await types.fill('карточка');
  await types.press('Enter');
  await picker.fill('Мара');
  await picker.press('ArrowDown');
  await picker.press('Enter');
  await expect(body).toBeFocused();
  const card = page.locator('.kms-record').getByRole('link', { name: 'Мара Вест' });
  await expect(card).toHaveAttribute('href', /#record-npc-mara/);
  await page.getByRole('button', { name: 'Изменить «Мара Вест»' }).click();
  await page.getByLabel('Название записи').fill('Мара Вест, проводник');
  await page.getByRole('button', { name: 'Сохранить запись' }).click();
  await expect(
    page.locator('.kms-record').getByRole('link', { name: 'Мара Вест, проводник' }),
  ).toBeVisible();
});

test('S08-B3 linked view retains the plan, filters to the session and projects authorized records', async ({
  page,
  context,
}) => {
  await page.goto(session + '?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).nth(1);
  async function setupView() {
    await body.press('Home');
    await body.press('/');
    const types = page.getByRole('combobox', { name: 'Тип блока' });
    await types.fill('связанное');
    await types.press('Enter');
    await expect(
      page.getByRole('dialog', { name: 'Настройка связанного представления' }),
    ).toBeVisible();
  }
  await setupView();
  await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  await expect(body).toHaveText('Спуск в затопленный архив.');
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
  const member = await context.newPage();
  await member.goto(session + '?scenario=member');
  const view = member.getByRole('region', { name: 'НПС', exact: true }).first();
  await expect(view).toContainText('Мара Вест');
  await expect(view).toContainText('Гарен');
  await expect(view.locator('tbody tr')).toHaveCount(3);
  await expect(view).toContainText('Проводник у ворот');
  await expect(member.getByText('Хранитель архива', { exact: true })).toHaveCount(0);
  await expect(member.getByRole('region', { name: 'НПС мастера', exact: true })).toHaveCount(0);
  await expect(member.getByText('Астрид', { exact: true })).toHaveCount(0);
  await expect(member.getByRole('button', { name: /Изменить|Новая запись/ })).toHaveCount(0);
  await expect(member.getByText('Новая запись', { exact: true })).toHaveCount(0);
});
