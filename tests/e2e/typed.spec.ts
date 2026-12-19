import { test, expect, type Page } from '@playwright/test';
const npc = '/w/campaign/page/npc?scenario=';
const first = 'Илмар Ворс';
const second = 'Лена Край';
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });
const field = (page: Page, label: string, name = first) => button(page, label + ' · ' + name);
const dialog = (page: Page) => page.getByRole('dialog');
async function add(page: Page, label: string, type: string, configure?: () => Promise<void>) {
  await button(page, 'Добавить свойство').click();
  await page.getByLabel('Название свойства', { exact: true }).fill(label);
  await page.getByLabel('Тип свойства', { exact: true }).selectOption(type);
  await configure?.();
  await page
    .getByRole('region', { name: 'Свойство', exact: true })
    .getByText('Добавить свойство', { exact: true })
    .click();
  await expect(page.getByLabel('Название свойства', { exact: true })).toHaveCount(0);
}
async function save(page: Page) {
  await dialog(page).getByText('Сохранить', { exact: true }).click();
  await expect(dialog(page)).toHaveCount(0);
}
async function edit(page: Page, label: string, value: string, name = first) {
  await field(page, label, name).click();
  if (label === 'Test multi' || label === 'Test select') {
    for (const option of value.split(', ')) {
      const input = dialog(page).getByRole('textbox');
      await input.fill(option);
      await input.press('Enter');
      await expect(field(page, label, name)).toContainText(option);
    }
    if (label === 'Test multi') {
      await dialog(page).getByRole('textbox').press('Escape');
      await expect(dialog(page)).toHaveCount(0);
    }
    return;
  }
  await dialog(page).locator('input').fill(value);
  await save(page);
}
const row = (page: Page, name = first) => page.getByRole('row').filter({ hasText: name }).first();
const meta = (id: string) => ({
  annotation: [
    { type: 'case', description: id },
    { type: 'story', description: 'US-' + id.slice(2, 4) },
  ],
});
test(
  'S04-B9 C-04-03 @firefox typed fields survive reload and deny readers',
  meta('C-04-03'),
  async ({ page, context }) => {
    test.setTimeout(90000);
    await page.goto(npc + 'owner');
    await button(page, 'Добавить свойство').waitFor();
    await page.evaluate(async () => {
      const data = new FormData();
      data.set('page', 'npc');
      data.set('file', new File(['text'], 'Map.txt'));
      const res = await fetch('/api/workspaces/campaign/attachments', {
        method: 'POST',
        headers: { 'x-kms-demo-account': 'owner' },
        body: data,
      });
      if (!res.ok) throw Error('attachment ' + res.status);
    });
    await page.reload();
    for (const type of [
      'created',
      'edited',
      'text',
      'number',
      'url',
      'date',
      'multi',
      'select',
      'checkbox',
      'files',
      'person',
    ])
      await add(page, 'Test ' + type, type);
    for (const [type, value] of Object.entries({
      text: 'Тестовый текст',
      number: '123',
      url: 'https://example.org',
      date: '2026-12-19',
      multi: 'Ключ, Карта',
      select: 'Вестник',
    }))
      await edit(page, 'Test ' + type, value);
    for (const type of ['checkbox', 'files', 'person']) {
      await field(page, 'Test ' + type).click();
      if (type === 'person') await dialog(page).locator('select').selectOption('owner');
      else await dialog(page).getByRole('checkbox').first().check();
      await save(page);
    }
    const failures = await page.evaluate(async () => {
      const headers = {
        'x-kms-demo-account': 'owner',
        'Content-Type': 'application/json',
      };
      const base = '/api/workspaces/campaign/';
      const { note } = await (await fetch(base + 'pages/npc', { headers })).json();
      const bad = {
        number: 'NaN',
        date: '2025-02-30',
        files: 'foreign',
        person: 'missing',
        url: 'javascript:alert(1)',
        created: 'override',
        edited: 'override',
      };
      return Promise.all(
        Object.entries(bad).map(async ([type, value]) => {
          const key = note.resources.fields.find((f: { type: string }) => f.type === type).id;
          return (
            await fetch(base + 'records/npc-ilmar', {
              method: 'PUT',
              headers,
              body: JSON.stringify({ values: { [key]: value } }),
            })
          ).status;
        }),
      );
    });
    expect(failures).toEqual(Array(7).fill(400));
    await field(page, 'Test number').click();
    await dialog(page).locator('input').fill('bad');
    await dialog(page).getByText('Сохранить').click();
    await expect(dialog(page).getByRole('alert')).toContainText('Введите число');
    await dialog(page).getByText('Отмена').click();
    for (const [label, value, hint] of [['Test url', 'javascript:alert(1)', 'https://']]) {
      await field(page, label).click();
      await dialog(page).locator('input').fill(value);
      await dialog(page).getByText('Сохранить').click();
      await expect(dialog(page).getByRole('alert')).toContainText(hint);
      await dialog(page).getByText('Отмена').click();
    }
    await page.reload();
    for (const s of [
      'Тестовый текст',
      '123',
      'https://example.org',
      '2026-12-19',
      'Ключ, Карта',
      'Вестник',
      'Да',
      'Map.txt',
      'Вика',
    ])
      await expect(row(page)).toContainText(s);
    const stamps = row(page).locator('time[data-timestamp]');
    const times = () => stamps.evaluateAll((list) => list.map((t) => t.getAttribute('datetime')));
    await expect(stamps).toHaveCount(2);
    for (const text of await stamps.allInnerTexts())
      expect(text).toMatch(/^\d\d\.\d\d\.\d{4}, \d\d:\d\d:\d\d$/);
    for (const label of ['Test created', 'Test edited'])
      await expect(field(page, label)).toHaveCount(0);
    const before = await times();
    await edit(page, 'Test text', 'Новый текст');
    await expect.poll(times).not.toEqual(before);
    expect((await times())![0]).toBe(before![0]);
    await page.getByRole('link', { name: 'Открыть «Илмар Ворс»' }).click();
    await expect(page.getByRole('complementary', { name: first })).toContainText('Новый текст');
    const reader = await context.newPage();
    await reader.goto(npc + 'reader');
    await expect(row(reader)).toContainText('Новый текст');
    await expect(field(reader, 'Test text')).toHaveCount(0);
    await expect(button(reader, 'Добавить свойство')).toHaveCount(0);
    expect(
      await reader.evaluate(async () =>
        Promise.all(
          ['fields', 'records/npc-ilmar'].map(
            async (path) =>
              (
                await fetch('/api/workspaces/campaign/' + path, {
                  method: 'PUT',
                  headers: { 'x-kms-demo-account': 'anya' },
                  body: '{}',
                })
              ).status,
          ),
        ),
      ),
    ).toEqual([403, 403]);
  },
);
test(
  'S04-B10 C-05-01 @firefox link another database and remove mirrored links',
  meta('C-05-01'),
  async ({ page }) => {
    await page.goto(npc + 'owner');
    await add(page, 'Мост', 'relation', async () => {
      await page.getByLabel('База данных', { exact: true }).selectOption('locations');
    });
    const target = 'Северная переправа';
    await field(page, 'Мост').click();
    await dialog(page).getByLabel(target).check();
    await save(page);
    await page.reload();
    const chip = row(page).locator('.record-chip');
    await expect(chip).toHaveText(target);
    await chip.click();
    await expect(page.getByText('Мост · обратная')).toHaveCount(0);
    await page.goBack();
    await expect(row(page)).toBeVisible();
    await expect(chip).toHaveText(target);
    await page.getByText('Мост', { exact: true }).first().click();
    await page.getByLabel('Показывать обратную связь').check();
    const saved = page.waitForResponse(
      (r) => r.request().method() === 'PUT' && r.url().includes('/fields'),
    );
    await button(page, 'Сохранить').click();
    expect((await saved).ok()).toBe(true);
    await page.reload();
    await chip.click();
    await expect(page.locator('.record-chip').first()).toHaveText(first);
    await page.goBack();
    await field(page, 'Мост').click();
    await dialog(page).getByLabel(target).uncheck();
    await save(page);
    await expect(chip).toHaveCount(0);
    await page.goto('/w/campaign/page/locations?scenario=owner');
    await expect(page.getByText('Мост · обратная').first()).toBeVisible();
    await expect(page.locator('.record-chip')).toHaveCount(0);
  },
);
test(
  'S04-B11 C-05-02 @firefox aggregate only authorized links after edits',
  meta('C-05-02'),
  async ({ page, context }) => {
    test.setTimeout(90000);
    await page.goto(npc + 'owner');
    await add(page, 'Баллы', 'number');
    await edit(page, 'Баллы', '12', second);
    await edit(page, 'Баллы', '4', 'Хранитель архива');
    await add(page, 'Срок', 'date');
    await edit(page, 'Срок', '2026-02-03', second);
    await edit(page, 'Срок', '2025-01-01', 'Хранитель архива');
    await add(page, 'Группа', 'relation', async () => {
      await page.getByLabel('Показывать в ссылке').selectOption({ label: 'Баллы' });
    });
    await field(page, 'Группа').click();
    for (const name of [second, 'Хранитель архива']) await dialog(page).getByLabel(name).check();
    await save(page);
    await expect(row(page)).toContainText(second + ' · 12');
    for (const mode of [
      'earliest',
      'latest',
      'count',
      'sum',
      'mean',
      'min',
      'max',
      'range',
      'values',
      'unique',
    ]) {
      await add(page, mode, 'rollup', async () => {
        await page.getByLabel('Свойство записей').selectOption({
          label: ['earliest', 'latest'].includes(mode) ? 'Срок' : 'Баллы',
        });
        await page.getByLabel('Вычисление').selectOption(mode);
        if (mode === 'sum') await page.screenshot({ path: test.info().outputPath('rollup.png') });
      });
    }
    await page.reload();
    const results = (p: Page) =>
      row(p)
        .getByRole('cell')
        .evaluateAll((cells) =>
          cells.filter((x) => x.querySelector('[data-rollup]')).map((x) => x.textContent?.trim()),
        );
    await expect
      .poll(() => results(page))
      .toEqual(['2025-01-01', '2026-02-03', '2', '16', '8', '4', '12', '8', '12, 4', '12, 4']);
    await edit(page, 'Баллы', '14', second);
    await expect
      .poll(() => results(page))
      .toEqual(['2025-01-01', '2026-02-03', '2', '18', '9', '4', '14', '10', '14, 4', '14, 4']);
    const reader = await context.newPage();
    await reader.goto(npc + 'reader');
    await expect
      .poll(() => results(reader))
      .toEqual(['2026-02-03', '2026-02-03', '1', '14', '14', '14', '14', '0', '14', '14']);
    await expect(row(reader)).not.toContainText('Хранитель');
    const exposed = await reader.evaluate(
      async () =>
        await (
          await fetch('/api/workspaces/campaign/pages/npc', {
            headers: { 'x-kms-demo-account': 'anya' },
          })
        ).text(),
    );
    expect(exposed).not.toContain('npc-keeper');
    await field(page, 'Группа').click();
    for (const name of [second, 'Хранитель архива']) await dialog(page).getByLabel(name).uncheck();
    await save(page);
    await expect.poll(() => results(page)).toEqual(['', '', '0', '', '', '', '', '', '', '']);
  },
);
