import { useState, useRef } from 'react';
import { homeLayout, workspace as workspaceSchema, type Workspace } from '@kms/contracts';
import {
  Button,
  CallNumberList,
  ConfirmDialog,
  DataTable,
  EmptyState,
  HomeIntro,
  PagePreview,
  PinnedLinks,
  RecordCard,
  Widget,
  type WidgetProps,
} from '@kms/ui';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { z } from 'zod';
import { request } from '../api';
import { pdfPath } from '../discovery/location';
import { importPath } from '../import/wizard';
import { address } from '../scenarios';
import { usePreferences } from './preferences';
import { homePath } from './switcher';

export function materialPath(workspaceId: string, pageId: string) {
  return homePath(workspaceId) + '/page/' + encodeURIComponent(pageId);
}

/** Boards open on their own route (screen 9); every other material opens as a page. */
export function entryPath(workspace: Workspace, id: string) {
  return workspace.materials.some((entry) => entry.id === id && entry.category === 'boards')
    ? homePath(workspace.id) + '/board/' + encodeURIComponent(id)
    : materialPath(workspace.id, id);
}

const created = z.object({ id: z.string() });

/** «Новая страница» and «Новая база» create an untitled material and open it. */
function StartCreate({ workspace }: { workspace: Workspace }) {
  const router = useRouter();
  const query = useQueryClient();
  const create = useMutation({
    mutationFn: (kind: 'page' | 'database') =>
      request('/workspaces/' + encodeURIComponent(workspace.id) + '/materials', created, {
        method: 'POST',
        body: { kind },
      }),
    onSuccess: async ({ id }) => {
      await query.invalidateQueries({ queryKey: ['workspace'] });
      router.history.push(address(materialPath(workspace.id, id)));
    },
  });
  return (
    <>
      <Button icon="page" disabled={create.isPending} onClick={() => create.mutate('page')}>
        Новая страница
      </Button>
      <Button
        variant="secondary"
        icon="database"
        disabled={create.isPending}
        onClick={() => create.mutate('database')}
      >
        Новая база
      </Button>
    </>
  );
}

const widgetNames: Record<string, string> = {
  session: 'Ближайшая сессия',
  recent: 'Недавние материалы',
  npc: 'НПС сессии 14',
  chronicle: 'Хроника кампании',
  pins: 'Под рукой',
};

const pinKinds: Record<string, string> = {
  rules: 'Страница',
  gm: 'Доска · только вы',
  map: 'Доска',
  sessions: 'База',
  players: 'Страница',
};
const pinOrder = [
  'Правила',
  'Сессия 14 · экран мастера',
  'PHB 2024',
  'Карта региона',
  'Сессии',
  'Персонажи игроков',
];

export function HomeWidgets({ workspace, member }: { workspace: Workspace; member: string }) {
  const key = member + '/' + workspace.id;
  const saved = usePreferences((state) => state.widgets[key]);
  const save = usePreferences((state) => state.setWidgets);
  const options = workspace.established
    ? workspace.role === 'owner'
      ? ['session', 'recent', 'npc', 'chronicle', 'pins']
      : ['session', 'recent', 'chronicle', 'pins']
    : ['session', 'recent', 'pins'];
  const [draft, setDraft] = useState<string[]>();
  const savedWidths = usePreferences((s) => s.widgets[key + '/wide']);
  const [draftWidths, widths] = useState<string[]>();
  const [reset, ask] = useState(false);
  const resetButton = useRef<HTMLButtonElement>(null);
  const query = useQueryClient();
  const publish = useMutation({
    mutationFn: (layout: { order: string[]; wide: string[] }) =>
      request('/workspaces/' + encodeURIComponent(workspace.id) + '/home', homeLayout, {
        method: 'PUT',
        body: layout,
      }),
    onSuccess: () => query.invalidateQueries({ queryKey: ['workspace'] }),
  });
  const restore = useMutation({
    mutationFn: () => request('/workspaces/' + encodeURIComponent(workspace.id), workspaceSchema),
    onSuccess: (result) => {
      finish(result.defaultHome?.order ?? options, result.defaultHome?.wide ?? ['npc']);
      ask(false);
    },
    onError: () => cancelReset(),
  });
  const [removed, undo] = useState<{ kind: string; index: number }>();
  const Grid = draft ? 'ol' : 'div';
  const defaults = publish.data ?? workspace.defaultHome;
  const order = defaults?.order ?? options;
  const full = defaults?.wide ?? ['npc'];
  const list = (draft ?? saved ?? order).filter((k) => options.includes(k));
  const wide = draftWidths ?? savedWidths ?? (saved ? ['npc'] : full);
  function finish(order?: string[], sizes?: string[]) {
    if (order && sizes) {
      save(key, order);
      save(
        key + '/wide',
        sizes.filter((k) => order.includes(k)),
      );
    }
    undo(undefined);
    setDraft(undefined);
    widths(undefined);
    publish.reset();
  }
  function cancelReset() {
    ask(false);
    resetButton.current?.focus();
  }

  function move(index: number, direction: number) {
    if (!draft || !draft[index + direction]) return;
    const next = [...draft];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    setDraft(next);
  }

  if (
    workspace.template === 'blank' &&
    !workspace.established &&
    !workspace.materials.some(
      (entry) => entry.category === 'pages' || entry.category === 'databases',
    )
  ) {
    const owner = workspace.role === 'owner';
    return (
      <section className="workspace-start" aria-labelledby="workspace-start">
        <h2 id="workspace-start">Пространство пока пустое</h2>
        <p>
          Создайте первую страницу или базу, загрузите файлы или перенесите заметки из Notion. Когда
          материалы появятся, их можно будет вывести на главную виджетами.
        </p>
        <div className="kms-actions">
          {owner && <StartCreate workspace={workspace} />}
          {workspace.materials.some((entry) => entry.id === 'files') && (
            <Button
              variant="secondary"
              href={address(materialPath(workspace.id, 'files'))}
              icon="upload"
            >
              Загрузить файлы
            </Button>
          )}
          {owner && (
            <Button variant="secondary" icon="download" href={address(importPath(workspace.id))}>
              Импорт из Notion
            </Button>
          )}
        </div>
      </section>
    );
  }

  const href = (id: string) => address(entryPath(workspace, id));
  const subtitles: Record<string, WidgetProps['subtitle']> = workspace.established
    ? {
        session: [
          'Первая запись',
          { text: 'База «Сессии»', href: href('sessions') },
          'предстоящие, по дате',
        ],
        recent: 'Все участники · все типы',
        npc: ['Представление базы', { text: 'База «НПС»', href: href('npc') }],
        chronicle: 'Предпросмотр страницы · изменено 2 дня назад, Вика',
        pins: 'Закреплённые ссылки',
      }
    : {};
  function body(kind: string) {
    if (kind === 'session')
      return workspace.established ? (
        <>
          <RecordCard
            callNumber="СЕС 014"
            title="Сессия 14 · Затопленный архив"
            href={href('session-14')}
            properties={[
              { label: 'Дата', value: 'Сегодня, 19:00' },
              { label: 'Статус', value: { kind: 'select', text: 'Запланирована', tone: 'info' } },
              {
                label: 'Игроки',
                value: [
                  { kind: 'person', text: 'Аня' },
                  { kind: 'person', text: 'Дима' },
                  { kind: 'person', text: 'Лёша' },
                  { kind: 'person', text: 'Соня' },
                ],
              },
              {
                label: 'Локации',
                value: [
                  { kind: 'relation', text: 'Соляные ворота' },
                  { kind: 'relation', text: 'Затопленный архив' },
                ],
              },
              { label: 'NPC', value: '4 записи' },
            ]}
          />
          <div className="kms-actions">
            <Button href={href('session-14')}>Открыть сессию</Button>
            {workspace.role === 'owner' && (
              <Button href={href('gm')} variant="secondary" icon="board">
                Экран мастера
              </Button>
            )}
          </div>
        </>
      ) : (
        <EmptyState
          icon="calendar"
          title="Нет предстоящих сессий"
          description="Здесь появится первая сессия с датой позже сегодняшней."
        />
      );
    if (kind === 'recent')
      return workspace.established ? (
        <CallNumberList
          items={[
            {
              callNumber: 'NPC 017',
              title: 'Илмар Ворс',
              kind: 'Запись базы «НПС»',
              meta: 'изменено вчера',
              href: href('npc'),
            },
            {
              callNumber: 'PHB 2024 с. 361',
              title: 'Захват (Grappled)',
              kind: 'Фрагмент PDF',
              meta: 'открыто сегодня в 12:40',
              href: address(pdfPath(workspace.id, 'rest') + '?page=361'),
            },
            {
              callNumber: 'ДП 03',
              title: 'Отдых в пути',
              kind: 'Страница',
              meta: 'заменяет PHB 2024 с. 181',
              href: href('house-rules'),
            },
            {
              callNumber: 'АУД 013',
              title: 'Сессия 13 · аудиозапись',
              kind: 'Аудиозапись',
              meta: 'транскрипт готов',
              href: href('audio'),
            },
            {
              callNumber: 'ЛОК 004',
              title: 'Соляные ворота',
              kind: 'Запись базы «Локации»',
              meta: 'изменено 3 дня назад',
              href: href('locations'),
            },
          ]}
        />
      ) : (
        <EmptyState
          icon="clock"
          title="Пока пусто"
          description="Здесь появятся материалы, которые участники открывают или меняют."
        />
      );
    if (kind === 'npc')
      return (
        <DataTable
          footer={false}
          columns={[
            { label: 'Имя', icon: 'text' },
            { label: 'Фракция', icon: 'relation' },
            { label: 'Локация', icon: 'relation' },
            { label: 'Отношение', icon: 'select' },
            { label: 'Связан с', icon: 'user' },
            { label: 'Изменено', icon: 'clock' },
          ]}
          rows={[
            [
              { kind: 'title', text: 'Илмар Ворс', href: href('npc') },
              { kind: 'relation', text: 'Гильдия соли' },
              { kind: 'relation', text: 'Соляные ворота' },
              { kind: 'select', text: 'Нейтрален' },
              { kind: 'person', text: 'Аня' },
              { kind: 'muted', text: 'вчера' },
            ],
            [
              { kind: 'title', text: 'Мара Кельд', href: href('npc') },
              { kind: 'relation', text: 'Речные клинки' },
              { kind: 'relation', text: 'Затопленный архив' },
              { kind: 'select', text: 'Враждебна', tone: 'danger' },
              { kind: 'empty' },
              { kind: 'muted', text: '3 дня назад' },
            ],
            [
              { kind: 'title', text: 'Брат Отис', href: href('npc') },
              { kind: 'relation', text: 'Орден Пепла' },
              { kind: 'relation', text: 'Часовня на сваях' },
              { kind: 'select', text: 'Союзник', tone: 'success' },
              { kind: 'person', text: 'Дима' },
              { kind: 'muted', text: '21 нояб.' },
            ],
            [
              { kind: 'title', text: 'Тесса Вейл', href: href('npc') },
              { kind: 'empty' },
              { kind: 'relation', text: 'Причал у Соляных ворот' },
              { kind: 'select', text: 'Неизвестно' },
              { kind: 'empty' },
              { kind: 'muted', text: '21 нояб.' },
            ],
          ]}
        />
      );
    if (kind === 'chronicle')
      return (
        <PagePreview heading="Сессия 13 · Соляные ворота" more="Ещё 3 раздела на странице">
          <p>
            Отряд добрался до Соляных ворот к закату. <a href={href('npc')}>Илмар Ворс</a>{' '}
            согласился провести их в нижний город, но потребовал печать{' '}
            <a href={href('factions')}>Гильдии соли</a> в обмен на молчание.
          </p>
          <p>
            У причала отряд заметил лодку <a href={href('factions')}>Речных клинков</a>. Мара Кельд,
            похоже, знает о затопленном архиве больше, чем говорит.
          </p>
        </PagePreview>
      );
    return (
      <PinnedLinks
        items={[
          ...workspace.materials
            .filter((entry) => ['rules', 'gm', 'map', 'sessions', 'players'].includes(entry.id))
            .map((entry) => ({
              title: entry.title,
              icon: entry.id === 'gm' ? 'lock' : entry.icon,
              kind: pinKinds[entry.id],
              href: href(entry.id),
            })),
          {
            title: 'PHB 2024',
            icon: 'pdf',
            kind: 'PDF · папка «Правила»',
            href: address(pdfPath(workspace.id, 'rest')),
          },
        ].sort((a, b) => pinOrder.indexOf(a.title) - pinOrder.indexOf(b.title))}
        hiddenCount={workspace.established && workspace.role === 'member' ? 1 : undefined}
      />
    );
  }

  return (
    <section className="workspace-home" aria-label="Главная">
      {draft ? (
        <div className="kms-actions home-edit">
          <Button
            onClick={() => {
              finish(draft, wide);
            }}
          >
            Готово
          </Button>
          <Button variant="secondary" onClick={() => finish()}>
            Отмена
          </Button>
          {workspace.role === 'owner' && (
            <Button
              variant="secondary"
              disabled={publish.isPending}
              onClick={() =>
                publish.mutate({ order: draft, wide: wide.filter((k) => draft.includes(k)) })
              }
            >
              Установить как главную по умолчанию
            </Button>
          )}
          {publish.isSuccess && <span role="status">Главная по умолчанию сохранена</span>}
          {publish.isError && (
            <span role="alert">Не удалось сохранить главную. Повторите попытку.</span>
          )}
          <Button
            ref={resetButton}
            variant="text"
            disabled={publish.isPending}
            onClick={() => ask(true)}
          >
            Вернуть главную по умолчанию
          </Button>
        </div>
      ) : (
        <HomeIntro
          onCustomize={() => {
            setDraft(list);
            widths(wide);
          }}
        />
      )}
      {reset && (
        <ConfirmDialog
          title="Вернуть главную по умолчанию?"
          description={
            'Ваши виджеты, их порядок и ширина заменятся главной по умолчанию пространства «' +
            workspace.name +
            '». Отменить это действие будет нельзя.'
          }
          confirmLabel="Вернуть главную"
          tone="danger"
          onCancel={cancelReset}
          onConfirm={() => {
            if (!restore.isPending) restore.mutate();
          }}
        />
      )}
      {restore.isError && <p role="alert">Не удалось загрузить главную. Повторите попытку.</p>}
      {draft && removed && (
        <div role="status">
          Виджет «{widgetNames[removed.kind]}» убран.{' '}
          <Button
            variant="text"
            onClick={() => {
              const next = [...draft];
              next.splice(removed.index, 0, removed.kind);
              setDraft(next);
              undo(undefined);
            }}
          >
            Вернуть
          </Button>
        </div>
      )}
      <Grid className="widget-grid">
        {list.map((kind, index) => (
          <Widget
            key={kind}
            editing={!!draft}
            first={index === 0}
            last={index === list.length - 1}
            width={wide.includes(kind) ? 'full' : 'half'}
            onWidth={(value) =>
              widths(
                value === 'full' ? [...new Set([...wide, kind])] : wide.filter((k) => k !== kind),
              )
            }
            onMove={(direction) => move(index, direction)}
            onDropWidget={(name) => {
              const from = list.findIndex((k) => widgetNames[k] === name);
              if (from < 0) return;
              const next = [...list];
              next.splice(index, 0, ...next.splice(from, 1));
              setDraft(next);
            }}
            onRemove={() => {
              undo({ kind, index });
              setDraft(list.filter((k) => k !== kind));
            }}
            kind={widgetNames[kind]}
            title={widgetNames[kind]}
            subtitle={subtitles[kind]}
            actionLabel={kind === 'chronicle' && !draft ? 'Открыть страницу' : undefined}
            actionHref={kind === 'chronicle' ? href('chronicle') : undefined}
            className={wide.includes(kind) ? 'wide-widget' : undefined}
            appearance={['recent', 'npc', 'pins'].includes(kind) ? 'inline' : undefined}
          >
            {body(kind)}
          </Widget>
        ))}
      </Grid>
      {draft && options.some((kind) => !draft.includes(kind)) && (
        <div className="kms-actions">
          {options
            .filter((kind) => !draft.includes(kind))
            .map((kind) => (
              <Button
                key={kind}
                variant="secondary"
                onClick={() => {
                  undo(undefined);
                  setDraft([...draft, kind]);
                }}
              >
                Добавить «{widgetNames[kind]}»
              </Button>
            ))}
        </div>
      )}
    </section>
  );
}
