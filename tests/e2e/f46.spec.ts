import { capture, expect, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const world = '/w/campaign/page/world';
const npc = '/w/campaign/page/npc?scenario=';

test('F-46 @firefox a note page is renamed in its heading, and a reader sees plain text', async ({
  page,
  context,
}, info) => {
  await page.goto(world + '?scenario=owner');
  const title = page.getByRole('textbox', { name: 'Название страницы' });
  await expect(page.getByRole('heading', { level: 1 })).toContainText('');
  await expect(title).toHaveValue('Мир Вейрмута');
  await title.click();
  await title.fill('Мир Вейрмута и окрестности');
  await title.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Название сохранено' })).toBeAttached();
  await capture(page, info, 'f46-page-title.png');
  await page.reload();
  await expect(title).toHaveValue('Мир Вейрмута и окрестности');
  await expect(page.getByRole('navigation').getByText('Мир Вейрмута и окрестности').first()).toBeVisible();
  // Escape restores the saved title, and an empty title is not saved.
  await title.fill('Черновик');
  await title.press('Escape');
  await expect(title).toHaveValue('Мир Вейрмута и окрестности');
  await title.fill('');
  await title.press('Tab');
  await expect(title).toHaveValue('Мир Вейрмута и окрестности');
  const reader = await context.newPage();
  await reader.goto(world + '?scenario=member');
  await expect(reader.getByRole('heading', { name: 'Мир Вейрмута и окрестности' })).toBeVisible();
  await expect(reader.getByRole('textbox', { name: 'Название страницы' })).toHaveCount(0);
});

test('F-46 @firefox a record is renamed in the peek heading and in the full record', async ({
  page,
}, info) => {
  await page.goto(npc + 'owner');
  await page.getByRole('link', { name: 'Открыть «Илмар Ворс»', exact: true }).click();
  const field = page.getByRole('textbox', { name: 'Название записи', exact: true });
  await expect(field).toHaveValue('Илмар Ворс');
  await expect(page.getByRole('textbox', { name: 'Название записи' })).toHaveCount(1);
  await field.fill('Илмар Ворс, информатор');
  await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();
  await capture(page, info, 'f46-peek-title.png');
  await page.getByRole('button', { name: 'Открыть как страницу' }).click();
  await expect(field).toHaveValue('Илмар Ворс, информатор');
  await field.fill('Илмар Ворс');
  await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Название записи', exact: true })).toHaveValue(
    'Илмар Ворс',
  );
});

test('F-46 @firefox the Session page is renamed in its heading with no second title field', async ({
  page,
}) => {
  await page.goto('/w/campaign/page/session-14?scenario=owner');
  const field = page.getByRole('textbox', { name: 'Название сессии' });
  await expect(field).toHaveCount(1);
  const before = await field.inputValue();
  await field.fill(before + ' (перенесена)');
  await field.press('Enter');
  await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Название сессии' })).toHaveValue(
    before + ' (перенесена)',
  );
  await page.goto('/w/campaign/page/session-14?scenario=member');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(before + ' (перенесена)');
  await expect(page.getByRole('textbox', { name: 'Название сессии' })).toHaveCount(0);
});
