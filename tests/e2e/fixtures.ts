import AxeBuilder from '@axe-core/playwright';
import { test as base, expect, type Page } from '@playwright/test';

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

export { expect };
