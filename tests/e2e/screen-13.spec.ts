import { capture, caseMeta, finishGoogle, google, isolatedTest as test, expect, slash } from './fixtures';

test.use({ viewport: { width: 1440, height: 900 } });

test('S13-S1 @firefox Google sign-in keeps focus, recovers from closure and failure, and returns to the deep link', async ({
  page,
  axe,
}, info) => {
  await page.clock.install();
  await page.goto('/w/chronicles/page/chronicle');
  await expect(page.getByRole('heading', { name: 'Вход в KMS' })).toBeVisible();
  await capture(page, info, 's13-sign-in.png');
  await axe();
  const first = await google(page);
  const pending = page.getByRole('button', { name: 'Открыто окно Google…' });
  await expect(pending).toBeFocused();
  await expect(pending).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByRole('status')).toContainText('Открыто окно входа Google');
  await first.close();
  await page.clock.runFor(500);
  await expect(page.getByRole('button', { name: 'Повторить вход' })).toBeFocused();
  const second = await google(page);
  await finishGoogle(second, 'Ошибка входа');
  await expect(page.getByRole('button', { name: 'Повторить вход' })).toBeFocused();
  const third = await google(page);
  await finishGoogle(third, 'Борис Ким · boris.kim@example.com');
  await expect(page).toHaveURL(/\/w\/chronicles\/page\/chronicle/);
  await expect(page.getByRole('heading', { name: 'Хроника кампании' })).toBeVisible();
});

test('S13-S2 invitation verifies the account, is single-use, and opens the workspace home', async ({
  page,
  axe,
}, info) => {
  await page.goto('/invite/campaign');
  await expect(page.getByText('boris.kim@example.com', { exact: true })).toHaveCount(0);
  await expect(page.getByText('b•••@example.com')).toBeVisible();
  await capture(page, info, 's13-invite.png');
  const wrong = await google(page);
  await finishGoogle(wrong, 'Борис Ким · b.kim@work.example');
  await expect(
    page.getByRole('heading', { name: 'Приглашение отправлено на другой адрес' }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Принять приглашение' })).toHaveCount(0);
  const correct = await google(page, /Войти другим аккаунтом/);
  await finishGoogle(correct, 'Борис Ким · boris.kim@example.com');
  const switchAccount = await google(page, /Сменить аккаунт/);
  await finishGoogle(switchAccount, 'Ошибка входа');
  await expect(page.getByRole('button', { name: 'Повторить вход' })).toBeFocused();
  const retry = await google(page);
  await finishGoogle(retry, 'Борис Ким · boris.kim@example.com');
  await expect(page.getByRole('button', { name: 'Принять приглашение' })).toBeEnabled();
  await capture(page, info, 's13-invite-signed.png');
  await axe();
  await page.getByRole('button', { name: 'Принять приглашение' }).click();
  await expect(page).toHaveURL(/\/w\/campaign$/);
  await expect(page.getByText('Вы в пространстве «Пепел Вейрмута»')).toBeVisible();
  await page.goto('/invite/campaign');
  await expect(
    page.getByRole('heading', { name: 'Вы уже участник «Пепел Вейрмута»' }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Принять приглашение' })).toHaveCount(0);
});

// Firefox runs acceptance in this shorter test: in the longer one above, Playwright's Firefox
// driver intermittently reports the page as crashed when acceptance navigates home.
test('S13-S2 @firefox a wrong account, a failed account switch and acceptance open the workspace home', async ({
  page,
}) => {
  await page.goto('/invite/campaign');
  const wrong = await google(page);
  await finishGoogle(wrong, 'Борис Ким · b.kim@work.example');
  await expect(
    page.getByRole('heading', { name: 'Приглашение отправлено на другой адрес' }),
  ).toBeVisible();
  const correct = await google(page, /Войти другим аккаунтом/);
  await finishGoogle(correct, 'Борис Ким · boris.kim@example.com');
  const switchAccount = await google(page, /Сменить аккаунт/);
  await finishGoogle(switchAccount, 'Ошибка входа');
  await expect(page.getByRole('button', { name: 'Повторить вход' })).toBeFocused();
  const retry = await google(page);
  await finishGoogle(retry, 'Борис Ким · boris.kim@example.com');
  await page.getByRole('button', { name: 'Принять приглашение' }).click();
  await expect(page).toHaveURL(/\/w\/campaign$/);
  await expect(page.getByText('Вы в пространстве «Пепел Вейрмута»')).toBeVisible();
});

test('S13-S2 @firefox an invitation expires at seven days and declines and cancellations invalidate it', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-12-08T10:00:00Z'));
  await page.goto('/invite/expiry?scenario=invitee');
  await expect(page.getByRole('button', { name: 'Принять приглашение' })).toBeVisible();
  await page.clock.setFixedTime(new Date('2026-12-09T10:00:00Z'));
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Это приглашение больше не действует' }),
  ).toBeVisible();
  await page.goto('/invite/campaign?scenario=invitee');
  await page.getByRole('button', { name: 'Отклонить' }).click();
  await expect(page.getByRole('heading', { name: /Вы отклонили приглашение/ })).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Это приглашение больше не действует' }),
  ).toBeVisible();
  await page.goto('/invite/cancelled?scenario=invitee');
  await expect(
    page.getByRole('heading', { name: 'Это приглашение больше не действует' }),
  ).toBeVisible();
});

test('S13-S3 @firefox revocation applies to an open tab on save and removes the workspace from links, search and the switcher', async ({
  page,
  context,
  axe,
}, info) => {
  await page.goto('/w/campaign/page/chronicle?scenario=member');
  const owner = await context.newPage();
  await owner.goto('/w/campaign?scenario=owner');
  await owner.getByText('Сценарии прототипа', { exact: true }).click();
  await owner.getByRole('button', { name: 'Отозвать доступ Бориса' }).click();
  await expect(owner.getByText('Доступ Бориса отозван')).toBeVisible();
  await expect(page.locator('#block-body').getByRole('textbox', { name: 'Заметка' })).toBeVisible();
  await page
    .locator('#block-body')
    .getByRole('textbox', { name: 'Заметка' })
    .fill('Черновик, который не должен сохраниться');
  await expect(
    page.getByRole('heading', { name: 'У вас больше нет доступа к «Пепел Вейрмута»' }),
  ).toBeVisible();
  await expect(page.getByText('Несохранённые изменения потеряны.', { exact: false })).toBeVisible();
  await capture(page, info, 's13-revoked.png');
  await axe();
  await page.getByRole('link', { name: /Хроники Тальмара/ }).click();
  await page.getByRole('button', { name: /сменить пространство/ }).click();
  await expect(page.getByRole('menuitemradio', { name: /Пепел Вейрмута/ })).toHaveCount(0);
  await page.keyboard.press('Escape');
  const search = page.getByRole('searchbox');
  await search.fill('Мир Вейрмута');
  await search.press('Enter');
  await expect(page.getByText('Ничего не найдено')).toBeVisible();
  await page.goto('/w/campaign/page/chronicle');
  await expect(
    page.getByRole('heading', { name: 'У вас больше нет доступа к «Пепел Вейрмута»' }),
  ).toBeVisible();
});

test('S13-S4 @firefox expired links and denied workspaces do not expose private metadata', async ({
  page,
}) => {
  await page.goto('/invite/cancelled');
  await expect(
    page.getByRole('heading', { name: 'Это приглашение больше не действует' }),
  ).toBeVisible();
  await expect(page.getByText(/Пепел Вейрмута|boris.kim@example.com|Хроника кампании/)).toHaveCount(
    0,
  );
  await page.goto('/w/campaign/page/chronicle?scenario=revoked');
  await expect(
    page.getByRole('heading', { name: /У вас больше нет доступа к «Пепел Вейрмута»/ }),
  ).toBeVisible();
  await expect(page.getByText(/Хроника кампании|Сессия 14/)).toHaveCount(0);
  await page.goto('/w/private/page/chronicle');
  await expect(page.getByRole('heading', { name: 'Пространство недоступно' })).toBeVisible();
  await expect(page.getByText(/Закрытый архив/)).toHaveCount(0);
});

test('S13-S2 @firefox an owner cancellation invalidates a previously working invitation', async ({
  page,
  context,
}) => {
  await page.goto('/invite/campaign?scenario=invitee');
  await expect(page.getByRole('button', { name: 'Принять приглашение' })).toBeVisible();
  const owner = await context.newPage();
  await owner.goto('/w/campaign?scenario=owner');
  await owner.getByText('Сценарии прототипа', { exact: true }).click();
  await owner.getByRole('button', { name: 'Отменить приглашение' }).click();
  await expect(owner.getByText('Приглашение отменено')).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Это приглашение больше не действует' }),
  ).toBeVisible();
});

test('S13-S3 @firefox a revoked member with an unsaved draft sees the warning on the next navigation', async ({
  page,
  context,
}) => {
  await page.goto('/w/campaign/page/chronicle?scenario=member');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
  });
  await page
    .locator('#block-body')
    .getByRole('textbox', { name: 'Заметка' })
    .fill('Несохранённый черновик');
  const owner = await context.newPage();
  await owner.goto('/w/campaign?scenario=owner');
  await owner.getByText('Сценарии прототипа', { exact: true }).click();
  await owner.getByRole('button', { name: 'Отозвать доступ Бориса' }).click();
  await expect(owner.getByText('Доступ Бориса отозван')).toBeVisible();
  await page.getByRole('link', { name: 'Мир Вейрмута' }).click();
  await expect(
    page.getByRole('heading', { name: 'У вас больше нет доступа к «Пепел Вейрмута»' }),
  ).toBeFocused();
  await expect(page.getByText('Несохранённые изменения потеряны.', { exact: false })).toBeVisible();
  await expect(page.getByText('Несохранённый черновик', { exact: true })).toHaveCount(0);
});

test(
  'S13-S2 S05-S3 B-19-01 @firefox an invited member downloads a denied attachment after a file-only grant while another page stays denied',
  caseMeta('US-19', 'B-19-01'),
  async ({ page, context }) => {
    const world = '/w/campaign/page/world';
    const owner = await context.newPage();
    // The owner attaches a personal file to a page members may read.
    await owner.goto(world + '?scenario=owner');
    const tail = owner.getByRole('textbox', { name: 'Заметка', exact: true }).last();
    await tail.click();
    await tail.press('End');
    await slash(owner, 'Ссылка на файл');
    await owner.keyboard.press('Enter');
    await owner.getByRole('checkbox', { name: 'Личный файл: видите только вы' }).setChecked(true);
    const chooser = owner.waitForEvent('filechooser');
    await owner.getByRole('button', { name: 'Загрузить файл' }).click();
    await (await chooser).setFiles({ name: 'план-б19.txt', mimeType: 'text/plain', buffer: Buffer.from('Б19') });
    await expect(owner.getByRole('button', { name: 'план-б19.txt' })).toBeVisible();
    await expect(owner.getByText('Сохранено', { exact: true })).toBeVisible();

    // Boris accepts the invitation and opens the page.
    await page.goto('/invite/campaign');
    const popup = await google(page);
    await finishGoogle(popup, 'Борис Ким · boris.kim@example.com');
    await page.getByRole('button', { name: 'Принять приглашение' }).click();
    await expect(page).toHaveURL(/\/w\/campaign$/);
    await page.goto(world);
    await expect(page.getByRole('heading', { name: 'Мир Вейрмута' })).toBeVisible();
    await expect(page.getByText('план-б19.txt')).toHaveCount(0);

    // The owner closes another page to Boris and opens only the file to him.
    await owner.goto('/w/campaign/page/lower-city?scenario=owner');
    await owner.getByRole('button', { name: 'Доступ', exact: true }).click();
    await owner.getByLabel(/^Доступ для Борис/).selectOption('private');
    await expect(owner.getByLabel(/^Доступ для Борис/)).toHaveValue('private');
    await owner.goto('/w/campaign/page/files?scenario=owner,library');
    await owner.getByRole('table').getByRole('link', { name: /план-б19\.txt/ }).first().click();
    const peek = owner.locator('.kms-peek');
    await peek.getByRole('button', { name: 'Изменить доступ' }).click();
    const editor = peek.locator('.kms-peek__access-editor');
    await editor.getByRole('combobox', { name: 'Открыть файл участнику' }).fill('Борис');
    await editor.getByRole('button', { name: 'Добавить' }).click();
    await expect(owner.getByRole('row', { name: /план-б19/ })).toContainText('Борис');

    await page.reload();
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'план-б19.txt' }).click();
    expect((await download).suggestedFilename()).toBe('план-б19.txt');
    await page.goto('/w/campaign/page/lower-city');
    await expect(page.getByText('Материал недоступен')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Нижний город' })).toHaveCount(0);
  },
);

test(
  'S13-S3 B-46-01 @firefox revoking one campaign leaves the member in their other workspace',
  caseMeta('US-46', 'B-46-01'),
  async ({ page, context }) => {
    const member = await context.newPage();
    const switcher = async (workspace: string, label: RegExp) => {
      await member.goto('/w/' + workspace + '/search?ws=' + workspace + '&q=' + encodeURIComponent('Хроника') + '&scenario=member,team');
      await member.getByRole('button', { name: label }).click();
      const items = member.getByRole('menuitemradio');
      await expect(items.first()).toBeVisible();
      const names = await items.allInnerTexts();
      await member.keyboard.press('Escape');
      return names.join(' | ');
    };
    expect(await switcher('chronicles', /Хроники Тальмара/)).toMatch(/Пепел Вейрмута/);
    await page.goto('/w/campaign?scenario=owner,team&settings=members');
    const settings = page.getByRole('dialog', { name: 'Настройки' });
    await settings.getByRole('button', { name: 'Отозвать доступ: Борис' }).click();
    await page
      .getByRole('dialog', { name: 'Отозвать доступ у Бориса?' })
      .getByRole('button', { name: 'Отозвать доступ' })
      .click();
    await expect(settings.getByText('Доступ Бориса отозван')).toBeVisible();

    await member.goto('/w/campaign/search?ws=campaign&q=' + encodeURIComponent('Нижний город') + '&scenario=member,team');
    await expect(member.getByText(/доступ.*отозван|Доступ закрыт|больше нет доступа/i).first()).toBeVisible();
    await expect(member.getByRole('link', { name: 'Нижний город', exact: true })).toHaveCount(0);
    await member.goto('/w/chronicles/page/chronicle?scenario=member,team');
    await expect(member.getByText('Первая запись хроники Тальмара.')).toBeVisible();
    const names = await switcher('chronicles', /Хроники Тальмара/);
    expect(names).toMatch(/Хроники Тальмара/);
    expect(names).not.toMatch(/Пепел Вейрмута/);
    await member.goto('/w/chronicles/search?ws=chronicles&q=' + encodeURIComponent('Тальмара') + '&scenario=member,team');
    await expect(member.getByRole('link', { name: 'Хроника кампании', exact: true })).toBeVisible();
  },
);
