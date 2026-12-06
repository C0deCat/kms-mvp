import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';
import {
  audioFile,
  finishAudio,
  openAudioDialog,
  pairHelper,
  sessionPath,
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
