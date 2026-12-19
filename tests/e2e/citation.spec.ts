import { test, expect, type Page } from '@playwright/test';
const page = (id: string) => '/w/campaign/page/' + id + '?scenario=owner';
const search =
  '/w/campaign/search?ws=campaign&q=' + encodeURIComponent('Хроники') + '&type=pdf&scenario=';
// Inside the indexed passage «Хроники Вейрмута, главы и заметки мастера.» without the query term.
const inside = 'заметки мастера';
// A separate passage on the same PDF page that the demo corpus does not list.
const separate = 'Хроники северных гаваней';
// A Replaces quote of the same passage, as the control.
const control = 'главы';
const hit = (p: Page, text: string) =>
  p.locator('[data-hit^="pdf:chronicle"]').filter({ hasText: text });
const links = (p: Page, text: string) => hit(p, text).locator('.kms-result__refs a');

async function quote(p: Page, mark: string) {
  const line = p.locator('[data-note-text]').first();
  await line.focus();
  await line.press('Control+Home');
  await p.keyboard.type('/цитата');
  await p.getByRole('option', { name: /Цитата/ }).click();
  await p
    .getByLabel('Ссылка на фрагмент PDF или статью справочника')
    .fill(
      new URL(p.url()).origin + '/w/campaign/pdf/chronicle?page=1&mark=' + encodeURIComponent(mark),
    );
  await p.getByRole('button', { name: 'Вставить цитату' }).click();
  await expect(p.locator('blockquote').filter({ hasText: mark })).toBeVisible();
  await expect(p.getByText('Сохранено', { exact: true })).toBeVisible();
}

test(
  'S07-B1 C-56-01 @firefox an ordinary citation returns to the matching block only',
  {
    annotation: [
      { type: 'case', description: 'C-56-01' },
      { type: 'story', description: 'US-56' },
    ],
  },
  async ({ page: owner, context }) => {
    await owner.goto(page('world'));
    await quote(owner, control);
    await owner.getByRole('button', { name: /Роль цитаты.*нет/ }).click();
    await owner.getByRole('menuitem', { name: 'Заменяет', exact: true }).click();
    await expect(owner.getByText('Сохранено', { exact: true })).toBeVisible();
    await owner.goto(page('lower-city'));
    for (const mark of [inside, separate]) await quote(owner, mark);
    await owner.reload();
    await expect(owner.getByRole('button', { name: /Роль цитаты.*нет/ })).toHaveCount(2);

    const reader = await context.newPage();
    await reader.goto(search + 'member');
    await expect(reader.locator('[data-hit^="pdf:chronicle"]')).toHaveCount(2);
    // Each passage lists only its own citing page; the Replaces control is not an ordinary citation.
    await expect(links(reader, 'главы и заметки')).toHaveText(['Нижний город']);
    await expect(links(reader, separate)).toHaveText(['Нижний город']);
    await expect(
      reader.locator('[data-hit^="pdf:chronicle"]').getByText(/Заменяет|Домашнее правило/),
    ).toHaveCount(0);
    await expect(reader.locator('.kms-result__refs').getByText('Мир Вейрмута')).toHaveCount(0);
    await reader.screenshot({ path: test.info().outputPath('citation.png') });

    for (const [text, mark] of [
      ['главы и заметки', inside],
      [separate, separate],
    ]) {
      const link = links(reader, text);
      const href = await link.getAttribute('href');
      const block = '#' + href!.split('#')[1];
      await link.click();
      await expect(reader.locator(block + ' blockquote')).toHaveText(mark);
      await reader.goBack();
      await expect(link).toBeFocused();
      await link.click();
      await reader.locator(block + ' a.kms-quote__open').click();
      await expect(reader).toHaveURL(/pdf\/chronicle/);
      expect(new URL(reader.url()).searchParams.get('mark')).toBe(mark);
      await reader.goto(search + 'member');
    }

    await owner.getByRole('button', { name: 'Доступ', exact: true }).click();
    await owner.getByLabel('Родительская страница').selectOption('guilds');
    await expect(owner.getByText('Доступ изменён', { exact: true })).toBeVisible();
    await reader.goto(search + 'member');
    await expect(hit(reader, 'главы и заметки')).toBeVisible();
    await expect(reader.locator('.kms-result__refs')).toHaveCount(0);
    await expect(
      reader.locator('[data-hit^="pdf:chronicle"]').getByText('Нижний город'),
    ).toHaveCount(0);
    await expect(reader.getByText('Ссылаются на фрагмент')).toHaveCount(0);
    await expect(hit(reader, separate)).toHaveCount(0);
    await owner.goto(search + 'owner');
    await expect(links(owner, 'главы и заметки')).toHaveCount(1);
    await expect(links(owner, separate)).toHaveCount(1);
  },
);
