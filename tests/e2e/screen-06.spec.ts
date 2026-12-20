import { capture, caseMeta, test, expect } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const reader = '/w/campaign/pdf/rest?page=181&scenario=owner';
const pageField = 'Страница';

test('S06-B1 @firefox follows the search hit, focuses the passage, and returns to the search', async ({
  page,
}, info) => {
  await page.goto('/w/campaign/search?ws=campaign&q=short+rest&type=pdf&scenario=owner');
  const source = page.getByRole('link', { name: /Открыть в источнике/ });
  await source.click();
  await expect(page.locator('mark').getByText('Short Rest', { exact: true })).toBeFocused();
  await expect(page.locator('canvas')).toBeVisible();
  await capture(page, info, 's06-passage.png');
  await page.getByRole('link', { name: /К результатам/ }).click();
  await expect(source).toBeFocused();
  await page.goto(reader);
  await expect(page.getByRole('link', { name: 'К файлам' })).toBeVisible();
});

test('S06-B2 S06-B11 @firefox rejects invalid page numbers and opens contents destinations', async ({
  page,
}) => {
  await page.goto(reader);
  const field = page.getByRole('spinbutton', { name: pageField });
  await field.fill('999');
  await field.press('Enter');
  await expect(field).toHaveValue('181');
  await field.fill('1');
  await field.press('Enter');
  await expect(page).toHaveURL(/page=1/);
  await page.getByRole('button', { name: 'Оглавление', exact: true }).press('Enter');
  await page.getByRole('treeitem', { name: /Правила отдыха/ }).click();
  await expect(field).toHaveValue('180');
});

test('S06-B3 @firefox selects a region with the keyboard and clears it with Escape', async ({ page }, info) => {
  await page.goto(reader);
  await page.getByRole('button', { name: 'Выделить область' }).click();
  const region = page.getByRole('button', {
    name: 'Выбор области на странице',
  });
  await expect(region).toBeFocused();
  await region.press('ArrowDown');
  await region.press('Enter');
  await region.press('ArrowRight');
  await region.press('Enter');
  await expect(page.getByRole('heading', { name: 'Выделенная область' })).toBeVisible();
  await capture(page, info, 's06-region.png');
  await region.press('Escape');
  await expect(page.getByRole('heading', { name: 'Выделенная область' })).toHaveCount(0);
});

test('S06-B4 S06-B7 @firefox retains selection and draft across retry, then cancels and restores focus', async ({
  page,
}) => {
  await page.goto(reader + ',comment-fail');
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await page.getByRole('button', { name: 'Комментировать' }).click();
  await page.getByRole('textbox', { name: 'Комментарий' }).fill('Уточнить у группы');
  await page.getByRole('button', { name: 'Отправить' }).click();
  await expect(page.getByText('Не удалось отправить комментарий')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Комментарий' })).toHaveValue('Уточнить у группы');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByText('Уточнить у группы')).toBeVisible();
  const comment = page.getByRole('button', { name: 'Комментировать' });
  await comment.click();
  await page.getByRole('textbox', { name: 'Комментарий' }).fill('Черновик');
  await page.getByRole('button', { name: 'Отменить', exact: true }).click();
  await expect(comment).toBeFocused();
  await comment.click();
  await expect(page.getByRole('textbox', { name: 'Комментарий' })).toHaveValue('');
});

test('S06-B4 @firefox shares group comments only with file readers and keeps private comments with their author', async ({
  page,
  context,
}) => {
  const file = '/w/campaign/pdf/chronicle?page=1&scenario=';
  await page.goto(file + 'owner');
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  for (const [audience, text] of [
    ['private', 'Личная заметка'],
    ['group', 'Общая заметка'],
  ]) {
    await page.getByRole('button', { name: 'Комментировать' }).click();
    await page.getByRole('textbox', { name: 'Комментарий' }).fill(text);
    await page.getByLabel('Кому видно').selectOption(audience);
    await page.getByRole('button', { name: 'Отправить' }).click();
    await expect(page.getByText(text, { exact: true })).toBeVisible();
  }
  const member = await context.newPage();
  await member.goto(file + 'member');
  await member.getByRole('button', { name: 'Выделить текст' }).click();
  await expect(member.getByText('Общая заметка', { exact: true })).toBeVisible();
  await expect(member.getByText('Личная заметка', { exact: true })).toHaveCount(0);
  await member.getByRole('button', { name: 'Комментировать' }).click();
  await member.getByRole('textbox', { name: 'Комментарий' }).fill('Личная заметка участника');
  await member.getByRole('button', { name: 'Отправить' }).click();
  await expect(member.getByText('Личная заметка участника', { exact: true })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await expect(page.getByText('Личная заметка участника', { exact: true })).toBeVisible();
  await member.goto(file + 'member,pdf-denied');
  await expect(member.getByText('Материал недоступен', { exact: true })).toBeVisible();
  await expect(member.getByText('Общая заметка', { exact: true })).toHaveCount(0);
});

test('S06-B6 @firefox clears selected content after document access is lost', async ({ page }) => {
  await page.goto(reader);
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await expect(page.getByRole('heading', { name: 'Выделенный текст' })).toBeVisible();
  await page.evaluate(() => {
    history.replaceState(
      history.state,
      '',
      location.href.replace('scenario=owner', 'scenario=owner,pdf-denied'),
    );
    window.dispatchEvent(new Event('focus'));
  });
  await expect(page.getByText('Материал недоступен', { exact: true })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Выделенный текст' })).toHaveCount(0);
});

test('S06-B8 S06-B9 S06-B10 @firefox opens the tree, moves focus, and keeps pinning after reload', async ({
  page,
}, info) => {
  await page.goto(reader);
  const toggle = page.getByRole('button', { name: 'Оглавление', exact: true });
  await toggle.hover();
  await expect(page.getByRole('tree')).toBeVisible();
  await toggle.press('Enter');
  const current = page.getByRole('treeitem', { name: /Короткий отдых/ });
  await expect(current).toBeFocused();
  await current.press('ArrowUp');
  await expect(page.getByRole('treeitem', { name: /Правила отдыха/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(page.getByRole('tree')).toHaveCount(0);
  await toggle.press('Enter');
  await page.getByRole('button', { name: 'Закрепить оглавление' }).click();
  await page.reload();
  await expect(page.locator('.kms-pdf__side').getByRole('tree')).toBeVisible();
  await expect(page.locator('canvas')).toBeVisible();
  await capture(page, info, 's06-pinned.png');
  await page.getByRole('button', { name: 'Выделить текст' }).click();
  await expect(page.locator('.kms-pdf__side').getByRole('tree')).toHaveCount(0);
  await expect(page.locator('.kms-pdf__contents--overlay').getByRole('tree')).toBeVisible();
  await page.getByRole('button', { name: 'Снять выделение' }).click();
  await expect(page.locator('.kms-pdf__side').getByRole('tree')).toBeVisible();
});

test(
  'S06-B2 B-08-01 @firefox the first and last pages open, one beyond the last is rejected and the error clears on correction',
  caseMeta('US-08', 'B-08-01'),
  async ({ page }) => {
    await page.goto(reader);
    const field = page.getByRole('spinbutton', { name: pageField });
    const total = Number((await page.locator('.reader-page').innerText()).match(/из (\d+)/)![1]);
    expect(total).toBeGreaterThan(181);
    const error = page.getByRole('status').filter({ hasText: 'Введите номер от 1 до ' + total });
    await field.fill('1');
    await field.press('Enter');
    await expect(page).toHaveURL(/[?&]page=1(&|$)/);
    await expect(page.getByRole('button', { name: 'Предыдущая страница' })).toBeDisabled();
    await field.fill(String(total));
    await field.press('Enter');
    await expect(page).toHaveURL(new RegExp('[?&]page=' + total + '(&|$)'));
    await expect(page.getByRole('button', { name: 'Следующая страница' })).toBeDisabled();
    await expect(page.locator('canvas')).toBeVisible();
    await field.fill(String(total + 1));
    await field.press('Enter');
    await expect(error).toBeVisible();
    await expect(field).toHaveValue(String(total));
    await expect(page).toHaveURL(new RegExp('[?&]page=' + total + '(&|$)'));
    await expect(page.locator('canvas')).toBeVisible();
    await field.fill(String(total - 1));
    await field.press('Enter');
    await expect(page).toHaveURL(new RegExp('[?&]page=' + (total - 1) + '(&|$)'));
    await expect(error).toHaveCount(0);
  },
);

test(
  'S06-B4 B-56-01 @firefox a private comment on page 181 shows in search only for its author, and the passage opens on page 181',
  caseMeta('US-56', 'B-56-01'),
  async ({ page, context }) => {
    const note = 'Личный комментарий Б56';
    await page.goto(reader);
    await page.getByRole('button', { name: 'Выделить текст' }).click();
    await page.getByRole('button', { name: 'Комментировать' }).click();
    await page.getByRole('textbox', { name: 'Комментарий' }).fill(note);
    await page.getByLabel('Кому видно').selectOption('private');
    await Promise.all([
      page.waitForResponse((response) => response.request().method() === 'POST' && response.url().includes('/comments') && response.ok()),
      page.getByRole('button', { name: 'Отправить' }).click(),
    ]);
    await expect(page.getByText(note, { exact: true })).toBeVisible();
    // The comment is stored before the search runs.
    await page.reload();
    await page.getByRole('button', { name: 'Выделить текст' }).click();
    await expect(page.getByText(note, { exact: true })).toBeVisible();

    const query = '/w/campaign/search?ws=campaign&q=short+rest&scenario=';
    await page.goto(query + 'owner');
    const rest = page.locator('li[data-hit^="pdf:rest"]');
    await expect(rest).toHaveCount(1);
    await expect(rest.getByText(note)).toBeVisible();
    const source = rest.getByRole('link', { name: /Открыть в источнике/ });
    await source.click();
    await expect(page).toHaveURL(/\/pdf\/rest\?/);
    expect(new URL(page.url()).searchParams.get('page')).toBe('181');
    await expect(page.getByRole('spinbutton').first()).toHaveValue('181');

    const member = await context.newPage();
    await member.goto(query + 'member');
    await expect(member.locator('li[data-hit]').first()).toContainText('Отдых в пути');
    await expect(member.getByText(note)).toHaveCount(0);
    await expect(member.locator('li[data-hit^="pdf:rest"]')).toHaveCount(0);
    await member.goto('/w/campaign/pdf/rest?page=181&scenario=member');
    await expect(member.getByText(note)).toHaveCount(0);
  },
);
