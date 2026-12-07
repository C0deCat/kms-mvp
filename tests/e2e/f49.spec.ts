import { capture, expect, test } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

test('F-49 @firefox the backlinks heading keeps the Catalog size, count and spacing', async ({
  page,
}, info) => {
  await page.goto('/w/campaign/page/world?scenario=owner');
  const heading = page.getByRole('heading', { name: /Ссылаются на эту страницу/ });
  await expect(heading).toBeVisible();
  const style = await heading.evaluate((node) => {
    const computed = getComputedStyle(node);
    return { size: computed.fontSize, weight: computed.fontWeight, family: computed.fontFamily };
  });
  expect(style.size).toBe('14px');
  expect(style.weight).toBe('600');
  expect(style.family).not.toContain('Serif');
  await heading.scrollIntoViewIfNeeded();
  await capture(page, info, 'f49-backlinks.png');
});

test('F-49 @firefox the backlinks heading in the record peek keeps the Catalog size', async ({
  page,
}) => {
  await page.goto('/w/campaign/page/npc?scenario=owner');
  await page.getByRole('link', { name: 'Открыть «Илмар Ворс»', exact: true }).click();
  const heading = page.getByRole('heading', { name: /Ссылаются на эту страницу/ });
  await expect(heading).toBeVisible();
  expect(await heading.evaluate((node) => getComputedStyle(node).fontSize)).toBe('14px');
  expect(await heading.evaluate((node) => getComputedStyle(node).fontFamily)).not.toContain(
    'Serif',
  );
});
