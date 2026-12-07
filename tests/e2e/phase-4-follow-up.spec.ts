import { expect, slash, test } from './fixtures';

const world = '/w/campaign/page/world';
const lower = '/w/campaign/page/lower-city';
const hint = 'Начните писать или нажмите «/», чтобы вставить блок';

test('S03-S1 desktop gutter and pointer reordering show a drop position and persist', async ({
  page,
}, info) => {
  const sidebar = page.locator('.kms-sidebar').first();
  await page.goto(world + '?scenario=owner');
  const first = page.locator('#block-body');
  const next = page.locator('#block-gates');
  const add = first.getByRole('button', { name: 'Добавить блок ниже' });
  const handle = first.getByRole('button', { name: 'Действия с блоком' });
  for (const width of [1440, 1280, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await first.hover();
    await expect(add).toBeVisible();
    const side = (await sidebar.boundingBox())!;
    for (const button of [add, handle]) {
      expect((await button.boundingBox())!.x).toBeGreaterThanOrEqual(side.x + side.width);
      await button.click({ trial: true });
    }
    await handle.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(handle).toBeFocused();
  }
  const start = (await handle.boundingBox())!;
  const target = (await next.boundingBox())!;
  const drag = async () => {
    await first.hover();
    await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
    await page.mouse.down();
    await page.mouse.move(target.x + 40, target.y + target.height - 2, { steps: 12 });
    await page.mouse.move(target.x + 50, target.y + target.height - 2);
    await expect(next).toHaveAttribute('data-drop', 'after');
  };
  await drag();
  await page.screenshot({ path: info.outputPath('s03-desktop-gutter-and-drop.png') });
  await page.keyboard.press('Escape');
  await page.mouse.up();
  await expect(next).not.toHaveAttribute('data-drop');
  await expect(page.locator('.note-block').first()).toHaveAttribute('id', 'block-body');
  await drag();
  await page.mouse.up();
  await expect(page.locator('.note-block').first()).toHaveAttribute('id', 'block-gates');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('.note-block').first()).toHaveAttribute('id', 'block-gates');
  await next.hover();
  await next.getByRole('button', { name: 'Действия с блоком' }).click();
  await page.getByRole('menuitem', { name: /Переместить ниже/ }).click();
  await expect(page.locator('.note-block').first()).toHaveAttribute('id', 'block-body');
});

test('S03-S2 empty block and grouped commands insert lists, a citation, pages and a saved file', async ({
  page,
}, info) => {
  await page.goto(lower + '?scenario=owner');
  // The block keeps its element while it is the insert menu's combobox (ADR 0071).
  const body = page.locator('#block-body [data-note-text]');
  const insert = async (label: string) => {
    await body.press('Control+Home');
    await slash(page, label);
    await page
      .getByRole('option')
      .filter({ has: page.getByText(label, { exact: true }) })
      .click();
  };
  await expect(body).toHaveAttribute('aria-placeholder', hint);
  await expect(body).toHaveCSS('min-height', /px/);
  await page.screenshot({ path: info.outputPath('s03-empty.png') });
  await body.focus();
  await slash(page);
  await expect(page.getByRole('group', { name: 'Страницы и данные' })).toBeVisible();
  await expect(page.getByText('Загрузить или выбрать из файлов пространства')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s03-insert.png') });
  await page.keyboard.type('Список');
  await page.keyboard.press('Enter');
  await expect(body.locator('ul > li')).toHaveCount(1);
  await expect(body).toBeFocused();
  await body.pressSequentially('First');
  await body.press('Enter');
  await body.pressSequentially('Second');
  await expect(body.locator('ul > li')).toHaveText(['First', 'Second']);
  await expect(body).not.toHaveAttribute('aria-placeholder');
  await insert('Нумерованный список');
  const ordered = page
    .locator('.note-text')
    .filter({ has: page.locator('ol') })
    .getByRole('textbox');
  await ordered.pressSequentially('One');
  await expect(page.locator('.note-text ol li').first()).toHaveText('One');
  await insert('Цитата');
  await page
    .getByLabel('Ссылка на фрагмент PDF или статью справочника')
    .fill(new URL('/w/campaign/pdf/rest?page=181&mark=Short+Rest', page.url()).href);
  await page.getByRole('button', { name: 'Вставить цитату' }).click();
  await expect(page.locator('blockquote')).toContainText('Short Rest');
  await insert('Вложенная страница');
  await page.getByLabel('Название вложенной страницы').fill('Документы порта');
  await page.getByRole('button', { name: 'Создать страницу' }).click();
  await expect(page.getByRole('link', { name: 'Документы порта' }).first()).toBeVisible();
  await insert('Ссылка на страницу');
  await page.getByRole('combobox', { name: 'Найти страницу' }).fill('Документы порта');
  await expect(page.getByRole('option', { name: 'Документы порта' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Найти страницу' }).press('Enter');
  // F-50: the child page block and the page link both lead to the new page.
  await expect(
    page.locator('.note-block').getByRole('link', { name: 'Документы порта' }),
  ).toHaveCount(2);
  await body.press('Control+Home');
  await body.press('@');
  await page.getByRole('combobox', { name: 'Найти страницу' }).fill('Мир Вейрмута');
  await page.getByRole('combobox', { name: 'Найти страницу' }).press('Enter');
  await expect(
    page.locator('.note-block').getByRole('link', { name: 'Мир Вейрмута' }),
  ).toBeVisible();
  await insert('Связанное представление');
  await page.getByRole('button', { name: 'Применить' }).click();
  await expect(page.locator('.note-block').getByText('НПС', { exact: true }).first()).toBeVisible();
  await insert('Ссылка на файл');
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Загрузить файл' }).click();
  await (
    await chooser
  ).setFiles({ name: 'port.txt', mimeType: 'text/plain', buffer: Buffer.from('порт') });
  await expect(page.getByRole('button', { name: 'port.txt' })).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await insert('Ссылка на файл');
  await page.getByRole('combobox', { name: 'Файлы пространства' }).fill('port.txt');
  await page.getByRole('combobox', { name: 'Файлы пространства' }).press('Enter');
  await expect(page.getByRole('button', { name: 'port.txt' })).toHaveCount(2);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(body.locator('ul > li')).toHaveText(['First', 'Second']);
  await expect(page.locator('.note-text ol li').first()).toHaveText('One');
});

test('S03-S4 S03-S6 grant, revoke, and block audience produce different projections for named readers', async ({
  page,
  context,
}, info) => {
  const boris = await context.newPage();
  const anya = await context.newPage();
  await boris.goto(lower + '?scenario=member');
  await expect(boris.getByRole('heading', { name: 'Нижний город' })).toBeVisible();
  await anya.goto(lower + '?scenario=reader');
  await expect(anya.getByRole('heading', { name: 'Нижний город' })).toBeVisible();
  await page.goto(lower + '?scenario=owner');
  const body = page.locator('#block-body').getByRole('textbox');
  await body.fill('Именной секрет порта');
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  const access = page.getByRole('button', { name: 'Доступ', exact: true });
  await access.click();
  await page.getByLabel('Доступ для Аня').selectOption('private');
  await expect(page.getByLabel('Доступ для Аня')).toHaveValue('private');
  await page.screenshot({ path: info.outputPath('s03-page-access.png') });
  await page.keyboard.press('Escape');
  await expect(access).toBeFocused();
  await body.press('Control+/');
  await page.getByRole('menuitem', { name: 'Кто видит блок' }).click();
  await page.getByRole('radio', { name: 'Только выбранные участники' }).check();
  await expect(page.getByRole('checkbox', { name: /Аня.*Нет доступа/ })).toBeDisabled();
  await page.getByRole('checkbox', { name: 'Борис Ким' }).check();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s03-block-access.png') });
  await page.keyboard.press('Escape');
  await boris.reload();
  await expect(boris.getByText('Именной секрет порта')).toBeVisible();
  await anya.reload();
  await expect(anya.getByText('Материал недоступен')).toBeVisible();
  await access.click();
  await page.getByLabel('Доступ для Аня').selectOption('read');
  await expect(page.getByLabel('Доступ для Аня')).toHaveValue('read');
  await anya.reload();
  await expect(anya.getByRole('heading', { name: 'Нижний город' })).toBeVisible();
  await expect(anya.getByText('Именной секрет порта')).toHaveCount(0);
  await page.getByLabel('Доступ для Борис Ким').selectOption('edit');
  await expect(page.getByRole('alert')).toContainText('Борис Ким');
  await page.getByRole('button', { name: 'Открыть доступ' }).click();
  await expect(page.getByLabel('Доступ для Борис Ким')).toHaveValue('edit');
  await boris.reload();
  const borisBody = boris.locator('#block-body').getByRole('textbox');
  await borisBody.press('Control+/');
  await expect(boris.getByRole('menuitem', { name: 'Кто видит блок' })).toHaveCount(0);
  await boris.getByRole('menuitem', { name: 'Дублировать' }).click();
  await expect(
    boris
      .getByRole('textbox', { name: 'Заметка', exact: true })
      .filter({ hasText: 'Именной секрет порта' }),
  ).toHaveCount(2);
  await expect(boris.getByText('Сохранено', { exact: true })).toBeVisible();
  await anya.reload();
  await expect(anya.getByText('Именной секрет порта')).toHaveCount(0);
  await page.getByLabel('Доступ для Борис Ким').selectOption('private');
  await expect(page.getByLabel('Доступ для Борис Ким')).toHaveValue('private');
  await boris.reload();
  await expect(boris.getByText('Материал недоступен')).toBeVisible();
});

test('S06-B5 copying a PDF region restores the same rectangle after paste and reopening', async ({
  page,
  context,
}, info) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/w/campaign/pdf/rest?page=181&scenario=owner');
  await page.getByRole('button', { name: 'Выделить область' }).click();
  const control = page.getByRole('button', { name: 'Выбор области на странице' });
  await expect(control).toBeFocused();
  await control.press('Enter');
  await control.press('ArrowRight');
  await control.press('ArrowDown');
  await control.press('Enter');
  const shape = page.locator('.pdf-region-box');
  const before = await shape.getAttribute('style');
  await page.getByRole('button', { name: 'Копировать ссылку на фрагмент' }).click();
  await expect(page.getByText('Ссылка на фрагмент скопирована')).toBeVisible();
  await expect(
    page.getByRole('img', { name: 'Положение выделенной области на странице' }),
  ).toBeVisible();
  await page.screenshot({ path: info.outputPath('s06-region-copied.png') });
  await page.goto(lower + '?scenario=owner');
  await page.locator('#block-body').getByRole('textbox').press('Control+v');
  await expect(
    page.getByRole('img', { name: 'Положение выделенной области на странице' }),
  ).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('link', { name: 'Открыть в источнике' }).click();
  await expect(page).toHaveURL(/region=/);
  await expect(shape).toHaveAttribute('style', before!);
  await expect(page.getByRole('heading', { name: 'Выделенная область' })).toBeVisible();
});
