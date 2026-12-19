import { expect, test, type Page } from '@playwright/test';
const home = '/w/campaign?scenario=';
const btn = (p: Page, name: string) => p.getByRole('button', { name, exact: true });
const adjust = (p: Page) => btn(p, 'Настроить').click();
const size = (p: Page) => btn(p, 'Действия с виджетом «Ближайшая сессия»');
async function choose(p: Page, name: string) {
  await size(p).click();
  await p.getByRole('menu').getByText(name, { exact: true }).click();
}
const grid = (p: Page) => p.locator('.widget-grid');
const width = (p: Page) =>
  grid(p).evaluate(
    (el) => el.firstElementChild!.getBoundingClientRect().width / el.getBoundingClientRect().width,
  );
const meta = (description: string) => ({
  annotation: [
    { type: 'case', description },
    { type: 'story', description: 'US-57' },
  ],
});
const publish = 'Установить как главную по умолчанию';
const reset = 'Вернуть главную по умолчанию';
test(
  'S01-B4 C-57-01 @firefox cancel preserves draft and confirm saves immediately',
  meta('C-57-01'),
  async ({ page, context }) => {
    await page.goto(home + 'owner');
    await adjust(page);
    await size(page).click();
    await page.screenshot({ path: test.info().outputPath('actions.png') });
    await page.getByRole('menu').getByText('Во всю ширину').click();
    await btn(page, 'Готово').click();
    await adjust(page);
    await choose(page, 'Переместить ниже');
    const first = grid(page).locator(':scope > *').first();
    await expect(first).toContainText('Недавние материалы');
    for (const escape of [true, false]) {
      await btn(page, reset).click();
      const cancel = page.getByRole('dialog').getByText('Отмена');
      await expect(cancel).toBeFocused();
      await expect(page.getByRole('dialog')).toContainText('Отменить это действие будет нельзя');
      if (escape) await page.screenshot({ path: test.info().outputPath('reset.png') });
      if (escape) await page.keyboard.press('Escape');
      else await cancel.click();
      await expect(btn(page, reset)).toBeFocused();
      await expect(first).toContainText('Недавние материалы');
    }
    await btn(page, reset).click();
    await btn(page, 'Вернуть главную').click();
    await expect(btn(page, 'Настроить')).toBeVisible();
    await page.reload();
    await expect(first).toContainText('Ближайшая сессия');
    expect(await width(page)).toBeLessThan(0.55);
    // Another member keeps their own home.
    const other = await context.newPage();
    await other.goto(home + 'member');
    await expect(grid(other)).toBeVisible();
    await expect(grid(other).locator(':scope > *').first()).toContainText('Ближайшая сессия');
  },
);
test(
  'S01-B5 C-57-02 @firefox publish and inherit only without personal settings',
  meta('C-57-02'),
  async ({ page, context }) => {
    await page.goto(home + 'member');
    await adjust(page);
    await expect(btn(page, publish)).toHaveCount(0);
    await choose(page, 'Переместить ниже');
    await btn(page, 'Готово').click();
    expect(
      await page.evaluate(
        async () =>
          (
            await fetch('/api/workspaces/campaign/home', {
              method: 'PUT',
              headers: { 'x-kms-demo-account': 'boris' },
              body: '{"order":[],"wide":[]}',
            })
          ).status,
      ),
    ).toBe(403);
    const owner = await context.newPage();
    await owner.goto(home + 'owner');
    await adjust(owner);
    await choose(owner, 'Во всю ширину');
    await btn(owner, publish).click();
    await expect(owner.getByText('Главная по умолчанию сохранена')).toBeVisible();
    const fresh = await context.newPage();
    await fresh.goto(home + 'reader');
    await expect(grid(fresh)).toBeVisible();
    expect(await width(fresh)).toBeGreaterThan(0.95);
    await expect(grid(page).locator(':scope > *').first()).toContainText('Недавние материалы');
    await adjust(page);
    await btn(page, reset).click();
    await btn(page, 'Вернуть главную').click();
    await expect(btn(page, 'Настроить')).toBeVisible();
    await page.reload();
    await expect(grid(page)).toBeVisible();
    expect(await width(page)).toBeGreaterThan(0.95);
  },
);
test(
  'S01-B6 C-57-03 @firefox personal widths persist only for one member',
  meta('C-57-03'),
  async ({ page, context }) => {
    await page.goto(home + 'member');
    await adjust(page);
    await size(page).press('Enter');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect.poll(() => width(page)).toBeGreaterThan(0.95);
    await btn(page, 'Готово').click();
    await page.reload();
    await expect(grid(page)).toBeVisible();
    expect(await width(page)).toBeGreaterThan(0.95);
    const reader = await context.newPage();
    await reader.goto(home + 'reader');
    await expect(grid(reader)).toBeVisible();
    expect(await width(reader)).toBeLessThan(0.55);
    // The width belongs to this workspace only.
    await page.goto('/w/chronicles?scenario=member');
    await expect(grid(page)).toBeVisible();
    expect(await width(page)).toBeLessThan(0.55);
    await page.goto(home + 'member');
    await expect(grid(page)).toBeVisible();
    expect(await width(page)).toBeGreaterThan(0.95);
    await adjust(page);
    await choose(page, 'Половина ширины');
    await btn(page, 'Готово').click();
    await page.reload();
    await expect(grid(page)).toBeVisible();
    expect(await width(page)).toBeLessThan(0.55);
  },
);
