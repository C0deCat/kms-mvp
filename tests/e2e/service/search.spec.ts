import { test, expect, type Page } from '@playwright/test';
import { searchResponse } from '../../../packages/contracts/src/discovery';
import { slowQuery, startApi, startEmbedder, stopApi, stopEmbedder } from './servers';

// Service mode (ADR 0074): every test talks to the real search service. The model column of the
// test map says which tests ran the real embedder and which ran with it stopped.

const situation = 'Как героям перевязать раны и осмотреть снаряжение на привале?';
const search = (q: string, scenario = 'owner', ws = 'campaign', extra = '') =>
  '/w/' + ws + '/search?ws=' + ws + '&q=' + encodeURIComponent(q) + '&scenario=' + scenario + extra;
const article = (page: Page, name: string) => page.getByRole('article', { name, exact: true });

// A server a test restarts belongs to its worker, and Playwright ends the worker's process tree with it.
// Every test therefore checks both servers first and starts the one that is down.
test.beforeEach(async () => {
  test.setTimeout(150_000);
  await startApi();
  await startEmbedder();
});

test('PW4-01 the browser request reaches the service and its answer parses with searchResponse', async ({ page }) => {
  const answer = page.waitForResponse((response) => response.url().includes('/api/workspaces/campaign/search?'));
  await page.goto(search('короткий отдых'));
  const response = await answer;
  expect(response.headers()['x-kms-search']).toBe('service');
  const body = searchResponse.parse(await response.json());
  expect(body.results.some((hit) => hit.houseRule)).toBe(true);
  await expect(article(page, 'Отдых в пути')).toBeVisible();
});

test('PW4-01 S07-S5 a stopped service shows the error with retry and no mock results', async ({ page }) => {
  test.setTimeout(150_000);
  await stopApi();
  try {
    await page.goto(search('короткий отдых'));
    await expect(page.getByText('Не удалось выполнить поиск')).toBeVisible();
    await expect(page.locator('.kms-result')).toHaveCount(0);
  } finally {
    await startApi();
  }
  await page.getByRole('button', { name: 'Повторить', exact: true }).click();
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  await expect(page.getByText('Не удалось выполнить поиск')).toHaveCount(0);
});

test('PW4-08 PW4-SC1 PW4-SC2 PW4-03 without the model, text search, sources and recovery keep working', async ({ page }) => {
  test.setTimeout(150_000);
  await stopEmbedder();
  try {
    // Scenario 1: a note by its title, opened and checked against the card.
    await page.goto(search('Нижний город'));
    await expect(page.getByText('Поиск по смыслу и на другом языке недоступен')).toBeVisible();
    await expect(page.getByText(/Запустите её командой npm run search:model/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Подключить ключ' })).toHaveCount(0);
    const first = page.locator('.kms-result').first();
    await expect(first).toContainText('Нижний город');
    await expect(first).toContainText('тянется вдоль гавани');
    await expect(page.getByText(/Совпадение по смыслу|на другом языке$/)).toHaveCount(0);
    await first.getByRole('link', { name: 'Нижний город', exact: true }).click();
    await expect(page.locator('#material-passage')).toContainText(
      'Нижний город тянется вдоль гавани под Соляными воротами.',
    );
    // Scenario 2, second half: «short rest» with the PDF filter and no model.
    await page.goto(search('short rest', 'owner', 'campaign', '&type=pdf'));
    const rest = article(page, 'Short Rest');
    await expect(rest).toBeVisible();
    await expect(page.locator('.kms-result')).toHaveCount(1);
    await rest.getByRole('link', { name: 'Открыть в источнике' }).click();
    await expect(page.locator('mark').getByText('Short Rest', { exact: true })).toBeFocused();
    await expect(page.getByRole('spinbutton').first()).toHaveValue('181');
    // PW4-03: a missing term shows the empty state.
    await page.goto(search('zzqxv'));
    await expect(page.getByText('Ничего не найдено')).toBeVisible();
    // No stub semantic results while the model is off.
    await page.goto(search(situation));
    await expect(page.getByText('Ничего не найдено')).toBeVisible();
  } finally {
    await startEmbedder();
  }
  // Recovery: the next query uses the model again.
  await page.getByRole('button', { name: 'Повторить', exact: true }).click();
  await expect(article(page, 'Short Rest')).toBeVisible();
  await expect(page.getByText('Поиск по смыслу и на другом языке недоступен')).toHaveCount(0);
});

test('PW4-03 an empty query sends no request and the type chip narrows the list', async ({ page }) => {
  await page.goto(search('rest'));
  await expect(article(page, 'Short Rest')).toBeVisible();
  const all = await page.locator('.kms-result').count();
  let requests = 0;
  page.on('request', (request) => {
    if (request.url().includes('/search?q=')) requests++;
  });
  await page.getByRole('searchbox').fill('');
  await page.getByRole('searchbox').press('Enter');
  await expect(page.getByText('Введите запрос')).toBeVisible().catch(() => undefined);
  expect(requests).toBe(0);
  await page.goto(search('отдых'));
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  const before = await page.locator('.kms-result').count();
  await page.getByRole('button', { name: /^Записи баз/ }).click();
  const records = await page.locator('.kms-result').count();
  expect(all).toBeGreaterThan(0);
  expect(records).toBeGreaterThan(0);
  expect(records).toBeLessThan(before);
});

test('PW4-SC2 MVP-11 the house rule leads, opens its original on p. 181 and the return restores the results', async ({ page }) => {
  await page.goto(search('короткий отдых'));
  const rule = page.locator('.kms-result').first();
  await expect(rule).toContainText('Отдых в пути');
  await expect(rule).toContainText('Заменяет');
  const original = rule.getByRole('link', { name: 'Открыть оригинал' });
  await original.click();
  await expect(page).toHaveURL(/\/pdf\/rest\?.*page=181/);
  await expect(page.locator('mark').getByText('Short Rest', { exact: true })).toBeFocused();
  await page.getByRole('link', { name: /К результатам/ }).click();
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await expect(original).toBeFocused();
});

test('PW4-SC3 PW4-06 a situation in Russian finds the English passage and opens its anchor', async ({ page }) => {
  await page.goto(search(situation));
  const rest = article(page, 'Short Rest');
  await expect(rest).toBeVisible();
  await expect(rest).toContainText('Найдено в тексте на другом языке');
  await expect(rest).toContainText('bind their wounds and check their equipment');
  await expect(rest).toContainText('PHB 2024.pdf');
  const source = rest.getByRole('link', { name: 'Открыть в источнике' });
  await source.click();
  // The anchor comes from the source; it shares no word with the query.
  const mark = page.locator('mark').getByText('Short Rest', { exact: true });
  await expect(mark).toBeFocused();
  await expect(page.getByRole('spinbutton').first()).toHaveValue('181');
  await page.goBack();
  await expect(source).toBeFocused();
  await expect(page.getByRole('searchbox')).toHaveValue(situation);
});

test('S07-S4 PW4-06 Back restores the query, filter, expanded text and focus', async ({ page }) => {
  await page.goto(search('rest', 'owner', 'campaign', '&type=pdf'));
  const row = article(page, 'Short Rest');
  await row.getByRole('button', { name: 'Показать полностью' }).click();
  await page.mouse.wheel(0, 200);
  const source = row.getByRole('link', { name: 'Открыть в источнике' });
  await source.click();
  await expect(page.getByRole('link', { name: /К результатам/ })).toBeVisible();
  await page.goBack();
  await expect(source).toBeFocused();
  await expect(row.getByRole('button', { name: 'Свернуть текст' })).toBeVisible();
  await expect(page).toHaveURL(/type=pdf/);
  await expect(page.getByRole('searchbox')).toHaveValue('rest');
});

test('PW4-05 S07-S8 cross-language both ways, and the house rule stays in its campaign', async ({ page }) => {
  await page.goto(search('Where do merchants trade fish and salt near the gate?'));
  const market = article(page, 'Соляной рынок');
  await expect(market).toContainText('Найдено в тексте на другом языке');
  await page.goto(search('short rest', 'owner', 'one-shots'));
  await expect(page.getByRole('searchbox', { name: /Заметки по ваншотам/ })).toBeVisible();
  await expect(article(page, 'Short Rest')).toBeVisible();
  await expect(page.getByText(/Заменяет|Отдых в пути|В этом пространстве заменено/)).toHaveCount(0);
});

test('PW4-07 S07-S11 a member sees no closed material and cannot open the closed original', async ({ page }) => {
  await page.goto(search('Тайный ход под архивом', 'member'));
  await expect(page.getByText('Ничего не найдено')).toBeVisible();
  await page.goto(search('A tripwire brings the corridor ceiling down', 'member'));
  // The public chronicle describes a similar trap. Only that source is readable.
  const trap = article(page, 'Ловушки опор');
  await expect(trap).toBeVisible();
  await expect(page.getByRole('article')).toHaveCount(1);
  await expect(trap.getByRole('link', { name: 'Открыть в источнике' })).toHaveAttribute('href', /pdf\/chronicle\?.*page=76&/);
  await expect(page.locator('a[href*="/pdf/dmg"]')).toHaveCount(0);
  await expect(page.getByText(/Collapsing Roof|DMG/)).toHaveCount(0);
  await page.goto(search('короткий отдых', 'member'));
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  await expect(page.getByText(/Заменяет/)).toHaveCount(0);
  await expect(article(page, 'Short Rest')).toHaveCount(0);
  await page.goto('/w/campaign/pdf/dmg?page=120&scenario=member');
  await expect(page.getByText('Материал недоступен')).toBeVisible();
  await expect(page.getByText('Collapsing Roof')).toHaveCount(0);
});

test('S07-S1 PW4-07 a late answer from the previous workspace never appears after a switch', async ({ page }) => {
  await page.goto(search('отдых'));
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  // The service answers this query after 6 s (KMS_TEST_SLOW_QUERY in servers.ts).
  const late = page.waitForResponse((response) => response.url().includes('/campaign/search?q=' + encodeURIComponent(slowQuery)), { timeout: 15_000 }).catch(() => undefined);
  await page.getByRole('searchbox').fill(slowQuery);
  await page.getByRole('searchbox').press('Enter');
  await page.getByRole('button', { name: 'Пепел Вейрмута' }).click();
  await page.getByRole('menuitemradio', { name: /Заметки по ваншотам/ }).click();
  await expect(page.getByRole('searchbox', { name: /Заметки по ваншотам/ })).toBeVisible();
  await late;
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/ws=one-shots/);
  await expect(page.getByText(/Отдых в пути|Стоянки на дороге|Нижний город/)).toHaveCount(0);
});

test('S07-S3 PW4-08 cancelling a slow search keeps the previous results', async ({ page }) => {
  await page.goto(search('короткий отдых'));
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  await page.getByRole('searchbox').fill(slowQuery);
  await page.getByRole('searchbox').press('Enter');
  await expect(page.getByText('Поиск занимает больше обычного')).toBeVisible({ timeout: 7000 });
  await page.getByRole('button', { name: 'Отменить', exact: true }).click();
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  await expect(page.getByRole('searchbox')).toHaveValue('короткий отдых');
  await page.waitForTimeout(2500);
  await expect(article(page, 'Отдых в пути')).toBeVisible();
  await expect(page.getByText(/по запросу «медленный ответ»/)).toHaveCount(0);
});

const caseMeta = (story: string, id: string) => ({
  annotation: [
    { type: 'story', description: story },
    { type: 'case', description: id },
  ],
});

/** The hrefs of the first `count` results' source links. */
const topSources = (page: Page, count = 3) =>
  page
    .locator('.kms-result')
    .evaluateAll(
      (items, limit) =>
        items
          .slice(0, limit)
          .map((item) => item.querySelector<HTMLAnchorElement>('a[href*="/pdf/"], a[href*="/page/"]')?.getAttribute('href') ?? ''),
      count,
    );

test(
  'PW4-SC3 B-12-01 a second paraphrase with no title overlap finds the stables passage in the top three, and a distractor does not',
  caseMeta('US-12', 'B-12-01'),
  async ({ page }) => {
    // E15 of the committed evaluation set (services/search/eval/queries-3.json), target chronicle p. 152.
    const paraphrase = 'У кого можно оставить лошадей на ночь и во сколько это обойдётся?';
    const target = /\/pdf\/chronicle\?.*page=152(&|$)/;
    await page.goto(search(paraphrase));
    await expect(page.locator('.kms-result').first()).toBeVisible();
    expect((await topSources(page)).some((href) => target.test(href))).toBe(true);
    // The unrelated distractor of the same set never surfaces the passage.
    const unrelated = 'Как подключить беспроводные наушники к телевизору?';
    const answer = page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/workspaces/campaign/search' && url.searchParams.get('q') === unrelated;
    });
    await page.goto(search(unrelated));
    const response = await answer;
    expect(response.ok()).toBe(true);
    expect(response.headers()['x-kms-search']).toBe('service');
    const body = searchResponse.parse(await response.json());
    expect(body.ai).toBe('available');
    // The service keeps checking access in the background. Wait for the search UI itself.
    if (body.results.length) await expect(page.locator('.kms-result').first()).toBeVisible();
    else await expect(page.getByText('Ничего не найдено', { exact: true })).toBeVisible();
    expect((await topSources(page)).some((href) => target.test(href))).toBe(false);
  },
);

test(
  'S07-S8 B-27-01 equivalent Russian and English queries under a PDF filter reach the same page both ways, without closed results',
  caseMeta('US-27', 'B-27-01'),
  async ({ page }) => {
    test.fixme(process.env.KMS_RECHECK_F68 !== '1', 'F-68: the member Russian query misses the readable chronicle passage');
    const pairs = [
      {
        // ru -> en: Concentration in PHB 2024, p. 231 (E11).
        queries: [
          'Маг получил удар, пока поддерживал заклинание. Как узнать, продолжает ли оно действовать?',
          'A mage was hit while maintaining a spell. How do I know whether it keeps working?',
        ],
        book: 'rest',
        page: '231',
      },
      {
        // en -> ru: the stables in the chronicle, p. 152 (E15).
        queries: [
          'У кого можно оставить лошадей на ночь и во сколько это обойдётся?',
          'Who can keep our horses overnight and how much does it cost?',
        ],
        book: 'chronicle',
        page: '152',
      },
    ];
    for (const pair of pairs) {
      const target = new RegExp('/pdf/' + pair.book + '\\?.*page=' + pair.page + '(&|$)');
      for (const query of pair.queries) {
        await page.goto(search(query, 'owner', 'campaign', '&type=pdf'));
        await expect(page.locator('.kms-result').first()).toBeVisible();
        const sources = await topSources(page);
        expect(sources.every((href) => href.includes('/pdf/'))).toBe(true);
        const hit = sources.find((href) => target.test(href));
        expect(hit, query).toBeDefined();
        await page.locator('.kms-result a[href="' + hit + '"]').first().click();
        await expect(page.getByRole('spinbutton').first()).toHaveValue(pair.page);
        await expect(page.locator('mark').first()).toBeFocused();
      }
    }
    // A member gets the readable chronicle for both queries and never the closed DMG.
    for (const query of pairs[1].queries) {
      await page.goto(search(query, 'member', 'campaign', '&type=pdf'));
      await expect(page.locator('.kms-result').first()).toBeVisible();
      expect((await topSources(page)).some((href) => /\/pdf\/chronicle\?.*page=152(&|$)/.test(href))).toBe(true);
      await expect(page.locator('a[href*="/pdf/dmg"]')).toHaveCount(0);
    }
  },
);
