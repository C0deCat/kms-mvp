import { expect, test } from './fixtures';
import { documentFile, fileRow, filesPath, openFiles, upload } from './phase-6-fixtures';

test.use({ viewport: { width: 1440, height: 1000 } });

test('S05-S1 @firefox library validates files before queuing and resumes an offline upload on reconnect', async ({
  page,
  context,
}) => {
  await openFiles(page);
  await upload(page, { ...documentFile, name: 'unsupported.exe' });
  await expect(page.getByRole('alert')).toContainText('Этот формат файла не поддерживается');
  await expect(fileRow(page, 'unsupported.exe')).toHaveCount(0);
  await context.setOffline(true);
  await upload(page);
  await expect(page.getByText('Загружается… 20%')).toBeVisible();
  await context.setOffline(false);
  await expect(fileRow(page)).toBeVisible();
  await expect(page.locator('.kms-uploads__summary')).toContainText('1 загружен');
});

test('S05-S2 @firefox OCR progresses without AI and exposes recognized pages in workspace search', async ({
  page,
}, info) => {
  await openFiles(page, 'owner,no-ai');
  await upload(page);
  await fileRow(page).click();
  await expect(page.getByText(/Распознано страниц: \d из 3/)).toBeVisible();
  await page.screenshot({ path: info.outputPath('s05-ocr-progress.png') });
  await expect(page.getByText('Распознано страниц: 3 из 3')).toBeVisible({ timeout: 9000 });
  await page.goto(
    '/w/campaign/search?ws=campaign&q=' +
      encodeURIComponent('Архив Северной переправы') +
      '&scenario=owner,no-ai',
  );
  await expect(page.getByText(documentFile.name, { exact: true }).first()).toBeVisible();
});

test('S05-S3 @firefox private files and empty folders leave no rows or navigation for readers', async ({
  page,
}) => {
  await openFiles(page);
  await page.getByRole('button', { name: 'Новая папка' }).click();
  await page.getByRole('textbox', { name: 'Название папки' }).fill('Архив мастера');
  await page.getByRole('button', { name: 'Создать папку' }).click();
  await page.getByRole('link', { name: /^Архив мастера/ }).click();
  await page.getByRole('button', { name: 'Доступ к папке' }).click();
  await page.getByLabel('Кто может открыть файлы в папке').selectOption('private');
  await expect(page.getByText('Доступ изменён')).toBeVisible();
  await upload(page);
  await expect(fileRow(page)).toBeVisible();
  await openFiles(page, 'member');
  await expect(page.getByRole('heading', { name: 'Все файлы' })).toBeVisible();
  await expect(page.getByText('Архив мастера')).toHaveCount(0);
  await expect(fileRow(page)).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Все файлы 1' })).toBeVisible();
});

test('S05-S4 @firefox arrows navigate rows and opening or closing the file panel restores focus', async ({
  page,
}, info) => {
  await openFiles(page);
  const names = page.locator('.kms-files__name');
  await expect(names).toHaveCount(2);
  await names.first().focus();
  await names.first().press('ArrowDown');
  await expect(names.last()).toBeFocused();
  await names.last().press('Enter');
  const heading = page.locator('.kms-peek__title');
  await expect(heading).toBeFocused();
  await page.screenshot({ path: info.outputPath('s05-file-peek.png') });
  await heading.press('Escape');
  await expect(names.last()).toBeFocused();
  await names.last().click();
  await page.getByRole('button', { name: 'Закрыть панель файла' }).click();
  await expect(names.last()).toBeFocused();
});

test('S05-S5 @firefox linking a file from the library focuses the picker, filters and announces the page', async ({
  page,
}) => {
  await openFiles(page);
  await upload(page);
  await fileRow(page).click();
  await page.getByRole('button', { name: 'Привязать к странице' }).click();
  const picker = page.getByRole('combobox', { name: 'Привязать к странице' });
  await expect(picker).toBeFocused();
  await picker.fill('Затопленный архив');
  await expect(page.getByRole('option')).toHaveCount(1);
  await picker.press('Enter');
  await expect(page.getByText(/Файл привязан к странице/)).toBeVisible();
  await expect(
    page.locator('.kms-peek').getByRole('link', { name: /Затопленный архив/ }),
  ).toBeVisible();
});

test('S05-S6 @firefox file overrides survive folder changes and can return to inherited access', async ({
  page,
}) => {
  await page.goto('/w/campaign/page/rules-files?scenario=owner');
  await upload(page);
  await fileRow(page).click();
  await page.getByRole('button', { name: 'Изменить доступ' }).click();
  await page.getByLabel('Кто может открыть файл').selectOption('private');
  await expect(page.getByText('Доступ изменён')).toBeVisible();
  await page.getByRole('button', { name: 'Доступ к папке' }).click();
  await expect(page.getByText('Свой доступ сохранят 3 файлов.')).toBeVisible();
  await page.getByLabel('Кто может открыть файлы в папке').selectOption('private');
  await expect(page.getByRole('heading', { name: 'Доступ к папке' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Доступ к папке' }).click();
  await page.getByLabel('Кто может открыть файлы в папке').selectOption('read');
  await expect(page.getByRole('heading', { name: 'Доступ к папке' })).toHaveCount(0);
  const selected = await fileRow(page).getAttribute('href');
  await page.goto(filesPath + '?scenario=member');
  await expect(page.getByRole('heading', { name: 'Все файлы' })).toBeVisible();
  await expect(fileRow(page)).toHaveCount(0);
  await page.goto(selected!);
  await page.getByRole('button', { name: 'Изменить доступ' }).click();
  await page.getByRole('button', { name: 'Вернуть доступ папки' }).click();
  await expect(page.getByText('Доступ изменён')).toBeVisible();
  await page.goto(filesPath + '?scenario=member');
  await expect(fileRow(page)).toBeVisible();
});

test('S05-S2 @firefox an OCR failure identifies the protected page and accepts a replacement', async ({
  page,
}) => {
  await openFiles(page, 'owner,ocr-fail');
  await upload(page);
  await fileRow(page).click();
  await expect(page.getByText('Следующая страница защищена паролем.')).toBeVisible();
  await page.getByLabel('Выбрать файл на замену').setInputFiles(documentFile);
  await expect(page.getByText('Файл заменён. Распознаём текст.')).toBeVisible();
  await expect(page.getByText('Распознано страниц: 3 из 3')).toBeVisible({ timeout: 9000 });
});
