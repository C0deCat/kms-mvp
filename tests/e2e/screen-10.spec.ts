import { caseMeta, expect, test } from './fixtures';
import {
  audioFile,
  finishAudio,
  openAudioDialog,
  openFiles,
  pairHelper,
  sessionPath,
  startAudio,
  upload,
} from './phase-6-fixtures';

test.use({ viewport: { width: 1440, height: 960 } });

test('S08-B4 @firefox the Session recording placeholder cancels with focus and resolves to a file', async ({
  page,
}, info) => {
  await page.goto(sessionPath + '?scenario=owner');
  const link = page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ });
  await link.press('Enter');
  const dialog = page.getByRole('heading', {
    name: 'Создать аудиозапись «Сессия 14 · аудиозапись»',
  });
  await expect(dialog).toBeVisible();
  await page.screenshot({ path: info.outputPath('s08-recording-link.png') });
  await page.getByRole('button', { name: 'Отмена', exact: true }).click();
  await expect(link).toBeFocused();
  await link.click();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await startAudio(page);
  await expect(
    page.getByRole('heading', { name: 'Сессия 14 · аудиозапись', exact: true }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Сессия 14 · Затопленный архив' }).last().click();
  await expect(
    page.locator('.note-block').getByRole('link', { name: 'Сессия 14 · аудиозапись' }),
  ).toHaveAttribute('href', /\/file\//);
});

test('S10-B1 @firefox the same recording name offers to link the existing file', async ({
  page,
}) => {
  await openFiles(page);
  await upload(page, { ...audioFile, name: 'Сессия 14 · аудиозапись.wav' });
  await startAudio(page);
  const existing = new URL(page.url()).pathname;
  await page.goto(sessionPath + '?scenario=owner');
  await page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ }).click();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await page.getByRole('button', { name: 'Создать и распознать' }).click();
  await page.getByRole('button', { name: 'Привязать существующий файл' }).click();
  await expect(page).toHaveURL(new RegExp(existing));
  await expect(
    page.getByRole('link', { name: 'Сессия 14 · Затопленный архив' }).last(),
  ).toBeVisible();
});

test('S10-S1 @firefox route availability follows detected helper and AI access', async ({
  page,
}, info) => {
  await openAudioDialog(page, 'owner,no-ai');
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeDisabled();
  await expect(page.getByRole('radio', { name: 'На этом компьютере' })).toBeDisabled();
  await pairHelper(page);
  await expect(page.getByRole('radio', { name: 'На этом компьютере' })).toBeChecked();
  await expect(page.getByText(/table\.wav · /)).toBeVisible();
  await expect(page.getByText('Файл не выбран')).toHaveCount(0);
  await page.screenshot({ path: info.outputPath('s10-local-route.png') });
  await page.getByRole('button', { name: 'Настроить доступ к AI' }).click();
  await page.getByLabel('Ключ API').fill('sk-demo-key-77AB');
  await page.getByRole('button', { name: 'Проверить подключение' }).click();
  await expect(page.getByText('ключ •••• 77AB')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('radio', { name: 'На сервере KMS' })).toBeEnabled();
});

test('S10-S2 @firefox issuing a new code invalidates the previous code and case and dash are accepted', async ({
  page,
}) => {
  await openAudioDialog(page);
  await page.getByRole('button', { name: 'Подключить помощник' }).click();
  const code = page.locator('.kms-pairing__code');
  await expect(code).toHaveText(/[A-HJ-NP-Z2-9]{3}-[A-HJ-NP-Z2-9]{3}/);
  const previous = await code.innerText();
  await page.getByRole('button', { name: 'Новый код' }).click();
  await expect(code).not.toHaveText(previous);
  await page.getByText('Помощник в прототипе', { exact: true }).click();
  const input = page.getByRole('textbox', { name: 'Код в помощнике' });
  await input.fill(previous);
  await page.getByRole('button', { name: 'Подключить', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Код не подошёл');
  await input.fill((await code.innerText()).toLowerCase());
  await page.getByRole('button', { name: 'Подключить', exact: true }).click();
  await expect(page.getByText('Помощник подключён:', { exact: false })).toBeVisible();
});

test('S10-S3 @firefox expiry moves focus to the replacement code action', async ({ page }) => {
  await openAudioDialog(page);
  await page.getByRole('button', { name: 'Подключить помощник' }).click();
  await expect(page.locator('.kms-pairing__code')).toHaveText(/[A-Z2-9]{3}-[A-Z2-9]{3}/);
  await page.clock.setSystemTime(new Date(Date.now() + 16 * 60_000));
  await expect(page.getByText(/Код истёк. Получите новый/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Новый код' })).toBeFocused();
  await page.getByRole('button', { name: 'Новый код' }).click();
  await expect(page.getByRole('button', { name: 'Скопировать' })).toBeVisible();
});

test('S10-S4 @firefox processing is visible and continues after closing its tab', async ({
  page,
  context,
}, info) => {
  await openAudioDialog(page);
  await startAudio(page);
  await expect(page.getByRole('progressbar')).toBeVisible();
  await page.screenshot({ path: info.outputPath('s10-job-progress.png') });
  const url = page.url();
  await page.close();
  const next = await context.newPage();
  await next.bringToFront();
  await next.goto(url);
  await next.clock.setSystemTime(new Date(Date.now() + 20_000));
  await expect(next.getByRole('table', { name: 'Транскрипт' })).toBeVisible({ timeout: 12000 });
});

test('S10-S5 @firefox cancellation confirms and discards the transcript, with a way back to the job', async ({
  page,
}) => {
  await openAudioDialog(page);
  await startAudio(page);
  await page.getByRole('button', { name: 'Отменить распознавание' }).click();
  await expect(page.getByRole('heading', { name: 'Отменить распознавание?' })).toBeVisible();
  await page.getByRole('button', { name: 'Назад', exact: true }).click();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await page.getByRole('button', { name: 'Отменить распознавание' }).click();
  await page.getByRole('button', { name: 'Подтвердить' }).click();
  await expect(page.getByText('Распознавание отменено')).toBeVisible();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toHaveCount(0);
});

test('S10-S6 @firefox the processing member and owner can read a private transcript', async ({
  page,
}) => {
  await openAudioDialog(page, 'member');
  await startAudio(page);
  await finishAudio(page);
  await expect(page.getByText(/Транскрипт видят Борис Ким и владелец/)).toBeVisible();
  const url = new URL(page.url());
  await page.goto(url.pathname + '?scenario=owner');
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
  await page.goto(url.pathname + '?scenario=reader');
  await expect(page.getByText('Файл недоступен')).toBeVisible();
});

test('S10-S7 @firefox a server failure stays visible until explicit retry', async ({ page }) => {
  await openAudioDialog(page, 'owner,recognition-fail');
  await startAudio(page);
  await page.clock.setSystemTime(new Date(Date.now() + 4500));
  await expect(page.getByText('Сервис распознавания недоступен')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Сервис распознавания недоступен')).toBeVisible();
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await finishAudio(page);
});

test('S10-S7 @firefox the paired local helper pauses and resumes the same job', async ({
  page,
}) => {
  await openAudioDialog(page);
  await pairHelper(page);
  await startAudio(page, 'local');
  await page.getByRole('button', { name: 'Остановить помощник' }).click();
  await expect(page.getByText('Помощник не запущен', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Запустить помощник' }).click();
  await expect(page.getByRole('button', { name: 'Остановить помощник' })).toBeVisible();
  await expect(page.getByText('Помощник не запущен', { exact: true })).toHaveCount(0);
  await finishAudio(page);
  await expect(page.getByRole('button', { name: /Слушать с/ })).toHaveCount(0);
});

test('S10-S5 @firefox disconnecting during a local job requires confirmation and reports the reason', async ({
  page,
}) => {
  await openAudioDialog(page);
  await pairHelper(page);
  await startAudio(page, 'local');
  await page.getByRole('button', { name: 'Отключить помощник' }).click();
  await expect(page.getByRole('heading', { name: 'Отключить помощник?' })).toBeVisible();
  await page.getByRole('button', { name: 'Подтвердить' }).click();
  await expect(page.getByText('Помощник отключён')).toBeVisible();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Распознать на сервере' }).click();
  const submit = page.getByRole('button', { name: 'Загрузить и распознать' });
  await expect(submit).toBeDisabled();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await submit.click();
  await expect(page.getByText('На сервере KMS', { exact: true })).toBeVisible();
});

test('S08-B4 @firefox F-53 uses the note file picker for authorized PDFs and the same block after recording resolution', async ({
  page,
}) => {
  await page.goto(sessionPath + '?scenario=owner');
  await page.getByRole('link', { name: /Сессия 14 · аудиозапись.*ещё не создана/ }).click();
  await page.locator('dialog[open] input[type=file]').setInputFiles(audioFile);
  await startAudio(page);
  const recording = new URL(page.url()).pathname;
  await page.goto('/w/campaign/page/world?scenario=owner');
  const note = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
  await note.press('Home');
  await note.press('/');
  await page.getByRole('option', { name: /Ссылка на файл/ }).click();
  let picker = page.getByRole('combobox', { name: 'Файлы пространства' });
  await picker.fill('PHB 2024');
  await picker.press('Enter');
  await expect(page.getByRole('link', { name: 'PHB 2024.pdf' })).toHaveAttribute(
    'href',
    /\/pdf\/rest/,
  );
  await note.press('Home');
  await note.press('/');
  await page.getByRole('option', { name: /Ссылка на файл/ }).click();
  picker = page.getByRole('combobox', { name: 'Файлы пространства' });
  await picker.fill('Сессия 14 · аудиозапись');
  await picker.press('Enter');
  await expect(
    page.getByRole('link', { name: 'Сессия 14 · аудиозапись', exact: true }),
  ).toHaveAttribute('href', new RegExp(recording));
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  await page.goto('/w/campaign/page/world?scenario=member');
  await expect(page.getByRole('heading', { name: 'Мир Вейрмута' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Сессия 14 · аудиозапись', exact: true }),
  ).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'PHB 2024.pdf' })).toHaveCount(0);
});

test('S10-S2 @firefox the helper locks the code field for a minute after five wrong attempts', async ({
  page,
}) => {
  await openAudioDialog(page);
  await page.getByRole('button', { name: 'Подключить помощник' }).click();
  await expect(page.locator('.kms-pairing__code')).toHaveText(/[A-Z2-9]{3}-[A-Z2-9]{3}/);
  const valid = await page.locator('.kms-pairing__code').innerText();
  await page.getByText('Помощник в прототипе', { exact: true }).click();
  const input = page.getByRole('textbox', { name: 'Код в помощнике' });
  const confirm = page.getByRole('button', { name: 'Подключить', exact: true });
  await input.fill('000-000');
  for (let attempt = 1; attempt <= 5; attempt++) {
    const response = page.waitForResponse(
      (res) => res.url().endsWith('/api/helper') && res.request().method() === 'POST',
    );
    await confirm.click();
    expect((await response).status()).toBe(attempt < 5 ? 400 : 429);
  }
  await expect(page.getByRole('alert')).toContainText('Подождите минуту');
  await input.fill(valid);
  const blocked = page.waitForResponse(
    (res) => res.url().endsWith('/api/helper') && res.request().method() === 'POST',
  );
  await confirm.click();
  expect((await blocked).status()).toBe(429);
  await expect(page.getByRole('alert')).toContainText('Подождите минуту');
  await page.clock.setSystemTime(new Date(Date.now() + 62_000));
  await confirm.click();
  await expect(page.getByText('Помощник подключён:', { exact: false })).toBeVisible();
});

test('S10-S4 @firefox recording progress reaches the transfer step and continues after leaving the page', async ({
  page,
}, info) => {
  await openAudioDialog(page);
  // The job starts after this moment, so its elapsed time never exceeds the offsets below (F-57).
  const start = await page.evaluate(() => Date.now());
  await startAudio(page);
  await expect(page.getByRole('progressbar')).toBeVisible();
  const recording = page.url();
  await page.clock.setSystemTime(new Date(start + 2400));
  await expect(page.getByText(/Распознаём речь · (2\d|30)%/)).toBeVisible();
  // The transfer step lasts from 88 % to 100 % of the job. Step towards it in smaller jumps than
  // that window, so a slow start of the job cannot skip it.
  const transfer = page.getByText('Сохраняем транскрипт в KMS');
  for (let offset = 7100; offset < 9500 && !(await transfer.isVisible()); offset += 300) {
    await page.clock.setSystemTime(new Date(start + offset));
    await transfer.waitFor({ timeout: 1500 }).catch(() => undefined);
  }
  await expect(transfer).toBeVisible();
  await page.screenshot({ path: info.outputPath('s10-transferring-transcript.png') });
  await openFiles(page);
  await page.goto(recording);
  await expect(page.getByText('Транскрипт готов', { exact: true })).toBeAttached();
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
});

test(
  'S10-S1 B-22-01 @firefox cancelling the route choice and taking the other route leaves one active job and no abandoned one',
  caseMeta('US-22', 'B-22-01'),
  async ({ page }) => {
    const rows = () => page.getByRole('table').getByRole('row').filter({ hasText: 'table' });
    await openAudioDialog(page);
    await page.getByRole('radio', { name: 'На сервере KMS' }).check();
    await page.getByRole('button', { name: 'Отмена', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Загрузить аудиозапись' })).toHaveCount(0);
    await page.reload();
    await expect(page.getByRole('table')).toBeVisible();
    await expect(rows()).toHaveCount(0);

    // The same recording again, on the other route.
    await upload(page, audioFile);
    await expect(page.getByRole('heading', { name: 'Загрузить аудиозапись' })).toBeVisible();
    await pairHelper(page);
    await expect(page.getByRole('radio', { name: 'На этом компьютере' })).toBeChecked();
    await startAudio(page, 'local');
    await expect(page.getByRole('progressbar')).toBeVisible();
    await openFiles(page);
    await expect(rows()).toHaveCount(1);
    await expect(rows()).toContainText(/Распознаётся на ПК/);
    await expect(page.getByRole('table')).not.toContainText(/Распознаётся на сервере/);
  },
);

test(
  'S10-S7 B-23-01 @firefox a recognition failure keeps its reason after reload, and one retry gives one completed transcript',
  caseMeta('US-23', 'B-23-01'),
  async ({ page }) => {
    await openAudioDialog(page, 'owner,recognition-fail');
    await startAudio(page);
    const recording = page.url();
    await page.clock.setSystemTime(new Date(Date.now() + 4500));
    await expect(page.getByText('Сервис распознавания недоступен')).toBeVisible();
    await page.reload();
    await expect(page.getByText('Сервис распознавания недоступен')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Повторить' })).toHaveCount(1);
    await page.getByRole('button', { name: 'Повторить' }).click();
    await expect(page.getByRole('button', { name: 'Повторить' })).toHaveCount(0);
    await finishAudio(page);
    await page.reload();
    await expect(page.getByRole('table', { name: 'Транскрипт' })).toHaveCount(1);
    await expect(page.getByText('Сервис распознавания недоступен')).toHaveCount(0);
    await openFiles(page, 'owner');
    const rows = page.getByRole('table').getByRole('row').filter({ hasText: 'table' });
    await expect(rows).toHaveCount(1);
    await expect(rows).toContainText('Транскрипт готов');
    const id = new URL(recording).pathname.split('/').pop()!;
    await rows.getByRole('link').first().click();
    await expect(page.locator('.kms-peek')).toBeVisible();
    await expect(page.locator('.kms-peek').getByRole('link', { name: 'Открыть' })).toHaveAttribute('href', new RegExp('/file/' + id));
  },
);
