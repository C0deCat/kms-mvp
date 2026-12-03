import { test, expect } from './fixtures';

test('S07-S12 records the English search copy and layout walkthrough', async ({ page }, info) => {
  await page.goto('/w/campaign/search?ws=campaign&q=short+rest&scenario=owner&lang=en');
  await expect(
    page.getByRole('searchbox', {
      name: 'Search in workspace “Пепел Вейрмута”',
    }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
  await expect(page.getByRole('option', { name: 'Most relevant first' })).toBeAttached();
  await expect(
    page
      .getByRole('article', { name: 'Отдых в пути' })
      .getByText('Found in text in another language'),
  ).toBeVisible();
  await expect(page.getByText(/Replaced in this workspace by/)).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Open in 5etools (opens in a new tab)' }),
  ).toBeVisible();
  await page.screenshot({
    path: info.outputPath('search-en.png'),
    fullPage: true,
    animations: 'disabled',
  });
  expect(
    await page
      .locator('.discovery-results')
      .evaluate((element) => element.scrollWidth <= element.clientWidth),
  ).toBe(true);
  await page.goto('/w/campaign/search?ws=campaign&q=short+rest&scenario=owner&lang=en&type=pdf');
  await expect(page.getByRole('button', { name: 'Clear filter' })).toBeVisible();
  await page.getByRole('button', { name: 'Show full text' }).click();
  await expect(page.getByRole('button', { name: 'Collapse text' })).toBeVisible();
  await page.goto('/w/campaign/search?ws=campaign&q=none&scenario=owner,no-ai&lang=en');
  await expect(
    page.getByText('Search by meaning and across languages is unavailable'),
  ).toBeVisible();
  await expect(page.getByText('No results', { exact: true })).toBeVisible();
});
