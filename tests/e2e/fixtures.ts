import AxeBuilder from '@axe-core/playwright';
import { test as base, expect, type Page, type TestInfo } from '@playwright/test';

export const test = base.extend<{ axe: () => Promise<void> }>({
  axe: async ({ page }, use) => {
    await use(async () => {
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations).toEqual([]);
    });
  },
});

/**
 * The same test, but in Firefox each test gets its own browser instance. Playwright's Firefox
 * driver can report a page as crashed after earlier tests in the same instance opened popups or
 * second tabs of the mock-worker app (sign-in, invitation and revocation flows). Chromium is
 * unchanged.
 */
export const isolatedTest = test.extend({
  context: async (
    { context, browserName, playwright, contextOptions, baseURL, viewport, locale },
    use,
  ) => {
    if (browserName !== 'firefox') return use(context);
    const browser = await playwright.firefox.launch();
    const fresh = await browser.newContext({ ...contextOptions, baseURL, viewport, locale });
    await use(fresh);
    await browser.close();
  },
});

export async function google(page: Page, name: RegExp = /Войти через Google|Повторить вход/) {
  const button = page.getByRole('button', { name });
  const [popup] = await Promise.all([page.waitForEvent('popup'), button.click()]);
  await popup.waitForLoadState();
  return popup;
}

export async function finishGoogle(popup: Page, name: string) {
  const action = popup.getByRole('button', { name });
  await expect(action).toBeVisible();
  await Promise.all([
    popup.waitForEvent('close'),
    action.click().catch((error: unknown) => {
      // The mock sends its result and closes itself during the click.
      if (!popup.isClosed() || !(error instanceof Error) || !error.message.includes('has been closed'))
        throw error;
    }),
  ]);
}

/**
 * Saves a paired capture for comparison with a board. Captures are compared at 1440 px in
 * Chromium only; Firefox can crash on a screenshot taken before a sign-in popup.
 */
export async function capture(
  page: Page,
  info: TestInfo,
  name: string,
  options: { fullPage?: boolean } = {},
) {
  if (info.project.name !== 'chromium') return;
  await page.screenshot({ path: info.outputPath(name), animations: 'disabled', ...options });
}

export { expect };

/** The insert menu: the block is its combobox, and the query is typed in the block after the slash (ADR 0071). */
export const insertMenu = (page: Page) => page.getByRole('listbox', { name: 'Вставить блок' });

/** Type «/» and a query in the focused block, and wait for the insert menu. */
export async function slash(page: Page, query = '') {
  await page.keyboard.type('/');
  await expect(insertMenu(page)).toBeVisible();
  if (query) await page.keyboard.type(query);
}

/** Traceability metadata of a coverage handoff case (ADR 0084). */
export const caseMeta = (story: string, id: string) => ({
  annotation: [
    { type: 'story', description: story },
    { type: 'case', description: id },
  ],
});

/** Adds a nested page at the end of the open page with the slash command, and returns its link. */
export async function addNestedPage(page: Page, name: string) {
  const blocks = page.getByRole('textbox', { name: 'Заметка', exact: true });
  const last = blocks.last();
  await last.click();
  await last.press('End');
  await last.press('Enter');
  await slash(page, 'Вложенная');
  // Click the item itself: under load Enter can land before the typed filter applies.
  await insertMenu(page).getByRole('button', { name: 'Вложенная страница', exact: true }).click();
  await page.getByLabel('Название вложенной страницы').fill(name);
  await page.getByRole('button', { name: 'Создать страницу' }).click();
  const link = page.locator('.note-block').getByRole('link', { name: new RegExp(name) });
  await expect(link).toBeVisible();
  await expect(page.getByText('Сохранено', { exact: true })).toBeVisible();
  return link;
}
