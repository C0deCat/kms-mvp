import { expect, test } from './fixtures';

const world = '/w/campaign/page/world';
const lower = '/w/campaign/page/lower-city';
const personal = '/w/campaign/page/personal-note';

test('S03-S6 S03-S8 semantic search, child dates, deleted markers and private backlinks respect visibility', async ({
  page,
  context,
}) => {
  const boris = await context.newPage();
  const anya = await context.newPage();
  await boris.goto(personal + '?scenario=member');
  await expect(boris.getByText(/Страница удалена/)).toBeVisible();
  await anya.goto(personal + '?scenario=reader');
  await expect(anya.getByText('Материал недоступен')).toBeVisible();

  await page.goto(world + '?scenario=owner');
  const body = page.locator('#block-body').getByRole('textbox');
  await body.press('Home');
  await body.press('@');
  const picker = page.getByRole('combobox', { name: 'Найти страницу' });
  await picker.fill('Личные заметки Бориса');
  await picker.press('Enter');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await boris.reload();
  await expect(boris.getByRole('region', { name: /Ссылаются/ })).toContainText('Мир Вейрмута');
  await anya.reload();
  await expect(anya.getByRole('region', { name: /Ссылаются/ })).toHaveCount(0);
  await boris.getByRole('button', { name: 'Доступ', exact: true }).click();
  await expect(boris.getByText('Владелец пространства', { exact: true })).toBeVisible();
  await boris.getByLabel('Добавить участника').selectOption('anya');
  await boris.getByRole('button', { name: 'Добавить', exact: true }).click();
  await expect(boris.getByLabel('Доступ для Аня')).toHaveValue('read');
  await anya.reload();
  await expect(anya.getByRole('region', { name: /Ссылаются/ })).toContainText('Мир Вейрмута');
  await expect(anya.getByText(/Страница удалена/)).toHaveCount(0);

  await page.goto(lower + '?scenario=owner');
  const childBody = page.locator('#block-body').getByRole('textbox');
  await childBody.press('Control+/');
  await page.getByRole('menuitem', { name: 'Кто видит блок' }).click();
  await page.getByRole('radio', { name: 'Только выбранные участники' }).check();
  await page.keyboard.press('Escape');
  await childBody.focus();
  await page.keyboard.insertText('Короткий отдых в тайном доке');
  await expect(childBody).toHaveText('Короткий отдых в тайном доке');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.goto(world + '?scenario=owner');
  await expect(
    page
      .getByRole('listitem')
      .filter({ has: page.getByRole('link', { name: 'Нижний город' }) })
      .filter({ hasText: /Изменено/ }),
  ).toBeVisible();
  await anya.goto(world + '?scenario=reader');
  await expect(
    anya
      .getByRole('listitem')
      .filter({ has: anya.getByRole('link', { name: 'Нижний город' }) })
      .filter({ hasText: /Изменено/ }),
  ).toHaveCount(0);
  const semantic = '/w/campaign/search?ws=campaign&type=pages&q=' + encodeURIComponent('передышка');
  await page.goto(semantic + '&scenario=owner');
  await expect(page.getByRole('article', { name: 'Нижний город' })).toContainText(
    'Короткий отдых в тайном доке',
  );
  await expect(page.getByRole('article', { name: 'Нижний город' })).toContainText(
    'Совпадение по смыслу',
  );
  await anya.goto(semantic + '&scenario=reader');
  await expect(anya.getByRole('article', { name: 'Отдых в пути' })).toContainText(
    'Совпадение по смыслу',
  );
  await expect(anya.getByRole('article', { name: 'Нижний город' })).toHaveCount(0);
  await expect(anya.getByText(/в тайном доке/)).toHaveCount(0);
});

test('S03-S11 a 50 MiB file survives reload and downloads intact', async ({ page }) => {
  await page.goto(lower + '?scenario=owner');
  const file = page.getByLabel('Выбрать файл');
  await file.evaluate((element) => {
    const input = element as HTMLInputElement;
    const transfer = new DataTransfer();
    const bytes = new Uint8Array(50 * 1024 * 1024);
    bytes[0] = 47;
    bytes[bytes.length - 1] = 93;
    transfer.items.add(new File([bytes], 'limit.bin'));
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await expect(page.getByRole('button', { name: 'limit.bin' })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  const saved = page.waitForEvent('download');
  await page.getByRole('button', { name: 'limit.bin' }).click();
  const stream = await (await saved).createReadStream();
  let size = 0;
  let first: number | undefined;
  let last: number | undefined;
  for await (const chunk of stream) {
    first ??= chunk[0];
    size += chunk.length;
    last = chunk.at(-1);
  }
  expect({ size, first, last }).toEqual({ size: 50 * 1024 * 1024, first: 47, last: 93 });
});
