import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

const fileList = '/w/campaign/page/files?scenario=owner';
const pdf = '/w/campaign/pdf/rest?scenario=owner';
const lower = '/w/campaign/page/lower-city';
const session = '/w/campaign/page/session-14';
const hint = 'Начните писать или нажмите «/», чтобы вставить блок';
const firefox = { tag: '@firefox' };

async function expectPdf(page: Page, number: number, textLayer = true) {
  await expect(page.locator('.pdf-paper canvas')).toBeVisible();
  if (textLayer) await expect(page.locator('.pdf-text-line').first()).not.toBeEmpty();
  await expect(page.getByRole('article', { name: 'Страница ' + number + ' из 384' })).toBeVisible();
  await expect(page.getByText('Загружаем PDF…')).toHaveCount(0);
}

test('S06-B1 PDF renders from the file list and a direct link', firefox, async ({ page }) => {
  await page.goto(fileList);
  await page.getByRole('link', { name: 'PHB 2024.pdf' }).click();
  await page.locator('.kms-peek').getByRole('link', { name: 'Открыть', exact: true }).click();
  await expectPdf(page, 1);
  await page.goto(pdf + '&page=181');
  await expectPdf(page, 181);
  await expect(
    page.locator('.pdf-text-line').getByText('Short Rest', { exact: true }),
  ).toBeVisible();
});

test('S06-B1 PDF recovers after a worker that never answers', firefox, async ({ page }) => {
  await page.addInitScript(() => {
    const WorkerConstructor = window.Worker;
    let firstPdf = true;
    window.Worker = class extends WorkerConstructor {
      constructor(url: string | URL, options?: WorkerOptions) {
        if (firstPdf && /pdf\.worker/.test(String(url))) {
          firstPdf = false;
          const idle = URL.createObjectURL(new Blob(['export {};'], { type: 'text/javascript' }));
          super(idle, options);
          const terminate = this.terminate.bind(this);
          this.terminate = () => {
            document.documentElement.dataset.idlePdfWorkerTerminated = 'true';
            URL.revokeObjectURL(idle);
            terminate();
          };
        } else super(url, options);
      }
    };
  });
  await page.goto(pdf + '&page=1');
  await expect(page.getByText('Загружаем PDF…')).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('Не удалось загрузить файл', {
    timeout: 12_000,
  });
  await expect(page.locator('html')).toHaveAttribute('data-idle-pdf-worker-terminated', 'true');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expectPdf(page, 1);
});

async function dragRegion(page: Page, dx: number, cancel = false) {
  const region = page.getByRole('button', { name: 'Выбор области на странице' });
  const rect = (await region.boundingBox())!;
  const measure = () =>
    page.locator('.pdf-paper').evaluate((node) => ({
      width: Math.round(node.getBoundingClientRect().width),
      pageScroll: window.scrollY,
      canvasScroll: node.parentElement?.scrollTop,
    }));
  const before = await measure();
  await page.mouse.move(rect.x + 32, rect.y + 32);
  await page.mouse.down();
  for (const step of [0.25, 0.5, 1]) {
    await page.mouse.move(rect.x + 32 + dx * step, rect.y + 32 + 90 * step);
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    expect(await measure()).toEqual(before);
  }
  if (cancel) await page.keyboard.press('Escape');
  await page.mouse.up();
}

test(
  'S06-B3 S06-B5 S06-B10 first and replacement drags keep the page still',
  firefox,
  async ({ page }, info) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(pdf + '&page=181');
    await expectPdf(page, 181);
    await page.getByRole('button', { name: 'Оглавление', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Закрепить оглавление' }).click();
    await expect(page.locator('.kms-pdf__side').getByRole('tree')).toBeVisible();
    await page.getByRole('button', { name: 'Выделить область' }).click();
    await dragRegion(page, 135);
    const selected = page.getByRole('heading', { name: 'Выделенная область' });
    const box = page.locator('.pdf-region-box');
    await expect(selected).toBeVisible();
    await expect(page.locator('.kms-pdf__contents--overlay').getByRole('tree')).toBeVisible();
    await expect
      .poll(async () => {
        const paper = await page.locator('.pdf-paper').boundingBox();
        const viewport = await page.locator('.pdf-viewport').boundingBox();
        return Math.abs(paper!.width - viewport!.width);
      })
      .toBeLessThan(1);
    const original = await box.getAttribute('style');
    await dragRegion(page, 100, true);
    await expect(selected).toBeVisible();
    await expect(box).toHaveAttribute('style', original!);
    await dragRegion(page, 100);
    await expect(selected).toBeVisible();
    await expect(box).not.toHaveAttribute('style', original!);
    await page.screenshot({ path: info.outputPath('pdf-region-replaced.png') });

    const region = page.getByRole('button', { name: 'Выбор области на странице' });
    await region.press('Enter');
    await region.press('ArrowRight');
    await page.getByRole('button', { name: 'Снять выделение' }).click();
    await expect(selected).toHaveCount(0);
    await region.press('Enter');
    await expect(selected).toHaveCount(0);
    await region.press('ArrowRight');
    await page.getByRole('button', { name: 'Выделить текст' }).click();
    await page.getByRole('button', { name: 'Выделить область' }).click();
    await region.press('Enter');
    await expect(selected).toHaveCount(0);
  },
);

test(
  'S06-B3 S06-B5 keyboard cancel restores selection and citation reopens it',
  firefox,
  async ({ page, context, browserName }) => {
    if (browserName === 'chromium')
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(() => {
      const write = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = async (value) => {
        await write(value);
        sessionStorage.setItem('verified-pdf-copy', value);
      };
    });
    await page.goto(pdf + '&page=181');
    await expectPdf(page, 181);
    await page.getByRole('button', { name: 'Выделить область' }).click();
    const region = page.getByRole('button', { name: 'Выбор области на странице' });
    for (const key of ['Enter', 'ArrowRight', 'ArrowDown', 'Enter']) await region.press(key);
    const original = await page.locator('.pdf-region-box').getAttribute('style');
    for (const key of ['Enter', 'ArrowRight', 'Escape']) await region.press(key);
    await expect(page.locator('.pdf-region-box')).toHaveAttribute('style', original!);
    await page.getByRole('button', { name: 'Копировать ссылку на фрагмент' }).click();
    await expect(page.getByText('Ссылка на фрагмент скопирована')).toBeVisible();
    const href = await page.evaluate(() => sessionStorage.getItem('verified-pdf-copy'));
    expect(href).toContain('region=');
    await page.goto(lower + '?scenario=owner');
    const note = page.getByRole('textbox', { name: 'Заметка', exact: true }).first();
    await note.press('Control+v');
    await expect(page.getByRole('link', { name: 'Открыть в источнике' })).toBeVisible();
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.reload();
    await page.getByRole('link', { name: 'Открыть в источнике' }).click();
    await expect(page).toHaveURL(/region=/);
    await expectPdf(page, 181, false);
    await expect(page.locator('.pdf-region-box')).toHaveAttribute('style', original!);
  },
);

for (const kind of ['attachment', 'quote', 'card', 'view'] as const) {
  test('S03-S2 S03-S12 continue editing after a final ' + kind, firefox, async ({ page }, info) => {
    const target = kind === 'card' || kind === 'view' ? session : lower;
    await page.goto(target + '?scenario=owner');
    const body = page.getByRole('group', { name: 'Содержимое страницы' });
    const finalText = body.getByRole('textbox', { name: 'Заметка', exact: true }).last();
    await expect(finalText).toBeVisible();
    if (kind === 'attachment') {
      await page.getByLabel('Выбрать файл').setInputFiles({
        name: 'port.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('порт'),
      });
      await expect(body.getByRole('button', { name: 'port.txt' })).toBeVisible();
    } else {
      await finalText.press('Control+Home');
      await finalText.press('/');
      const picker = page.getByRole('combobox', { name: 'Тип блока' });
      await picker.fill(
        { quote: 'Цитата', card: 'Карточка записи', view: 'Связанное представление' }[kind],
      );
      await picker.press('Enter');
      if (kind === 'quote') {
        await page
          .getByLabel('Ссылка на фрагмент PDF или статью справочника')
          .fill(new URL(pdf + '&page=181&mark=Short+Rest', page.url()).href);
        await page.getByRole('button', { name: 'Вставить цитату' }).click();
        await expect(body.locator('blockquote')).toContainText('Short Rest');
      } else if (kind === 'card') {
        const record = page.getByRole('combobox', { name: 'Найти запись' });
        await record.fill('Мара');
        await record.press('Enter');
        await expect(
          body.locator('.kms-record').getByRole('link', { name: 'Мара Вест' }),
        ).toBeVisible();
      } else {
        await page.getByRole('button', { name: 'Применить', exact: true }).click();
        await expect(body.getByRole('region', { name: 'НПС', exact: true })).toHaveCount(2);
      }
    }
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    const tail = body.locator('[data-note-tail]').getByRole('textbox');
    await expect(tail).toHaveAttribute('aria-placeholder', hint);
    await expect(body.locator('.note-block').last()).toHaveAttribute('data-note-tail');
    if (kind === 'quote' || kind === 'attachment') {
      await expect(body.locator('[aria-placeholder="' + hint + '"]')).toHaveCount(1);
      await tail.focus();
    }
    if (kind === 'view') {
      const previous = body
        .locator('.note-block:not([data-note-tail])')
        .getByRole('textbox')
        .last();
      await previous.press('End');
      await previous.press('ArrowDown');
      await expect(tail).toBeFocused();
    }
    if (kind === 'quote' || kind === 'attachment' || kind === 'view') {
      await page.screenshot({ path: info.outputPath('page-after-' + kind + '.png') });
    }
    await tail.press('/');
    await expect(page.getByRole('combobox', { name: 'Тип блока' })).toBeFocused();
    await page.getByRole('combobox', { name: 'Тип блока' }).fill('Текст');
    await page.getByRole('combobox', { name: 'Тип блока' }).press('Enter');
    await expect(tail).toBeFocused();
    await page.keyboard.insertText('Продолжение после блока');
    await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
    await page.reload();
    await expect(
      body.getByRole('textbox', { name: 'Заметка' }).filter({ hasText: 'Продолжение после блока' }),
    ).toHaveCount(1);
    await expect(body.locator('[data-note-tail]')).toHaveCount(1);
    await page.goto(target + '?scenario=member');
    await expect(page.getByText('Продолжение после блока', { exact: true })).toBeVisible();
    await expect(body.getByRole('textbox')).toHaveCount(0);
  });
}

test(
  'S03-S12 opening an empty note uses one editable block without saving',
  firefox,
  async ({ page }) => {
    let writes = 0;
    page.on('request', (request) => {
      if (request.method() === 'PUT' && new URL(request.url()).pathname.endsWith(lower)) writes++;
    });
    await page.goto(lower + '?scenario=owner');
    const body = page.getByRole('group', { name: 'Содержимое страницы' });
    await expect(body.getByRole('textbox')).toHaveCount(1);
    await expect(body.locator('[data-note-tail="existing"]').getByRole('textbox')).toHaveAttribute(
      'aria-placeholder',
      hint,
    );
    await page.reload();
    await expect(body.getByRole('textbox')).toHaveCount(1);
    expect(writes).toBe(0);
  },
);
