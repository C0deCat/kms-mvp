import { addNestedPage, capture, caseMeta, slash, test, expect } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

test('S01-B1 @firefox the workspace switcher follows keyboard and outside-click focus and changes the search scope', async ({
  page,
  axe,
}, info) => {
  await page.goto('/w/campaign?scenario=owner');
  const toggle = page.getByRole('button', { name: /сменить пространство/ });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await capture(page, info, 's01-home.png');
  await toggle.click();
  const current = page.getByRole('menuitemradio', { name: /Пепел Вейрмута/ });
  const other = page.getByRole('menuitemradio', { name: /Заметки по ваншотам/ });
  await expect(current).toBeFocused();
  await capture(page, info, 's01-switch.png');
  await page.keyboard.press('ArrowDown');
  await expect(other).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(current).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByText('Страницы', { exact: true }).click();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/w\/one-shots/);
  await expect(page.getByRole('heading', { name: 'Пространство пока пустое' })).toBeVisible();
  await expect(page.getByRole('navigation').getByText('Хроника кампании')).toHaveCount(0);
  await expect(
    page.getByRole('searchbox', { name: 'Поиск в пространстве «Заметки по ваншотам»' }),
  ).toBeVisible();
  await axe();
});

test('S01-B2 @firefox creation holds the dialog open, preserves the form on failure, and focuses the new heading', async ({
  page,
  axe,
}, info) => {
  await page.clock.install();
  await page.goto('/w/campaign?scenario=owner,create-fail');
  await page.getByRole('button', { name: /сменить пространство/ }).click();
  await page.getByRole('menuitem', { name: 'Создать пространство' }).click();
  const name = page.getByRole('textbox', { name: 'Название' });
  const submit = page.getByRole('button', { name: 'Создать пространство' });
  await expect(submit).toBeDisabled();
  await name.fill('  ');
  await expect(submit).toBeDisabled();
  await name.fill('Маяк Отлива');
  await page.getByText('Кампания НРИ', { exact: true }).click();
  await expect(page.getByRole('radio', { name: 'Кампания НРИ' })).toBeChecked();
  await capture(page, info, 's01-create.png');
  await axe();
  await submit.click();
  await expect(page.getByText('Создаём пространство «Маяк Отлива»')).toBeVisible();
  await capture(page, info, 's01-creating.png');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Отмена' })).toHaveCount(0);
  await page.clock.runFor(1600);
  await expect(name).toHaveValue('Маяк Отлива');
  await expect(page.getByRole('radio', { name: 'Кампания НРИ' })).toBeChecked();
  await expect(page.getByRole('button', { name: 'Повторить' })).toBeVisible();
  await capture(page, info, 's01-create-error.png');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await page.clock.runFor(1600);
  await expect(
    page.getByRole('heading', { name: /Поиск в пространстве «Маяк Отлива»/ }),
  ).toBeFocused();
  await expect(page.getByText('Пространство «Маяк Отлива» создано')).toBeVisible();
});

test('S01-B3 @firefox the confirmation and welcome banners persist dismissal per member and workspace', async ({
  page,
  context,
}) => {
  await page.goto('/w/campaign?scenario=member');
  await expect(page.getByRole('link', { name: 'Все файлы 1' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Все файлы 126' })).toHaveCount(0);
  await expect(page.getByText('Вы в пространстве «Пепел Вейрмута»')).toBeVisible();
  await page.getByRole('button', { name: 'Закрыть уведомление' }).click();
  await page.reload();
  await expect(page.getByText('Вы в пространстве «Пепел Вейрмута»')).toHaveCount(0);
  await page.goto('/w/chronicles');
  await expect(page.getByText('Вы в пространстве «Хроники Тальмара»')).toBeVisible();

  const owner = await context.newPage();
  await owner.goto('/w/campaign?scenario=owner');
  await owner.getByRole('button', { name: /сменить пространство/ }).click();
  await owner.getByRole('menuitem', { name: 'Создать пространство' }).click();
  await owner.getByRole('textbox', { name: 'Название' }).fill('Новые заметки');
  await owner.getByRole('button', { name: 'Создать пространство' }).click();
  await expect(owner.getByText('Пространство «Новые заметки» создано')).toBeVisible();
  await owner.getByRole('button', { name: 'Закрыть уведомление' }).click();
  await owner.reload();
  await expect(owner.getByText('Пространство «Новые заметки» создано')).toHaveCount(0);
});

async function createWorkspace(page: import('@playwright/test').Page, name: string, template: string) {
  await page.getByRole('button', { name: /сменить пространство/ }).click();
  await page.getByRole('menuitem', { name: 'Создать пространство' }).click();
  await page.getByRole('textbox', { name: 'Название' }).fill(name);
  await page.getByText(template, { exact: true }).click();
  await page.getByRole('button', { name: 'Создать пространство' }).click();
  await expect(page.getByText('Пространство «' + name + '» создано')).toBeVisible();
  return page.url().match(/\/w\/([^/?]+)/)![1];
}

test(
  'S01-B1 B-01-01 @firefox a page created in a new campaign stays in that campaign after switching and reload',
  caseMeta('US-01', 'B-01-01'),
  async ({ page }) => {
    const name = 'Маяк на Сломанном мысе';
    await page.goto('/w/campaign?scenario=owner');
    const id = await createWorkspace(page, 'Кампания Б-01', 'Кампания НРИ');
    await page.goto('/w/' + id + '/page/rules?scenario=owner');
    await addNestedPage(page, name);
    const tree = page.getByRole('navigation', { name: 'Навигация по пространству' });
    await tree.getByRole('link', { name: 'Главная' }).click();
    // Switch to another campaign: neither its pages nor its search contain the page.
    await page.getByRole('button', { name: /сменить пространство/ }).click();
    await page.getByRole('menuitemradio', { name: /Пепел Вейрмута/ }).click();
    await expect(page).toHaveURL(/\/w\/campaign/);
    await page.reload();
    await expect(tree.getByRole('link', { name: 'Хроника кампании' })).toBeVisible();
    await expect(tree.getByText(name)).toHaveCount(0);
    await page.goto('/w/campaign/page/rules?scenario=owner');
    await expect(page.locator('.note-block').getByRole('link', { name: new RegExp(name) })).toHaveCount(0);
    await page.goto('/w/campaign/search?scenario=owner&q=' + encodeURIComponent(name));
    await expect(page.getByRole('main')).not.toContainText(name);
    // Back in the new campaign, the page is still there after reload and opens.
    await page.goto('/w/campaign?scenario=owner');
    await page.getByRole('button', { name: /сменить пространство/ }).click();
    await page.getByRole('menuitemradio', { name: /Кампания Б-01/ }).click();
    await expect(page).toHaveURL(new RegExp('/w/' + id));
    await page.reload();
    await tree.getByRole('link', { name: 'Правила', exact: true }).first().click();
    const link = page.locator('.note-block').getByRole('link', { name: new RegExp(name) });
    await expect(link).toHaveCount(1);
    await link.click();
    await expect(page.getByRole('textbox', { name: 'Название страницы' })).toHaveValue(name);
  },
);

test(
  'S01-B2 B-01-02 @firefox only a campaign workspace exposes the TTRPG module and dice after reopening',
  caseMeta('US-01', 'B-01-02'),
  async ({ page }) => {
    await page.goto('/w/campaign?scenario=owner');
    const campaign = await createWorkspace(page, 'Кампания с модулем', 'Кампания НРИ');
    const blank = await createWorkspace(page, 'Пустые заметки', 'Пустое пространство');
    const settings = page.getByRole('dialog', { name: 'Настройки' });
    const sections = settings.getByRole('navigation', { name: 'Разделы настроек' });
    for (const [id, module] of [
      [campaign, true],
      [blank, false],
    ] as const) {
      await page.goto('/w/' + id + '?scenario=owner');
      await page.reload();
      if (module) await page.goto('/w/' + id + '/page/rules?scenario=owner');
      else await page.getByRole('button', { name: 'Новая страница' }).click();
      const body = page.getByRole('textbox', { name: 'Заметка', exact: true }).last();
      await body.click();
      await slash(page, 'бросок');
      await expect(page.getByRole('option', { name: /Бросок кубиков/ })).toHaveCount(module ? 1 : 0);
      await page.keyboard.press('Escape');
      await page.goto('/w/' + id + '?scenario=owner&settings=workspace');
      await expect(settings).toBeVisible();
      await expect(sections.getByRole('link', { name: 'Модуль НРИ' })).toHaveCount(module ? 1 : 0);
    }
  },
);
