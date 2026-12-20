import { capture, caseMeta, test, expect } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

const search = (query = 'короткий отдых', flags = 'owner', extra = '') =>
  '/w/campaign/search?ws=campaign&q=' + encodeURIComponent(query) + '&scenario=' + flags + extra;

test('S07-S1 @firefox switches workspace, preserves type, and clears workspace tags', async ({ page }) => {
  await page.goto(search('короткий отдых', 'owner', '&type=pdf&tag=rules'));
  await expect(page.getByRole('link', { name: 'Short Rest', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Пепел Вейрмута' }).click();
  await page.getByRole('menuitemradio', { name: /Заметки по ваншотам/ }).click();
  await expect(page).toHaveURL(/ws=one-shots.*type=pdf/);
  expect(new URL(page.url()).searchParams.has('tag')).toBe(false);
  await expect(page.getByRole('searchbox', { name: /Заметки по ваншотам/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Short Rest', exact: true })).toHaveCount(0);
});

test('S07-S2 @firefox shows the skeleton after 300 ms and announces the replaced list', async ({ page }) => {
  await page.goto(search('короткий отдх'));
  await expect(page.getByText('Ничего не найдено')).toBeVisible();
  await page.clock.install();
  await page.getByRole('searchbox').fill('короткий отдых');
  await page.getByRole('searchbox').press('Enter');
  await page.clock.runFor(250);
  await expect(page.locator('[data-search-loading]')).toHaveCount(0);
  await page.clock.runFor(100);
  await expect(page.locator('[data-search-loading]')).toBeVisible();
  await page.clock.runFor(500);
  await expect(
    page.getByRole('status').filter({ hasText: /результат.*короткий отдых/ }),
  ).toHaveCount(1);
});

test('S07-S3 @firefox cancels slow workspace search and appends late references', async ({ page }) => {
  await page.goto(search());
  const first = page.getByRole('link', { name: 'Отдых в пути', exact: true }).first();
  await first.focus();
  await expect(page.getByRole('link', { name: /Открыть в 5etools/ })).toBeVisible();
  await expect(first).toBeFocused();
  await page.clock.install();
  await page.getByRole('searchbox').fill('медленный ответ');
  await page.getByRole('searchbox').press('Enter');
  await page.clock.runFor(4900);
  await expect(page.getByText('Поиск занимает больше обычного')).toHaveCount(0);
  await page.clock.runFor(200);
  await expect(page.getByText('Поиск занимает больше обычного')).toBeVisible();
  await page.getByRole('button', { name: 'Отменить', exact: true }).click();
  await expect(first).toBeVisible();
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
});

test('S07-S4 @firefox returns to the opened result with filters and expanded text', async ({ page }) => {
  await page.goto(search('короткий отдых', 'owner', '&type=pdf'));
  await page.getByRole('button', { name: 'Показать полностью' }).click();
  const source = page.getByRole('link', { name: /Открыть в источнике/ });
  await source.click();
  await expect(page.getByRole('link', { name: /К результатам/ })).toBeVisible();
  await page.goBack();
  await expect(source).toBeFocused();
  await expect(page.getByRole('button', { name: 'Свернуть текст' })).toBeVisible();
  await expect(page).toHaveURL(/type=pdf/);
});

test('S07-S4 @firefox restores workspace results and resumes reference lookup after a quick source open', async ({
  page,
}) => {
  await page.goto(search());
  const row = page.getByRole('article', { name: 'Short Rest', exact: true });
  const source = row.getByRole('link', { name: 'Открыть в источнике' });
  await source.click();
  await expect(page.getByRole('link', { name: /К результатам/ })).toBeVisible();
  await page.goBack();
  await expect(source).toBeFocused();
  await expect(page.getByRole('link', { name: /Открыть в 5etools/ })).toBeVisible();
  await page.getByRole('link', { name: 'Стоянки на дороге', exact: true }).click();
  await expect(page.locator('#material-passage')).toBeFocused();
  await expect(page.locator('#material-passage')).toContainText(
    'Короткий отдых разрешён в укрытии.',
  );
});

test('S07-S5 @firefox retries the reference service while workspace results stay mounted', async ({
  page,
}) => {
  await page.goto(search('короткий отдых', 'owner,reference-down'));
  await expect(page.getByText('Справочник 5etools не отвечает')).toBeVisible({
    timeout: 9000,
  });
  const result = await page
    .getByRole('link', { name: 'Отдых в пути', exact: true })
    .first()
    .elementHandle();
  await page.getByRole('button', { name: 'Повторить', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Повторяем…' })).toBeDisabled();
  await expect(page.getByRole('link', { name: /Открыть в 5etools/ })).toBeVisible();
  expect(await result?.evaluate((item) => item.isConnected)).toBe(true);
});

test('S07-S6 @firefox corrects the query and clears the type without losing the query', async ({ page }) => {
  await page.goto(search('короткий отдх', 'owner', '&type=pdf'));
  await page.getByRole('button', { name: /Искать.*короткий отдых/ }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await expect(page).toHaveURL(/type=pdf/);
  await page.getByRole('button', { name: 'Сбросить фильтр' }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await expect(page).not.toHaveURL(/type=pdf/);
});

test('S07-S7 @firefox connects the mock AI key and limits settings actions to editors', async ({ page }, info) => {
  await page.goto(search('короткий отдых', 'owner,no-ai'));
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true }).first()).toBeVisible();
  await capture(page, info, 's07-no-ai.png', { fullPage: true });
  await page.getByRole('button', { name: 'Подключить ключ' }).click();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(page.getByText('ключ •••• 77AB')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await expect(page.getByRole('link', { name: 'Short Rest', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Подключить ключ' })).toHaveCount(0);
  await page.goto(search('короткий отдых', 'member,no-ai'));
  await expect(page.getByRole('button', { name: 'Подключить ключ' })).toHaveCount(0);
});

test('S07-S7 @firefox remembers notice dismissal per member and restores it from workspace settings', async ({
  page,
}) => {
  await page.goto(search('короткий отдых', 'owner,reference-unconfigured'));
  const notice = page.getByText('Справочники не подключены');
  await expect(notice).toBeVisible();
  await page.getByRole('button', { name: 'Не показывать' }).click();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true }).first()).toBeVisible();
  await expect(notice).toHaveCount(0);
  await page.getByRole('button', { name: 'Настройки пространства' }).click();
  await page.getByRole('navigation', { name: 'Разделы настроек' }).getByRole('link', { name: 'Модуль НРИ' }).click();
  await page.getByRole('button', { name: 'Показывать снова' }).click();
  await page.keyboard.press('Escape');
  await expect(notice).toBeVisible();
});

test('S07-S8 @firefox marks cross-language matches in both directions', async ({ page }, info) => {
  await page.goto(search('short rest'));
  await expect(page.getByRole('article', { name: 'Отдых в пути' }).locator('mark')).toBeVisible();
  await page.goto(search());
  await expect(
    page.getByRole('article', { name: 'Short Rest', exact: true }).locator('mark'),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: /Открыть в 5etools/ }).first()).toBeVisible();
  await capture(page, info, 's07-search.png', { fullPage: true });
});

test('S07-S9 @firefox gives a spelling tip for empty search without AI', async ({ page }) => {
  await page.goto(search('???', 'owner,no-ai'));
  await expect(page.getByText('Проверьте написание или поищите другое слово')).toBeVisible();
  await expect(page.getByText(/опишите ситуацию своими словами/)).toHaveCount(0);
});

test('S07-S10 @firefox skips the sidebar and selects the query with the keyboard', async ({ page, axe }) => {
  await page.goto(search());
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Перейти к результатам' })).toBeFocused();
  await page.keyboard.press('Control+k');
  const field = page.getByRole('searchbox');
  await expect(field).toBeFocused();
  expect(await field.evaluate((element: HTMLInputElement) => element.selectionEnd)).toBe(
    'короткий отдых'.length,
  );
  await field.fill('');
  await field.press('Enter');
  await expect(page).toHaveURL(/q=/);
  await expect(field).toBeFocused();
  await page.getByRole('button', { name: /^PDF/ }).click();
  const result = page.getByRole('article', { name: 'Short Rest', exact: true });
  const disclose = result.getByRole('button', { name: 'Показать полностью' });
  const source = result.getByRole('link', { name: 'Открыть в источнике' });
  await disclose.focus();
  await page.keyboard.press('Tab');
  await expect(source).toBeFocused();
  await axe();
});

test('S07-S11 @firefox omits restricted sources and ranks house rules first across sorts', async ({
  page,
}) => {
  await page.goto(search('короткий отдых', 'member'));
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Short Rest', exact: true })).toHaveCount(0);
  await expect(page.getByText(/Заменяет/)).toHaveCount(0);
  await page.goto(search('короткий отдых', 'owner'));
  await page.getByLabel('Сортировка').selectOption('title');
  await expect(page.locator('.kms-result').first()).toContainText('Отдых в пути');
  await page.goto(search('Хроники Вейрмута', 'owner,pdf-denied'));
  await expect(page.getByText('Ничего не найдено')).toBeVisible();
  await expect(page.getByRole('link', { name: /книга мастера/ })).toHaveCount(0);
});

test('S07-S11 @firefox revalidates an open search after access is revoked in another tab', async ({
  page,
  context,
}) => {
  await page.goto(search('короткий отдых', 'member'));
  await expect(page.getByRole('link', { name: 'Стоянки на дороге', exact: true })).toBeVisible();
  const owner = await context.newPage();
  await owner.goto('/w/campaign?scenario=owner');
  await owner.getByText('Сценарии прототипа', { exact: true }).click();
  await owner.getByRole('button', { name: 'Отозвать доступ Бориса' }).click();
  await expect(owner.getByText('Доступ Бориса отозван')).toBeVisible();
  await page.bringToFront();
  await expect(page.getByRole('link', { name: 'Стоянки на дороге', exact: true })).toHaveCount(0);
});

test('MVP-3 @firefox a note by name, a rule by a term, rules from a situation, and the passage in its source', async ({
  page,
}) => {
  await page.goto(search('Нижний город'));
  await expect(page.getByRole('link', { name: 'Нижний город', exact: true }).first()).toBeVisible();
  await page.goto(search('короткий отдых'));
  await expect(page.locator('.kms-result').first()).toContainText('Отдых в пути');
  await page.goto(search('где отряду передохнуть в дороге'));
  await expect(page.getByText('Совпадение по смыслу').first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true }).first()).toBeVisible();
  await page.goto(search('short rest', 'owner', '&type=pdf'));
  await page.getByRole('link', { name: /Открыть в источнике/ }).first().click();
  await expect(page.locator('mark').getByText('Short Rest', { exact: true })).toBeFocused();
  await expect(page.getByRole('spinbutton').first()).toHaveValue('181');
});

test('MVP-5 @firefox a 5etools entry by title shows its book, opens the source, and an outage has its own state', async ({
  page,
}) => {
  await page.goto(search('Short Rest'));
  const entry = page.getByRole('link', { name: /Открыть в 5etools/ });
  await expect(entry).toBeVisible({ timeout: 9000 });
  const result = page.getByRole('article', { name: 'Short Rest · Rules Glossary' });
  await expect(result).toContainText('Player’s Handbook 2024');
  await expect(entry).toHaveAttribute('href', 'https://5e.tools/variantrules.html#short%20rest_xphb');
  await expect(entry).toHaveAttribute('target', '_blank');
  await page.goto(search('Short Rest', 'owner,reference-down'));
  await expect(page.getByText('Справочник 5etools не отвечает')).toBeVisible({ timeout: 9000 });
  await expect(page.getByRole('link', { name: /Открыть в 5etools/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Повторить', exact: true })).toBeVisible();
});

test('MVP-11 @firefox the house rule ranks first, opens its original for the owner, and stays in its campaign', async ({
  page,
}) => {
  await page.goto(search('короткий отдых'));
  const first = page.locator('.kms-result').first();
  await expect(first).toContainText('Отдых в пути');
  await expect(first).toContainText('Заменяет');
  await first.getByRole('link', { name: 'Открыть оригинал' }).click();
  await expect(page).toHaveURL(/\/pdf\/rest/);
  await expect(page.getByRole('spinbutton').first()).toHaveValue('181');
  await page.goto(search('короткий отдых', 'member'));
  await expect(page.locator('.kms-result').first()).toContainText('Отдых в пути');
  await expect(page.getByText(/Заменяет/)).toHaveCount(0);
  await page.goto('/w/one-shots/search?ws=one-shots&q=' + encodeURIComponent('короткий отдых') + '&scenario=owner');
  await expect(page.getByRole('searchbox', { name: /Заметки по ваншотам/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Отдых в пути', exact: true })).toHaveCount(0);
  await expect(page.getByText(/Заменяет|Домашнее правило/)).toHaveCount(0);
});

const titles = (page: import('@playwright/test').Page) =>
  page.getByRole('list', { name: 'Результаты поиска' }).getByRole('article').evaluateAll((items) =>
    items.map((item) => item.getAttribute('aria-label') ?? item.querySelector('h3')?.textContent ?? ''),
  );

test(
  'S07-S6 B-11-01 @firefox a tag and a type together give their intersection, and clearing the tag keeps the type',
  caseMeta('US-11', 'B-11-01'),
  async ({ page }) => {
    await page.goto(search());
    const list = page.getByRole('list', { name: 'Результаты поиска' });
    await expect(list.getByRole('article', { name: 'Short Rest', exact: true })).toBeVisible();
    const tags = page.getByRole('combobox', { name: 'Метки' });
    const pdf = page.getByRole('button', { name: /^PDF \d+$/ });
    await tags.selectOption({ label: 'Правила' });
    await expect(page).toHaveURL(/tag=/);
    await expect(list.getByRole('article', { name: 'Стоянки на дороге' })).toHaveCount(0);
    const tagged = await titles(page);
    await tags.selectOption({ label: 'Метки' });
    await pdf.click();
    await expect(pdf).toHaveAttribute('aria-pressed', 'true');
    await expect(list.getByRole('article', { name: 'Отдых в пути' })).toHaveCount(0);
    const typed = await titles(page);
    await tags.selectOption({ label: 'Правила' });
    await expect(page).toHaveURL(/type=pdf.*tag=|tag=.*type=pdf/);
    const both = tagged.filter((title) => typed.includes(title));
    expect(both.length).toBeGreaterThan(0);
    expect(both.length).toBeLessThan(tagged.length + typed.length);
    await expect.poll(() => titles(page)).toEqual(both);
    await tags.selectOption({ label: 'Метки' });
    await expect(pdf).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(/type=pdf/);
    expect(new URL(page.url()).searchParams.has('tag')).toBe(false);
    await expect.poll(() => titles(page)).toEqual(typed);
  },
);

test(
  'S07-S4 B-11-02 @firefox the search field on the home finds a note, opens it and returns with the query and workspace',
  caseMeta('US-11', 'B-11-02'),
  async ({ page }) => {
    await page.goto('/w/campaign?scenario=owner');
    const field = page.getByRole('searchbox', { name: 'Поиск в пространстве «Пепел Вейрмута»' });
    await field.fill('Соляные ворота');
    await field.press('Enter');
    await expect(page).toHaveURL(/\/w\/campaign\/search\?.*q=/);
    const result = page.getByRole('article', { name: 'Мир Вейрмута', exact: true });
    await result.getByRole('link', { name: 'Открыть в источнике' }).click();
    await expect(page).toHaveURL(/\/page\/world/);
    await expect(page.locator('#material-passage')).toContainText('Соляные ворота');
    await page.getByRole('link', { name: /К результатам/ }).click();
    await expect(page).toHaveURL(/ws=campaign/);
    await expect(page.getByRole('searchbox', { name: 'Поиск в пространстве «Пепел Вейрмута»' })).toHaveValue('Соляные ворота');
    await expect(result.getByRole('link', { name: 'Открыть в источнике' })).toBeFocused();
  },
);

test(
  'S07-S4 S06-B1 B-13-01 @firefox note, PDF and reference results show excerpt, source and destination, and each destination holds the passage',
  caseMeta('US-13', 'B-13-01'),
  async ({ page, context }) => {
    await page.goto(search());
    const note = page.getByRole('article', { name: 'Отдых в пути', exact: true });
    const pdf = page.getByRole('article', { name: 'Short Rest', exact: true });
    const reference = page.getByRole('article', { name: 'Short Rest · Rules Glossary', exact: true });
    await expect(note).toContainText('Правила / Домашние правила');
    await expect(note).toContainText('Короткий отдых в пути длится полчаса');
    await expect(note.getByRole('link', { name: 'Открыть в источнике' })).toHaveAttribute('href', /\/page\/house-rules\?.*#material-passage$/);
    await expect(pdf).toContainText('PHB 2024.pdf');
    await expect(pdf).toContainText('PDF · 181');
    await expect(pdf).toContainText('During a short rest, adventurers can bind their wounds');
    await expect(pdf.getByRole('link', { name: 'Открыть в источнике' })).toHaveAttribute('href', /\/pdf\/rest\?.*page=181.*mark=short\+rest/);
    await expect(reference).toContainText('Справочник 5etools');
    await expect(reference).toContainText('Player’s Handbook 2024');
    await expect(reference).toContainText('uses a brief stop to recover');
    const external = reference.getByRole('link', { name: /Открыть в 5etools/ });
    await expect(external).toHaveAttribute('href', 'https://5e.tools/variantrules.html#short%20rest_xphb');

    await note.getByRole('link', { name: 'Открыть в источнике' }).click();
    await expect(page.locator('#material-passage')).toBeFocused();
    await expect(page.locator('#material-passage')).toContainText('Короткий отдых в пути длится полчаса');
    await page.goBack();
    await pdf.getByRole('link', { name: 'Открыть в источнике' }).click();
    await expect(page).toHaveURL(/\/pdf\/rest\?.*page=181/);
    await expect(page.locator('mark').getByText('Short Rest', { exact: true })).toBeFocused();
    await page.goBack();
    // The reference opens in a new tab at its entry; the external site is stubbed.
    await context.route('https://5e.tools/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<h1>Short Rest</h1>' }),
    );
    const [popup] = await Promise.all([context.waitForEvent('page'), external.click()]);
    await expect(popup).toHaveURL('https://5e.tools/variantrules.html#short%20rest_xphb');
    await popup.close();
  },
);

test(
  'S07-S5 B-14-01 @firefox a title missing from the reference service shows no references when available and an error during an outage, with local results kept',
  caseMeta('US-14', 'B-14-01'),
  async ({ page }) => {
    const local = ['Мир Вейрмута', 'Соляные ворота'];
    const references = page.getByRole('button', { name: /^Справочники \d+$/ });
    const outage = page.getByRole('alert').filter({ hasText: 'Справочник 5etools не отвечает' });
    await page.goto(search('Соляные ворота'));
    await expect(page.getByRole('status').filter({ hasText: '2 результата' })).toBeVisible();
    await expect(references).toHaveText(/Справочники 0/);
    await expect(references).toBeDisabled();
    // Reference services answer or time out within 4 s (S07-S3).
    await page.waitForTimeout(4500);
    await expect(outage).toHaveCount(0);
    await expect.poll(() => titles(page)).toEqual(local);

    await page.goto(search('Соляные ворота', 'owner,reference-down'));
    await expect(outage).toBeVisible({ timeout: 9000 });
    await expect(outage.getByRole('button', { name: 'Повторить' })).toBeVisible();
    await expect(references).toBeDisabled();
    await expect.poll(() => titles(page)).toEqual(local);
  },
);

test(
  'S07-S11 S03-S9 B-45-01 @firefox a neutral quote leaves the original first, and after Replaces the replacement leads and opens the same original',
  caseMeta('US-45', 'B-45-01'),
  async ({ page }) => {
    const query = 'главы и заметки мастера';
    const mark = 'главы и заметки мастера';
    const first = page.locator('li[data-hit]').first();
    await page.goto(search(query, 'owner', '&type=pdf'));
    await expect(first).toBeVisible();
    await expect(first).toHaveAttribute('data-hit', /^pdf:chronicle/);
    const original = await first.getByRole('link', { name: 'Открыть в источнике' }).getAttribute('href');

    await page.goto('/w/campaign/page/lower-city?scenario=owner');
    const line = page.locator('[data-note-text]').first();
    await line.focus();
    await line.press('Control+Home');
    await page.keyboard.type('/цитата');
    await page.getByRole('option', { name: /Цитата/ }).click();
    await page
      .getByLabel('Ссылка на фрагмент PDF или статью справочника')
      .fill(new URL(page.url()).origin + '/w/campaign/pdf/chronicle?page=1&mark=' + encodeURIComponent(mark));
    await page.getByRole('button', { name: 'Вставить цитату' }).click();
    await expect(page.locator('blockquote').filter({ hasText: mark })).toBeVisible();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    const editor = page.url();

    await page.goto(search(query));
    await expect(first).toHaveAttribute('data-hit', /^pdf:chronicle/);
    await expect(page.getByText(/Заменяет/)).toHaveCount(0);

    await page.goto(editor);
    await page.getByRole('button', { name: /Роль цитаты.*нет/ }).click();
    await page.getByRole('menuitem', { name: 'Заменяет', exact: true }).click();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.reload();
    await page.goto(search(query));
    await expect(first).toContainText('Нижний город');
    await expect(first).toContainText('Заменяет');
    const open = first.getByRole('link', { name: 'Открыть оригинал' });
    await open.click();
    await expect(page).toHaveURL(/\/pdf\/chronicle\?/);
    const opened = new URL(page.url());
    const expected = new URL(original!, page.url());
    expect(opened.searchParams.get('page')).toBe(expected.searchParams.get('page'));
  },
);
