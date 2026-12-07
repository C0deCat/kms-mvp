import { expect, test } from './fixtures';

test('F-59 @firefox the workspace sidebar has one footer with one divider', async ({ page }) => {
  await page.goto('/w/campaign?scenario=owner');
  const settings = page.getByRole('button', { name: 'Настройки пространства' });
  await expect(settings).toBeVisible();
  const footers = page.locator('.kms-sidebar__footer');
  await expect(footers).toHaveCount(1);
  await expect(footers.locator('.kms-sidebar__footer')).toHaveCount(0);
  await expect(footers).toHaveCSS('border-top-width', '1px');
  expect(
    await settings.evaluate((button) =>
      button.parentElement?.classList.contains('kms-sidebar__footer'),
    ),
  ).toBe(true);
});
