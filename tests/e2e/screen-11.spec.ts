import type { Page } from '@playwright/test';
import { addNestedPage, expect, slash, test } from './fixtures';
import {
  audioFile,
  finishAudio,
  openAudioDialog,
  openFiles,
  pairHelper,
  sessionPath,
  upload,
  startAudio,
} from './phase-6-fixtures';

test.use({ viewport: { width: 1440, height: 960 } });

const summary = (page: Page) =>
  page.getByRole('button', { name: 'Краткое содержание', exact: true });
const draft = (page: Page) => page.getByRole('textbox', { name: 'Текст рекапа' });
const edit = (page: Page) => page.getByRole('button', { name: /Исправить реплику/ }).first();

async function transcript(page: Page, scenario = 'owner') {
  await openAudioDialog(page, scenario);
  await startAudio(page);
  await finishAudio(page);
}
async function sessionTranscript(page: Page, scenario = 'owner') {
  await page.goto(sessionPath + '?scenario=' + scenario);
  await page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ }).click();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await startAudio(page);
  await finishAudio(page);
}
async function createDraft(page: Page) {
  await summary(page).click();
  await expect(draft(page)).toBeVisible();
}

test('S11-B1 @firefox timecode search focuses the matching row and server audio offers seeking', async ({
  page,
}, info) => {
  await transcript(page);
  await page.getByRole('searchbox', { name: 'Поиск в транскрипте' }).fill('00:19:03');
  await page.getByRole('button', { name: 'Найти' }).click();
  const row = page.getByRole('row').filter({ hasText: '00:19:03' });
  await expect(row).toBeFocused();
  await expect
    .poll(() =>
      page.locator('audio').evaluate((element) => (element as HTMLAudioElement).readyState),
    )
    .toBeGreaterThan(0);
  await row.getByRole('button', { name: 'Слушать с 00:19:03' }).click();
  await expect(row).toHaveAttribute('aria-current', 'true');
  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuetext', /^00:19:03/);
  await page.screenshot({ path: info.outputPath('s11-server-and-focused-line.png') });
});

test('S11-B2 @firefox a failed correction keeps editable text and retry returns focus to the row', async ({
  page,
}, info) => {
  await transcript(page, 'owner,audio-action-fail');
  await page.getByRole('button', { name: 'Воспроизвести' }).click();
  await expect(page.getByRole('button', { name: 'Пауза' })).toBeVisible();
  await edit(page).click();
  const line = page.getByRole('textbox', { name: /^Реплика/ });
  await expect(line).toBeFocused();
  await line.fill('Уточнённая реплика у Северной переправы.');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(line).toHaveValue('Уточнённая реплика у Северной переправы.');
  await expect(page.getByText(/Не удалось сохранить исправление/)).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-correction-error.png') });
  await page.getByRole('button', { name: 'Повторить сохранение' }).click();
  await expect(page.getByText('Исправление сохранено')).toBeAttached();
  await expect(edit(page)).toBeFocused();
  await expect(page.getByRole('button', { name: 'Пауза' })).toBeVisible();
  await expect(page.getByText('Уточнённая реплика у Северной переправы.')).toBeVisible();
});

test('S11-B3 @firefox a local transcript keeps saved corrections while connecting AI', async ({
  page,
}) => {
  await openAudioDialog(page, 'owner,no-ai');
  await pairHelper(page);
  await startAudio(page, 'local');
  await finishAudio(page);
  await edit(page).click();
  await page.getByRole('textbox', { name: /^Реплика/ }).fill('Эта правка входит в черновик.');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByText('Эта правка входит в черновик.')).toBeVisible();
  await page.getByRole('button', { name: 'Настроить доступ к AI' }).click();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(page.getByText('ключ •••• 77AB')).toBeVisible();
  await page.keyboard.press('Escape');
  await createDraft(page);
  await expect(draft(page)).toHaveValue(/Эта правка входит в черновик/);
});

test('S11-B4 @firefox recap defaults to the session, checks the audience and retries without duplicating the page', async ({
  page,
}, info) => {
  await sessionTranscript(page, 'owner,recap-save-fail');
  await createDraft(page);
  await expect(page.getByLabel('Сохранить под страницей')).toHaveValue('session-14');
  await draft(page).fill('Рекап с проверенной формулировкой.');
  await page.getByRole('button', { name: 'Сохранить как страницу' }).click();
  await expect(page.getByText(/Где сохранить: «Сессия 14 .* Доступ:/)).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-recap-audience.png') });
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Не удалось применить изменения');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await page.getByRole('link', { name: 'Открыть рекап' }).click();
  await expect(page.getByText('Рекап с проверенной формулировкой.')).toBeVisible();
  await expect(
    page
      .getByRole('navigation', { name: 'Навигация по пространству' })
      .getByRole('link', { name: /Краткое содержание · Сессия 14/ }),
  ).toHaveCount(1);
});

test('S11-B5 @firefox a group recap links its source for the owner without granting recording access', async ({
  page,
}) => {
  await sessionTranscript(page);
  const recording = new URL(page.url()).pathname;
  await createDraft(page);
  await page.getByLabel('Кто может читать').selectOption('read');
  await page.getByRole('button', { name: 'Сохранить как страницу' }).click();
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await page.getByRole('link', { name: 'Открыть рекап' }).click();
  await expect(
    page.getByRole('link', { name: 'Сессия 14 · аудиозапись', exact: true }).last(),
  ).toHaveAttribute('href', new RegExp(recording));
  await page.goto(new URL(page.url()).pathname + '?scenario=member');
  await expect(page.getByRole('heading', { name: /Краткое содержание · Сессия 14/ })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Сессия 14 · аудиозапись', exact: true }),
  ).toHaveCount(0);
  await page.goto(recording + '?scenario=member');
  await expect(page.getByText('Файл недоступен')).toBeVisible();
});

test('S11-B6 @firefox cancel restores Summarize focus and a deleted draft can be recovered after ten seconds', async ({
  page,
}) => {
  await transcript(page);
  await summary(page).click();
  await page.getByRole('button', { name: 'Отменить', exact: true }).click();
  await expect(summary(page)).toBeFocused();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
  await createDraft(page);
  await draft(page).fill('Сохранённый для проверки черновик.');
  await page.getByRole('button', { name: 'Удалить черновик' }).click();
  await expect(page.getByRole('button', { name: 'Вернуть', exact: true })).toBeVisible();
  const current = await page.evaluate(() => Date.now());
  await page.clock.setSystemTime(new Date(current + 10_000));
  await page.getByRole('button', { name: 'Вернуть', exact: true }).click();
  await expect(draft(page)).toHaveValue('Сохранённый для проверки черновик.');
});

test('S11-B7 @firefox the unavailable Summarize remains focusable and its hint dismisses with Escape', async ({
  page,
}) => {
  await openAudioDialog(page, 'owner,no-ai');
  await pairHelper(page);
  await startAudio(page, 'local');
  await finishAudio(page);
  await expect(summary(page)).toHaveAttribute('aria-disabled', 'true');
  await summary(page).focus();
  await expect(summary(page)).toBeFocused();
  const hint = page.getByRole('tooltip');
  await expect(hint).toBeVisible();
  await summary(page).press('Escape');
  await expect(hint).toBeHidden();
});

test('S11-B8 @firefox recap generation reports indeterminate progress and retains the recording header', async ({
  page,
}, info) => {
  await transcript(page);
  await summary(page).click();
  const indicator = page.getByRole('progressbar');
  await expect(indicator).toBeVisible();
  expect(await indicator.getAttribute('aria-valuenow')).toBeNull();
  const title = page.getByRole('heading', { name: audioFile.name });
  await expect(title).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 520 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(async () => (await title.boundingBox())?.y ?? 1000).toBeLessThan(180);
  await page.screenshot({ path: info.outputPath('s11-recap-progress.png') });
  await expect(draft(page)).toBeVisible();
});

test('MVP-8 @firefox the server route shows progress, a corrected transcript becomes a session recap, and a player cannot read it', async ({
  page,
}) => {
  const npcRecords = () =>
    page.evaluate(async () => {
      const response = await fetch('/api/workspaces/campaign/pages/npc', {
        headers: { 'x-kms-demo-account': 'owner' },
      });
      return JSON.stringify((await response.json()).note.records);
    });
  // The server route from the Session plan.
  await page.goto(sessionPath + '?scenario=owner');
  const recordsBefore = await npcRecords();
  expect(recordsBefore).toContain('npc-mara');
  await page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ }).click();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await startAudio(page);
  await expect(page.getByRole('progressbar')).toBeVisible();
  await finishAudio(page);
  const recording = new URL(page.url()).pathname;
  await edit(page).click();
  await page.getByRole('textbox', { name: /^Реплика/ }).fill('Отряд договорился встретиться у Северной переправы.');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByText('Отряд договорился встретиться у Северной переправы.')).toBeVisible();
  await createDraft(page);
  await expect(draft(page)).toHaveValue(/Северной переправы/);
  await expect(page.getByLabel('Сохранить под страницей')).toHaveValue('session-14');
  await page.getByRole('button', { name: 'Сохранить как страницу' }).click();
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  // Records are not changed from the recap: the transcript only points at the databases to update by hand.
  await expect(page.getByRole('region', { name: 'Обновите вручную' })).toContainText('НПС');
  expect(await npcRecords()).toBe(recordsBefore);
  await page.getByRole('link', { name: 'Открыть рекап' }).click();
  await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText('Сессия 14');
  await expect(page.getByText(/Северной переправы/).first()).toBeVisible();
  await page.goto(recording + '?scenario=member');
  await expect(page.getByText('Файл недоступен')).toBeVisible();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toHaveCount(0);
});

test('MVP-8 @firefox the local route through the paired helper shows progress and ends in a transcript', async ({
  page,
}) => {
  await openFiles(page);
  await upload(page, { ...audioFile, name: 'Сессия 13.wav' });
  await pairHelper(page);
  await startAudio(page, 'local');
  await expect(page.getByRole('progressbar')).toBeVisible();
  await finishAudio(page);
});

test('MVP-10 @firefox the saved Session 14 recap and its records prepare the Session 15 plan', async ({
  page,
}) => {
  test.setTimeout(60000);
  await sessionTranscript(page);
  await createDraft(page);
  await draft(page).fill('Отряд ушёл к Северной переправе, Мара Вест ждёт ответа.');
  await page.getByRole('button', { name: 'Сохранить как страницу' }).click();
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await page.getByRole('link', { name: 'Открыть рекап' }).click();
  await expect(page.getByText('Мара Вест ждёт ответа', { exact: false })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Мара Вест' }).first()).toBeVisible();
  await page.goto('/w/campaign/page/sessions?scenario=owner');
  await page.getByRole('button', { name: 'Создать из шаблона' }).click();
  await page.getByRole('button', { name: 'План сессии', exact: true }).click();
  await expect(page).toHaveURL(/session-[a-f0-9]{8}-/);
  await expect(page.getByRole('heading', { name: 'Сцены', exact: true })).toBeVisible();
  const scene = page.locator('#block-scene').getByRole('textbox');
  await scene.click();
  await slash(page, 'карточка');
  await page.keyboard.press('Enter');
  const records = page.getByRole('combobox', { name: 'Найти запись' });
  await records.fill('Мара Вест');
  await records.press('Enter');
  await expect(scene).toBeFocused();
  await scene.press('@');
  const pages = page.getByRole('combobox', { name: 'Найти страницу' });
  await pages.fill('Краткое содержание');
  await pages.press('Enter');
  await expect(scene).toBeFocused();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('.kms-record').getByRole('link', { name: 'Мара Вест' })).toBeVisible();
  await page.getByRole('main').getByRole('link', { name: /Краткое содержание · Сессия 14/ }).first().click();
  await expect(page.getByText('Мара Вест ждёт ответа', { exact: false })).toBeVisible();
});

const caseMeta = (story: string, id: string) => ({
  annotation: [
    { type: 'story', description: story },
    { type: 'case', description: id },
  ],
});

/** Saves the current draft as a page and returns the recap URL. */
async function saveRecap(page: Page, text: string, parent: string, access: 'private' | 'read', title: string) {
  await createDraft(page);
  await draft(page).fill(text);
  await page.getByLabel('Сохранить под страницей').selectOption({ label: parent });
  await page.getByLabel('Кто может читать').selectOption(access);
  await page.getByRole('button', { name: 'Сохранить как страницу' }).click();
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await page.getByRole('link', { name: 'Открыть рекап' }).click();
  await expect(page.getByText(text)).toBeVisible();
  const heading = page.getByRole('textbox', { name: 'Название страницы' });
  await heading.fill(title);
  await heading.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Название сохранено' })).toBeAttached();
  return new URL(page.url()).pathname;
}

// F-64: a saved recap makes «Краткое содержание» unavailable for its recording, so a second recap
// cannot be drafted. B-24-01 moved to C (ADR 0084).
test.fixme(
  'S11-B5 S11-B4 B-24-01 F-64 @firefox two named recaps of one recording under different pages link the source and keep their own audiences',
  caseMeta('US-24', 'B-24-01'),
  async ({ page }) => {
    await sessionTranscript(page);
    const recording = new URL(page.url()).pathname;
    const group = await saveRecap(page, 'Рекап для группы Б24.', 'Сессия 14 · Затопленный архив', 'read', 'Рекап Б24 · группа');
    await page.goto(recording + '?scenario=owner');
    const own = await saveRecap(page, 'Рекап для мастера Б24.', 'Мир Вейрмута', 'private', 'Рекап Б24 · мастер');
    expect(own).not.toBe(group);
    await page.reload();
    for (const [url, title, parent] of [
      [group, 'Рекап Б24 · группа', 'Сессия 14 · Затопленный архив'],
      [own, 'Рекап Б24 · мастер', 'Мир Вейрмута'],
    ]) {
      await page.goto(url + '?scenario=owner');
      await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue(title);
      await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText(parent);
      await expect(page.getByRole('link', { name: 'Сессия 14 · аудиозапись', exact: true }).last()).toHaveAttribute('href', new RegExp(recording));
    }
    await page.goto(group + '?scenario=member');
    await expect(page.getByRole('heading', { name: 'Рекап Б24 · группа' })).toBeVisible();
    await expect(page.getByText('Рекап для группы Б24.')).toBeVisible();
    await page.goto(own + '?scenario=member');
    await expect(page.getByText('Материал недоступен')).toBeVisible();
    await expect(page.getByText('Рекап для мастера Б24.')).toHaveCount(0);
  },
);

test(
  'S11-B4 B-26-01 @firefox a saved recap leaves the NPC unchanged, and a manual NPC edit and a nested draft note persist beside it',
  caseMeta('US-26', 'B-26-01'),
  async ({ page }) => {
    const npc = '/w/campaign/page/npc?scenario=owner';
    const card = page.getByRole('complementary', { name: 'Илмар Ворс', exact: true });
    const openIlmar = async () => {
      await page.goto(npc);
      await page.getByRole('link', { name: 'Открыть «Илмар Ворс»', exact: true }).click();
      await expect(card).toBeVisible();
    };
    await openIlmar();
    // Backlinks are a projection of other pages; the NPC's own content must not change.
    const content = () =>
      card.evaluate((node) => {
        const copy = node.cloneNode(true) as HTMLElement;
        copy.querySelectorAll('[aria-label^="Ссылаются на эту страницу"], [aria-labelledby]').forEach((region) => {
          if (/Ссылаются на эту страницу/.test(region.textContent ?? '')) region.remove();
        });
        return copy.innerText;
      });
    const before = await content();
    await sessionTranscript(page);
    const recap = await saveRecap(page, 'Илмар Ворс передал письмо у моста. Б26.', 'Сессия 14 · Затопленный архив', 'read', 'Рекап Б26');
    await openIlmar();
    expect(await content()).toBe(before);
    await expect(card.getByRole('region', { name: /Ссылаются на эту страницу/ })).toContainText('Рекап Б26');

    // Manual campaign updates: the NPC and a nested draft note.
    const body = card.getByRole('textbox', { name: 'Заметка', exact: true }).first();
    await body.fill('После сессии 14 Илмар скрывается. Б26.');
    await expect(page.getByText('Сохранено', { exact: true }).first()).toBeVisible();
    await page.goto(recap + '?scenario=owner');
    await addNestedPage(page, 'Черновик Б26');
    await page.locator('.note-block').getByRole('link', { name: /Черновик Б26/ }).click();
    await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().fill('Зацепки к сессии 15. Б26.');
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    const note = page.url();

    await page.reload();
    await expect(page.getByRole('textbox', { name: 'Заметка', exact: true }).first()).toHaveText('Зацепки к сессии 15. Б26.');
    await openIlmar();
    await expect(card.getByRole('textbox', { name: 'Заметка', exact: true }).first()).toHaveText('После сессии 14 Илмар скрывается. Б26.');
    await page.goto(recap + '?scenario=owner');
    await expect(page.getByText('Илмар Ворс передал письмо у моста. Б26.')).toBeVisible();
    await expect(page.locator('.note-block').getByRole('link', { name: /Черновик Б26/ })).toHaveAttribute('href', new RegExp(new URL(note).pathname));
  },
);
