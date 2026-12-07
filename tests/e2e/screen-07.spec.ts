import { capture, test, expect } from './fixtures';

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
