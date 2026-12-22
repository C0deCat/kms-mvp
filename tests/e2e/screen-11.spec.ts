import AxeBuilder from '@axe-core/playwright';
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
const instructions = (page: Page) => page.getByRole('textbox', { name: 'Инструкции' });
const pageTitle = (page: Page) => page.getByRole('textbox', { name: 'Название', exact: true });
const preset = (page: Page) => page.getByRole('button', { name: /^Пресет инструкций/ });
const run = (page: Page) => page.getByRole('button', { name: 'Создать страницу' });
const linked = (page: Page) => page.getByRole('region', { name: /^Связанные страницы/ });
const toast = (page: Page) => page.locator('.kms-toast');
const noteTitle = (page: Page) => page.getByRole('textbox', { name: 'Название страницы' });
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
async function choosePreset(page: Page, name: string) {
  await preset(page).click();
  await page.getByRole('option', { name: new RegExp('^' + name) }).click();
}
/** Opens the settings and starts a run with the given changes. */
async function startRecap(
  page: Page,
  options: { preset?: string; title?: string; parent?: string; access?: 'read' } = {},
) {
  await summary(page).click();
  await expect(run(page)).toBeVisible();
  if (options.preset) await choosePreset(page, options.preset);
  if (options.title) await pageTitle(page).fill(options.title);
  if (options.parent)
    await page.getByLabel('Сохранить под страницей').selectOption({ label: options.parent });
  if (options.access) await page.getByLabel('Кто может читать').selectOption(options.access);
  await run(page).click();
  await page.waitForURL((url) => !url.pathname.endsWith('/summary'));
}
/** Runs a recap and opens the saved page from the message. */
async function createRecap(page: Page, options: Parameters<typeof startRecap>[1] = {}) {
  await startRecap(page, options);
  await toast(page).getByRole('link', { name: 'Открыть' }).click();
  await expect(noteTitle(page)).toBeVisible();
  return new URL(page.url()).pathname;
}
/** Stops the clock of the page, so a run stays active until the test moves the time. */
const holdTime = async (page: Page) =>
  page.clock.setFixedTime(new Date(await page.evaluate(() => Date.now())));
const finishRun = async (page: Page) =>
  page.clock.setSystemTime(new Date((await page.evaluate(() => Date.now())) + 4000));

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
  await page.getByRole('textbox', { name: /^Реплика/ }).fill('Эта правка входит в краткое содержание.');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByText('Эта правка входит в краткое содержание.')).toBeVisible();
  await page.getByRole('button', { name: 'Настроить доступ к AI' }).click();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(page.getByText('ключ •••• 77AB')).toBeVisible();
  await page.keyboard.press('Escape');
  await createRecap(page, { parent: 'Мир Вейрмута' });
  await expect(page.getByText(/Эта правка входит в краткое содержание/)).toBeVisible();
});

test('S11-B5 @firefox a group recap links its source for the owner without granting recording access', async ({
  page,
}) => {
  await sessionTranscript(page);
  const recording = new URL(page.url()).pathname;
  const recap = await createRecap(page, { access: 'read' });
  await expect(page.getByRole('link', { name: 'Источник: Сессия 14 · аудиозапись' })).toHaveAttribute(
    'href',
    new RegExp(recording),
  );
  // The names that only the GM may see: «Ночной дозорный» is a hidden NPC of the session.
  await expect(page.getByRole('main').getByText('Ночной дозорный').first()).toBeVisible();
  await page.goto(recap + '?scenario=member');
  await expect(page.getByRole('heading', { name: 'Рекап мастера · Сессия 14' })).toBeVisible();
  await expect(page.getByText(/аудиозапись/)).toHaveCount(0);
  const answer = await page.evaluate(async (path) => {
    const headers = { 'x-kms-demo-account': 'boris', 'x-kms-demo-scenario': 'member' };
    const response = await fetch('/api/workspaces/campaign/pages/' + path.split('/').pop(), { headers });
    return response.text();
  }, recap);
  expect(answer).toContain('Обновите вручную');
  expect(answer).not.toContain('аудиозапись');
  expect(answer).not.toContain('Ночной дозорный');
  await page.goto(recording + '?scenario=member');
  await expect(page.getByText('Файл недоступен')).toBeVisible();
});

test('S11-B6 @firefox cancelling a run creates no page, keeps the transcript and focuses Summarize', async ({
  page,
}) => {
  await sessionTranscript(page);
  await holdTime(page);
  await startRecap(page);
  await page.getByRole('button', { name: 'Отменить', exact: true }).click();
  await expect(summary(page)).toBeFocused();
  await expect(summary(page)).not.toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
  await finishRun(page);
  await page.reload();
  await expect(linked(page)).toBeVisible();
  await expect(linked(page).getByRole('link')).toHaveCount(1);
  await expect(toast(page)).toHaveCount(0);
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
  await sessionTranscript(page);
  await holdTime(page);
  await startRecap(page);
  const indicator = page.getByRole('progressbar');
  await expect(indicator).toBeVisible();
  expect(await indicator.getAttribute('aria-valuenow')).toBeNull();
  const title = page.getByRole('heading', { name: 'Сессия 14 · аудиозапись' });
  await expect(title).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 520 });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(async () => (await title.boundingBox())?.y ?? 1000).toBeLessThan(180);
  await page.screenshot({ path: info.outputPath('s11-recap-progress.png') });
  await finishRun(page);
  await expect(toast(page)).toBeVisible();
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
  // The mock service is ready once the page shows its content.
  await expect(page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ })).toBeVisible();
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
  await createRecap(page);
  // Records are not changed from the recap: it only points at the pages to update by hand.
  await expect(page.getByRole('heading', { name: 'Обновите вручную' })).toBeVisible();
  expect(await npcRecords()).toBe(recordsBefore);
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
  await createRecap(page);
  await editBody(page, 'Отряд ушёл к Северной переправе, Мара Вест ждёт ответа.');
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
  await pages.fill('Рекап мастера');
  await pages.press('Enter');
  await expect(scene).toBeFocused();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('.kms-record').getByRole('link', { name: 'Мара Вест' })).toBeVisible();
  await page.getByRole('main').getByRole('link', { name: /Рекап мастера · Сессия 14/ }).first().click();
  await expect(page.getByText('Мара Вест ждёт ответа', { exact: false })).toBeVisible();
});

const caseMeta = (story: string, id: string) => ({
  annotation: [
    { type: 'story', description: story },
    { type: 'case', description: id },
  ],
});

async function editBody(page: Page, text: string) {
  await page.getByRole('textbox', { name: 'Заметка', exact: true }).first().fill(text);
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
}

/** Creates a recap, replaces its text and returns its URL. */
async function saveRecap(page: Page, text: string, options: Parameters<typeof startRecap>[1]) {
  const url = await createRecap(page, options);
  await editBody(page, text);
  await page.reload();
  await expect(page.getByText(text)).toBeVisible();
  return url;
}

test(
  'S11-B14 S11-B5 B-24-01 @firefox two named recaps of one recording under different pages link the source and keep their own audiences',
  caseMeta('US-24', 'B-24-01'),
  async ({ page }, info) => {
    await sessionTranscript(page);
    const recording = new URL(page.url()).pathname;
    const group = await saveRecap(page, 'Рекап для группы Б24.', {
      preset: 'Рекап игрока',
      title: 'Рекап Б24 · группа',
      access: 'read',
    });
    await page.goto(recording + '?scenario=owner');
    const own = await saveRecap(page, 'Рекап для мастера Б24.', {
      title: 'Рекап Б24 · мастер',
      parent: 'Мир Вейрмута',
    });
    expect(own).not.toBe(group);
    for (const [url, title, parent] of [
      [group, 'Рекап Б24 · группа', 'Сессия 14 · Затопленный архив'],
      [own, 'Рекап Б24 · мастер', 'Мир Вейрмута'],
    ]) {
      await page.goto(url + '?scenario=owner');
      await expect(noteTitle(page)).toHaveValue(title);
      await expect(page.getByRole('navigation', { name: 'Путь' })).toContainText(parent);
      await expect(page.getByRole('link', { name: /^Источник: Сессия 14/ })).toHaveAttribute('href', new RegExp(recording));
    }
    // The recording lists both with their audience, above the transcript.
    await page.goto(recording + '?scenario=owner');
    await expect(linked(page)).toContainText('Рекап Б24 · группа — Краткое содержание · участники могут читать');
    await expect(linked(page)).toContainText('Рекап Б24 · мастер — Краткое содержание · только вы');
    const table = page.getByRole('table', { name: 'Транскрипт' });
    expect((await linked(page).boundingBox())!.y).toBeLessThan((await table.boundingBox())!.y);
    await expect(page.getByText('Рекап сохранён')).toHaveCount(0);
    await expect(page.getByText('Обновите вручную')).toHaveCount(0);
    await page.screenshot({ path: info.outputPath('s11-two-recaps.png') });
    await page.goto(group + '?scenario=member');
    await expect(page.getByRole('heading', { name: 'Рекап Б24 · группа' })).toBeVisible();
    await expect(page.getByText('Рекап для группы Б24.')).toBeVisible();
    await page.goto(own + '?scenario=member');
    await expect(page.getByText('Материал недоступен')).toBeVisible();
    await expect(page.getByText('Рекап для мастера Б24.')).toHaveCount(0);
  },
);

test(
  'S11-B15 B-26-01 @firefox a saved recap leaves the NPC unchanged, and a manual NPC edit and a nested draft note persist beside it',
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
    const recap = await saveRecap(page, 'Илмар Ворс передал письмо у моста. Б26.', { title: 'Рекап Б26', access: 'read' });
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

/** Creates a workspace without the TTRPG module and opens a recording with a transcript there. */
async function plainRecording(page: Page) {
  const id = await page.evaluate(async () => {
    const headers = { 'x-kms-demo-account': 'owner', 'content-type': 'application/json' };
    const response = await fetch('/api/workspaces', {
      method: 'POST',
      headers,
      body: JSON.stringify({ name: 'Редакция', template: 'blank', requestId: crypto.randomUUID() }),
    });
    return (await response.json()).id as string;
  });
  await page.goto('/w/' + id + '/page/files?scenario=owner');
  await page.getByLabel('Выбрать файлы для загрузки').setInputFiles({ ...audioFile, name: 'Созвон редакции.wav' });
  await startAudio(page);
  await finishAudio(page);
}

test('S11-B9 @firefox editing a preset switches to own instructions for one run, and leaving them can be undone', async ({
  page,
}, info) => {
  await sessionTranscript(page);
  await summary(page).click();
  await expect(preset(page)).toContainText('Рекап мастера');
  const original = await instructions(page).inputValue();
  await page.screenshot({ path: info.outputPath('s11-settings.png') });
  await preset(page).click();
  await expect(page.getByRole('listbox').getByRole('option')).toHaveCount(4);
  await expect(page.getByRole('listbox').getByRole('option').first()).toContainText('Свои инструкции');
  await expect(page.getByRole('group', { name: 'Модуль НРИ' }).getByRole('option')).toHaveCount(2);
  await page.screenshot({ path: info.outputPath('s11-settings-list.png') });
  await page.keyboard.press('Escape');
  await expect(preset(page)).toBeFocused();

  // Typing in the middle keeps the caret, the text and the title.
  await instructions(page).focus();
  await page.keyboard.press('Control+Home');
  await page.keyboard.type('Коротко. ');
  await expect(preset(page)).toContainText('Свои инструкции');
  await expect(instructions(page)).toHaveValue('Коротко. ' + original);
  await expect(page.getByText('За основу взят «Рекап мастера». Сам пресет не изменился.')).toBeVisible();
  await expect(pageTitle(page)).toHaveValue('Рекап мастера · Сессия 14');

  await choosePreset(page, 'Рекап игрока');
  await expect(page.getByText('Ваши правки заменены инструкциями «Рекап игрока».')).toBeVisible();
  await expect(pageTitle(page)).toHaveValue('Рекап игрока · Сессия 14');
  await page.getByRole('button', { name: 'Вернуть мой текст' }).click();
  await expect(preset(page)).toContainText('Свои инструкции');
  await expect(instructions(page)).toHaveValue('Коротко. ' + original);
  await expect(instructions(page)).toBeFocused();
  await expect(pageTitle(page)).toHaveValue('Рекап мастера · Сессия 14');

  // Choosing own instructions by hand brings back the text of this visit.
  await choosePreset(page, 'Краткое содержание');
  await choosePreset(page, 'Свои инструкции');
  await expect(instructions(page)).toHaveValue('Коротко. ' + original);
  await run(page).click();
  await expect(toast(page)).toBeVisible();

  // The next run starts from the unchanged preset.
  await summary(page).click();
  await expect(preset(page)).toContainText('Рекап мастера');
  await expect(instructions(page)).toHaveValue(original);
});

test('S11-B9 @firefox own instructions start empty and cannot run without text', async ({ page }) => {
  await sessionTranscript(page);
  const recording = new URL(page.url()).pathname;
  await summary(page).click();
  await choosePreset(page, 'Свои инструкции');
  await expect(instructions(page)).toHaveValue('');
  await expect(pageTitle(page)).toHaveValue('Краткое содержание · Сессия 14');
  await pageTitle(page).fill('Итоги вечера');
  await run(page).click();
  await expect(page.getByText('Введите инструкции или выберите готовый пресет.')).toBeVisible();
  await expect(instructions(page)).toBeFocused();
  await expect(pageTitle(page)).toHaveValue('Итоги вечера');
  // Leaving an empty field replaces nothing, and a title the member wrote stays.
  await choosePreset(page, 'Рекап игрока');
  await expect(page.getByText(/Ваши правки заменены/)).toHaveCount(0);
  await expect(pageTitle(page)).toHaveValue('Итоги вечера');
  await page.getByRole('button', { name: 'Отмена' }).click();
  await expect(page).toHaveURL(new RegExp(recording + '\\?'));
  await expect(summary(page)).toBeFocused();
  await expect(page.getByRole('progressbar')).toHaveCount(0);
  await summary(page).click();
  await page.goBack();
  await expect(summary(page)).toBeFocused();
});

test('S11-B9 S11-B10 @firefox a workspace without the module offers the neutral preset and asks for the parent page', async ({
  page,
}, info) => {
  await page.goto('/w/campaign?scenario=owner');
  await expect(page.getByRole('main')).toBeVisible();
  await plainRecording(page);
  await summary(page).click();
  await expect(preset(page)).toContainText('Краткое содержание');
  await expect(page.getByText(/^В пространстве пока нет страницы/)).toBeVisible();
  await page.getByLabel('Кто может читать').selectOption({ label: 'Участники · могут читать' });
  await expect(page.getByText('Участники увидят текст раньше, чем вы его проверите')).toBeVisible();
  await preset(page).click();
  await expect(page.getByRole('listbox').getByRole('option')).toHaveCount(2);
  await expect(page.getByRole('main')).not.toContainText(/рекап|мастер|игрок|НПС/i);
  await page.keyboard.press('Escape');
  await run(page).click();
  await expect(page.getByLabel('Сохранить под страницей')).toBeFocused();
  await expect(page.getByText('Выберите страницу, под которой сохранить краткое содержание.')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-settings-core.png') });
});

test('S11-B10 @firefox the title is numbered, the parent is the session, and members are warned about', async ({
  page,
}, info) => {
  await sessionTranscript(page);
  await summary(page).click();
  await expect(page.getByLabel('Сохранить под страницей')).toHaveValue('session-14');
  await expect(page.getByText('Предложена страница, которая ссылается на эту запись.')).toBeVisible();
  const access = page.getByLabel('Кто может читать');
  const warning = page.getByText('Участники увидят текст раньше, чем вы его проверите');
  for (const name of ['Рекап игрока', 'Краткое содержание', 'Рекап мастера']) {
    await choosePreset(page, name);
    await expect(access).toHaveValue('private');
  }
  await expect(warning).toHaveCount(0);
  await access.selectOption('read');
  await expect(warning).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-settings-members.png'), fullPage: true });
  await access.selectOption('private');
  await pageTitle(page).fill('');
  await run(page).click();
  await expect(pageTitle(page)).toBeFocused();
  await expect(page.getByText('Введите название страницы.')).toBeVisible();
  await pageTitle(page).fill('Рекап мастера · Сессия 14');
  await run(page).click();
  await expect(toast(page)).toBeVisible();
  await summary(page).click();
  await expect(pageTitle(page)).toHaveValue('Рекап мастера · Сессия 14 2');
  // A taken title written by hand is numbered as well.
  await pageTitle(page).fill('Рекап мастера · Сессия 14');
  await run(page).click();
  await expect(linked(page).getByRole('link', { name: 'Рекап мастера · Сессия 14 2' })).toBeVisible();
  await expect(linked(page).getByRole('link')).toHaveCount(3);
});

test('S11-B11 @firefox a run survives navigation and reload, keeps its first transcript and blocks only its recording', async ({
  page,
}, info) => {
  test.setTimeout(60000);
  await transcript(page);
  const other = new URL(page.url()).pathname;
  await sessionTranscript(page);
  const recording = new URL(page.url()).pathname;
  await holdTime(page);
  await startRecap(page);
  await expect(page.getByText('Готовим страницу «Рекап мастера · Сессия 14»')).toBeVisible();
  await expect(summary(page)).toHaveAttribute('aria-disabled', 'true');
  await summary(page).focus();
  await expect(page.getByRole('tooltip')).toContainText('уже готовится');
  await summary(page).press('Escape');
  await edit(page).click();
  await page.getByRole('textbox', { name: /^Реплика/ }).fill('Поздняя правка Б11.');
  await page.getByRole('button', { name: 'Сохранить', exact: true }).click();
  await expect(page.getByText('Поздняя правка Б11.')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-recap-running.png') });

  await page.goto(other + '?scenario=owner');
  await expect(summary(page)).not.toHaveAttribute('aria-disabled', 'true');
  await page.goto(recording + '?scenario=owner');
  await page.reload();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await page.goto('/w/campaign/page/world?scenario=owner');
  await expect(noteTitle(page)).toBeVisible();
  await finishRun(page);
  await toast(page).getByRole('link', { name: 'Открыть' }).click();
  await expect(noteTitle(page)).toHaveValue('Рекап мастера · Сессия 14');
  await expect(page.getByText('Поздняя правка Б11.')).toHaveCount(0);
  await page.goto(recording + '?scenario=owner');
  await expect(page.getByText('Поздняя правка Б11.')).toBeVisible();
  await expect(summary(page)).not.toHaveAttribute('aria-disabled', 'true');
});

test('S11-B12 @firefox the message reaches the starter on another page without taking focus and stays while in use', async ({
  page,
}, info) => {
  test.setTimeout(90000);
  await sessionTranscript(page);
  await holdTime(page);
  await startRecap(page);
  await page.goto('/w/campaign/page/world?scenario=owner');
  const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await body.click();
  await expect(body).toBeFocused();
  // The live region is on the page before the message.
  const region = page.getByRole('status').filter({ has: toast(page) });
  await finishRun(page);
  await expect(region).toContainText('Краткое содержание записи «Сессия 14 · аудиозапись» сохранено');
  await expect(body).toBeFocused();
  await page.screenshot({ path: info.outputPath('s11-toast.png') });
  // At least ten seconds, and longer under the pointer.
  await page.waitForTimeout(8000);
  await expect(toast(page)).toBeVisible();
  await toast(page).hover();
  await page.waitForTimeout(4000);
  await expect(toast(page)).toBeVisible();
  await page.mouse.move(5, 5);
  await expect(toast(page)).toHaveCount(0, { timeout: 13000 });
  await page.reload();
  await expect(noteTitle(page)).toBeVisible();
  await expect(toast(page)).toHaveCount(0);
});

test('S11-B12 @firefox another member gets no message, and the starter can close it by keyboard', async ({
  page,
}) => {
  await sessionTranscript(page);
  await holdTime(page);
  await startRecap(page);
  await finishRun(page);
  await page.goto('/w/campaign/page/chronicle?scenario=member');
  await expect(page.getByRole('main')).toBeVisible();
  const messages = await page.evaluate(async () => {
    const response = await fetch('/api/messages', { headers: { 'x-kms-demo-account': 'boris' } });
    return response.json();
  });
  expect(messages).toEqual({ running: false, messages: [] });
  await expect(toast(page)).toHaveCount(0);
  await page.goto('/w/campaign/page/world?scenario=owner');
  await toast(page).getByRole('button', { name: 'Закрыть сообщение' }).focus();
  await page.keyboard.press('Enter');
  await expect(toast(page)).toHaveCount(0);
});

for (const [flag, cause] of [
  ['ai-failure', 'сервис AI не ответил'],
  ['recap-save-fail', 'не удалось сохранить страницу'],
])
  test(`S11-B13 @firefox a failed run (${flag}) keeps its settings and a retry creates one page`, async ({
    page,
  }, info) => {
    await sessionTranscript(page, 'owner,' + flag);
    const recording = page.url();
    await holdTime(page);
    await startRecap(page, { title: 'Рекап Б13', preset: 'Рекап игрока' });
    await page.goto('/w/campaign/page/world?scenario=owner,' + flag);
    await expect(noteTitle(page)).toBeVisible();
    await finishRun(page);
    await expect(toast(page)).toContainText('не создано: ' + cause);
    await page.screenshot({ path: info.outputPath('s11-toast-failed.png') });
    await toast(page).getByRole('link', { name: 'К записи' }).click();
    await expect(page).toHaveURL(recording);
    await expect(toast(page)).toHaveCount(0);
    await expect(page.getByText('Страница «Рекап Б13» не создана: ' + cause).first()).toBeVisible();
    await expect(linked(page).getByRole('link')).toHaveCount(1);
    await page.screenshot({ path: info.outputPath('s11-recap-failed.png') });
    await page.getByRole('button', { name: 'Изменить настройки' }).click();
    await expect(pageTitle(page)).toHaveValue('Рекап Б13');
    await expect(preset(page)).toContainText('Рекап игрока');
    await page.getByRole('button', { name: 'Отмена' }).click();
    await page.getByRole('button', { name: 'Повторить' }).click();
    await expect(page.getByText('Готовим страницу «Рекап Б13»')).toBeVisible();
    await finishRun(page);
    await expect(linked(page).getByRole('link', { name: 'Рекап Б13' })).toHaveCount(1);
    await expect(linked(page).getByRole('link')).toHaveCount(2);
    await toast(page).getByRole('link', { name: 'Открыть' }).click();
    await expect(noteTitle(page)).toHaveValue('Рекап Б13');
    await editBody(page, 'Обычная страница, её можно править.');
  });

test('S11-B15 @firefox only the module preset for the GM asks for updates, and its links open existing pages', async ({
  page,
}, info) => {
  await sessionTranscript(page);
  const recording = page.url();
  for (const name of ['Рекап игрока', 'Краткое содержание']) {
    await createRecap(page, { preset: name });
    await expect(page.getByText('Обновите вручную')).toHaveCount(0);
    await page.goto(recording);
  }
  await createRecap(page);
  await expect(page.getByRole('heading', { name: 'Обновите вручную' })).toBeVisible();
  await page.screenshot({ path: info.outputPath('s11-recap-page.png'), fullPage: true });
  await page.getByRole('main').getByRole('link', { name: 'Илмар Ворс', exact: true }).first().click();
  await expect(page.getByText('Илмар следит за мостом через Северную переправу.')).toBeVisible();
});

// Chromium only: Firefox reports a crashed page when axe runs late in a shared instance (see isolatedTest).
test('S11-B9 S11-B12 the settings, the preset list and the message pass axe', async ({ page, axe }) => {
  await sessionTranscript(page);
  await holdTime(page);
  await summary(page).click();
  await page.getByLabel('Кто может читать').selectOption('read');
  await axe();
  await preset(page).click();
  await expect(page.getByRole('listbox')).toBeVisible();
  // The open list covers the fields below it, which is not a target size problem.
  const list = await new AxeBuilder({ page }).include('.kms-preset__popup').disableRules('target-size').analyze();
  expect(list.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await run(page).click();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await axe();
  await finishRun(page);
  await expect(toast(page)).toBeVisible();
  await axe();
});
