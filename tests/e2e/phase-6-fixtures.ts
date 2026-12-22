import type { Page } from '@playwright/test';
import { expect } from './fixtures';

export const filesPath = '/w/campaign/page/files';
export const sessionPath = '/w/campaign/page/session-14';
const pcmBytes = 8000 * 2 * 15;
const wave = Buffer.alloc(44 + pcmBytes);
wave.write('RIFF', 0);
wave.writeUInt32LE(36 + pcmBytes, 4);
wave.write('WAVEfmt ', 8);
wave.writeUInt32LE(16, 16);
wave.writeUInt16LE(1, 20);
wave.writeUInt16LE(1, 22);
wave.writeUInt32LE(8000, 24);
wave.writeUInt32LE(16000, 28);
wave.writeUInt16LE(2, 32);
wave.writeUInt16LE(16, 34);
wave.write('data', 36);
wave.writeUInt32LE(pcmBytes, 40);
export const audioFile = { name: 'table.wav', mimeType: 'audio/wav', buffer: wave };
export const documentFile = {
  name: 'Скан экспедиции.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from('%PDF-1.4 prototype fixture'),
};

export function openFiles(page: Page, scenario = 'owner') {
  return page.goto(filesPath + '?scenario=' + scenario);
}
export function upload(page: Page, file = documentFile) {
  return page.getByLabel('Выбрать файлы для загрузки').setInputFiles(file);
}
export function fileRow(page: Page, name = documentFile.name) {
  return page
    .getByRole('table')
    .getByRole('link', { name: new RegExp(name.replace('.', '\\.')) })
    .first();
}
export async function openAudioDialog(page: Page, scenario = 'owner') {
  await openFiles(page, scenario);
  await upload(page, audioFile);
  await expect(page.getByRole('heading', { name: 'Загрузить аудиозапись' })).toBeVisible();
}
export async function startAudio(page: Page, route: 'server' | 'local' = 'server') {
  await page
    .getByRole('radio', { name: route === 'local' ? 'На этом компьютере' : 'На сервере KMS' })
    .check();
  await page.getByRole('button', { name: 'Создать и распознать' }).click();
  await page.waitForURL(/\/file\//);
}
export async function finishAudio(page: Page) {
  // From the page's own time, so a second recording in one test finishes as well.
  await page.clock.setSystemTime(new Date((await page.evaluate(() => Date.now())) + 18_000));
  await expect(page.getByRole('table', { name: 'Транскрипт' })).toBeVisible();
}
export async function pairHelper(page: Page) {
  await page.getByRole('button', { name: 'Подключить помощник' }).click();
  const code = page.locator('.kms-pairing__code');
  await expect(code).toHaveText(/[A-Z2-9]{3}-[A-Z2-9]{3}/);
  await page.getByText('Помощник в прототипе', { exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Код в помощнике' })
    .fill((await code.innerText()).toLowerCase());
  await page.getByRole('button', { name: 'Подключить', exact: true }).click();
  await expect(page.getByText('Помощник подключён:', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Готово', exact: true }).click();
}
