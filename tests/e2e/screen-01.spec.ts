import { capture, test, expect } from './fixtures';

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
