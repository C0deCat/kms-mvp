import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  note,
  noteRecord,
  fieldResources,
  pageContent,
  sessionRow,
  type ApiFailure,
  type Note,
  type RecordFilter,
  type Workspace,
} from '@kms/contracts';
import {
  Button,
  DataTable,
  EmptyState,
  Field,
  Notice,
  PageHeader,
  TemplateMenu,
  type DataTableCell,
} from '@kms/ui';
import { z } from 'zod';
import { ApiError, getAccount, request } from '../api';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { NoteEditor } from '../notes/editor';
import { saveSessionMetadata } from '../notes/session';
import { TypedCell } from './typed-fields';
import { CellEditor } from './cell-editor';
import { RecordPane } from './peek';
import { RecordFields } from './record-fields';
import { Actions, DraftFields, PropertyControls, SortControls, ViewControls } from './controls';
import { RecordFilters } from './filter';
import {
  cellFor,
  columnsFor,
  drawCandidates,
  emptyFilter,
  matches,
  recordValue,
  recordStorageKey,
  sessionFilter,
  weightedDraw,
  type Column,
  type RecordRow,
  type Template,
  type View,
} from './model';
import './styles.css';

const createdSession = z.object({ id: z.string(), title: z.string() });
const bulkResults = z.array(noteRecord);
const recordHash = (id: string) => '#record-' + id;
const defaultColumnWidth = (column: Column) =>
  column.id === 'title' ? 198 : column.icon === 'calendar' ? 124 : 146;
const rowControl = (id?: string) =>
  document.getElementById('row-' + id)?.querySelector<HTMLElement>('a, button');

function load<T>(key: string, defaults: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? 'null') as T) ?? defaults;
  } catch {
    return defaults;
  }
}

function defaultViews(source: string, columns: Column[], campaignSession: boolean): View[] {
  const main: View = {
    name:
      source === 'npc' && campaignSession
        ? 'Сессия 14'
        : source === 'encounters'
          ? 'Встречи'
          : 'Все записи',
    columns: columns
      .map(({ id }) => id)
      .filter((id) => source !== 'sessions' || ['title', 'date', 'status'].includes(id)),
    filter: source === 'npc' && campaignSession ? sessionFilter('session-14') : emptyFilter,
    group: '',
    sorts: [],
    widths: {},
    wrap: false,
  };
  if (source === 'sessions')
    return [
      {
        ...main,
        name: 'Предстоящие',
        filter: {
          operator: 'И',
          conditions: [{ property: 'status', operator: 'это', value: 'Запланирована' }],
        },
      },
      main,
    ];
  return source === 'npc'
    ? [
        main,
        {
          ...main,
          name: 'Союзники',
          filter: {
            operator: 'И',
            conditions: [{ property: 'disposition', operator: 'это', value: 'Союзник' }],
          },
        },
      ]
    : [main];
}

function defaultTemplates(source: string): Template[] {
  if (source === 'npc')
    return [
      {
        id: 'npc-basic',
        name: 'НПС · базовый',
        values: { disposition: 'Нейтральное', location: 'Северная переправа' },
        body: 'Добавьте, где найти персонажа, чего он хочет и что готов рассказать.',
      },
    ];
  if (source === 'sessions')
    return [
      { id: 'session-plan', name: 'План сессии', values: { status: 'Запланирована' }, body: '' },
    ];
  return [];
}

export function RecordDatabase({
  source,
  title,
  workspace,
  initial,
  onAccessLost,
}: {
  source: string;
  title: string;
  workspace: Workspace;
  initial: Note;
  onAccessLost: (error: ApiFailure) => void;
}) {
  const editable = workspace.role === 'owner';
  const query = useQueryClient();
  const sessionTable = source === 'sessions';
  const campaignSession = workspace.materials.some(({ id }) => id === 'session-14');
  const key = recordStorageKey(workspace.id, source, getAccount());
  const base = '/workspaces/' + encodeURIComponent(workspace.id);
  const href = (row: RecordRow) =>
    address(materialPath(workspace.id, row.database === 'sessions' ? row.id : row.database)) +
    (row.database === 'sessions' ? '' : recordHash(row.id));
  const [custom, setCustom] = useState<Column[]>(() =>
    editable ? load(key + ':columns', []) : [],
  );
  const [resources, setResources] = useState(
    initial.resources ?? { fields: [], people: [], files: [] },
  );
  const defined = resources.fields.filter((p) => p.database === source);
  const [records, setRecords] = useState(initial.records);
  const [templates, setTemplates] = useState(() =>
    editable ? load(key + ':templates', defaultTemplates(source)) : [],
  );
  const [saved, setSaved] = useState(() =>
    load(key + ':views', defaultViews(source, columnsFor(source, editable), campaignSession)),
  );
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      saved.findIndex(({ name }) => name === new URL(location.href).searchParams.get('view')),
    ),
  );
  const returnKey = key + ':session-return';
  const [returned] = useState<
    { view: View; search?: string; session: string; offset: number } | undefined
  >(() => {
    if (!sessionTable) return undefined;
    try {
      const stored = sessionStorage.getItem(returnKey);
      return stored ? JSON.parse(stored) : undefined;
    } catch {
      return undefined;
    }
  });
  const [view, setView] = useState(() => returned?.view ?? saved[index]);
  const [search, setSearch] = useState<string | undefined>(returned?.search);
  const [selection, setSelection] = useState<string[]>([]);
  const hashRecord = () =>
    location.hash.startsWith('#record-') ? location.hash.slice(8) : undefined;
  const [opened, setOpened] = useState(hashRecord);
  const [expanded, setExpanded] = useState(() => !!hashRecord());
  const [panel, setPanel] = useState<
    'filter' | 'sort' | 'view' | 'property' | 'templates' | 'template' | 'create' | 'bulk'
  >();
  const [filterDraft, setFilterDraft] = useState<RecordFilter>(emptyFilter);
  const [viewDraft, setViewDraft] = useState(view);
  const [property, setProperty] = useState('');
  const [bulkValue, setBulkValue] = useState('');
  const [templateDraft, setTemplateDraft] = useState<Template>();
  const [creation, setCreation] = useState<RecordRow>();
  const [notice, setNotice] = useState('');
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const [drawn, setDrawn] = useState<string>();
  const [bodySave, setBodySave] = useState<'saving' | 'saved' | 'offline'>();
  const [metadataSave, setMetadataSave] = useState<'saving' | 'saved' | 'offline'>();
  const saveState =
    metadataSave && bodySave
      ? [metadataSave, bodySave].includes('offline')
        ? 'offline'
        : [metadataSave, bodySave].includes('saving')
          ? 'saving'
          : 'saved'
      : undefined;
  const table = useRef<HTMLDivElement>(null);
  const controlPanel = useRef<HTMLDivElement>(null);
  const panelTrigger = useRef<HTMLElement | null>(null);
  const opener = useRef(opened);
  const pushed = useRef(false);
  const offset = useRef(0);
  const columns = columnsFor(source, editable)
    .map((column) => custom.find(({ id }) => id === column.id) ?? column)
    .concat(custom.filter(({ id }) => id.startsWith('custom-')))
    .concat(
      defined.map((definition) => ({
        id: definition.id,
        label: definition.label,
        definition,
        icon: definition.type === 'relation' ? 'relation' : 'text',
      })),
    );
  const available = new Map(columns.map((column) => [column.id, column]));
  const shown = [
    'title',
    ...view.columns.filter((id) => id !== 'title'),
    ...defined
      .filter((f) => !view.columns.includes(f.id) && !view.hiddenFields?.includes(f.id))
      .map((f) => f.id),
  ].flatMap((id) => {
    const column = available.get(id);
    return column ? [column] : [];
  });
  const allowed = new Set([...available.keys(), 'session']);
  const sessions = workspace.materials.filter((item) => item.id.startsWith('session-'));
  const localRows = records.filter((row) => row.database === source);
  const sourceRows: RecordRow[] = sessionTable
    ? [...new Map([...sessions.map(sessionRow), ...localRows].map((row) => [row.id, row])).values()]
    : localRows;
  const current = [...sourceRows, ...records].find((row) => row.id === opened);
  const canEditCurrent = editable || !!current?.canEdit;
  // The record's heading is its title field; it writes through the open record's fields (F-46).
  const titleChannel = useRef<(title: string) => void>(undefined);
  const [liveTitle, setLiveTitle] = useState<{ id: string; title: string }>();
  const currentId = current?.id;
  const trackTitle = useCallback(
    (title: string) => {
      if (currentId) setLiveTitle({ id: currentId, title });
    },
    [currentId],
  );
  const needle = search?.trim().toLocaleLowerCase();
  const readable = (row: RecordRow, id: string) =>
    id === 'related'
      ? (records.find((entry) => entry.id === recordValue(row, id))?.title ?? '')
      : recordValue(row, id);
  const ordering = new Intl.Collator('ru', { numeric: true });
  const sort = [
    ...(view.group && allowed.has(view.group) ? [{ property: view.group, descending: false }] : []),
    ...view.sorts,
  ];
  const displayed = sourceRows
    .filter(
      (row) =>
        matches(row, view.filter, allowed) &&
        (!needle ||
          [row.number, ...shown.map(({ id }) => readable(row, id))].some((value) =>
            value?.toLocaleLowerCase().includes(needle),
          )),
    )
    .sort((a, b) => {
      for (const { property, descending } of sort) {
        if (!allowed.has(property)) continue;
        const comparison = ordering.compare(readable(a, property), readable(b, property));
        if (comparison) return descending ? -comparison : comparison;
      }
      return 0;
    });
  const selected = displayed.filter((row) => selection.includes(row.id));
  const eligible = drawCandidates(displayed, records);
  const recordPath =
    current && current.database !== 'sessions'
      ? base + '/records/' + encodeURIComponent(current.id) + '/page'
      : undefined;
  const description = useQuery({
    queryKey: ['record-body', workspace.id, getAccount(), recordPath],
    queryFn: ({ signal }) => request(recordPath!, note, { signal }),
    enabled: !!recordPath,
    staleTime: 0,
    gcTime: 0,
  });
  const sessionPath = current?.database === 'sessions' ? base + '/pages/' + current.id : undefined;
  const plan = useQuery({
    queryKey: ['session-peek', workspace.id, getAccount(), sessionPath],
    queryFn: ({ signal }) => request(sessionPath!, pageContent, { signal }),
    enabled: !!sessionPath,
    gcTime: 0,
  });

  useEffect(() => {
    const error = plan.error ?? description.error;
    if (error instanceof ApiError && error.data.code === 'revoked') onAccessLost(error.data);
  }, [plan.error, description.error, onAccessLost]);
  useEffect(() => {
    const restore = () => {
      const id = hashRecord();
      setExpanded(!!id);
      setOpened(id);
      if (!id) restoreFocus();
    };
    window.addEventListener('popstate', restore);
    const returnId = new URL(location.href).searchParams.get('session') ?? returned?.session;
    if (returned) {
      sessionStorage.removeItem(returnKey);
      offset.current = returned.offset;
      opener.current = returnId;
    }
    if (returnId) restoreFocus();
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function restoreFocus() {
    requestAnimationFrame(() => {
      const scroll = table.current?.querySelector('.kms-record-table-wrap');
      if (scroll) scroll.scrollLeft = offset.current;
      rowControl(opener.current)?.focus({ preventScroll: true });
    });
  }
  function open(row: RecordRow, event?: MouseEvent) {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    opener.current = row.id;
    offset.current = table.current?.querySelector('.kms-record-table-wrap')?.scrollLeft ?? 0;
    setOpened(row.id);
    setExpanded(false);
  }
  function close() {
    if (expanded && pushed.current) {
      pushed.current = false;
      history.back();
      return;
    }
    if (expanded) history.replaceState(history.state, '', location.pathname + location.search);
    setOpened(undefined);
    setExpanded(false);
    restoreFocus();
  }
  function expand() {
    if (!current) return;
    pushed.current = true;
    history.pushState(history.state, '', recordHash(current.id));
    setExpanded(true);
  }
  function switchView(next: View, nextIndex: number) {
    setView(next);
    setIndex(nextIndex);
    setSelection([]);
    const url = new URL(location.href);
    url.searchParams.set('view', next.name);
    history.replaceState(history.state, '', url);
  }
  function keepView() {
    const next = { ...viewDraft, name: viewDraft.name.trim() };
    if (!next.name) return;
    const existing = saved.findIndex((entry) => entry.name === next.name);
    const views =
      existing < 0 ? [...saved, next] : saved.map((entry, i) => (i === existing ? next : entry));
    localStorage.setItem(key + ':views', JSON.stringify(views));
    setSaved(views);
    switchView(next, existing < 0 ? views.length - 1 : existing);
    setPanel(undefined);
  }

  function keepRecord(row: RecordRow) {
    setRecords((entries) =>
      entries.some(({ id }) => id === row.id)
        ? entries.map((entry) => (entry.id === row.id ? row : entry))
        : [...entries, row],
    );
  }
  async function refreshFields() {
    const result = await request(base + '/pages/' + encodeURIComponent(source), pageContent);
    if (result.note) setRecords(result.note.records);
  }
  function configureChoice(row: RecordRow, id: string) {
    return async (options: import('@kms/ui').ChoiceOption[]) => {
      const result = await request(base + '/records/' + encodeURIComponent(row.id), noteRecord, {
        method: 'PUT',
        body: { configure: { property: id, options } },
      });
      setRecords((previous) =>
        previous.map((entry) =>
          entry.database === row.database ? { ...entry, choiceLayout: result.choiceLayout } : entry,
        ),
      );
    };
  }
  async function update(row: RecordRow, previous: RecordRow) {
    try {
      if (row.database === 'sessions') {
        keepRecord(await saveSessionMetadata(workspace.id, row, previous));
        void query.invalidateQueries({ queryKey: ['workspace', getAccount(), workspace.id] });
        return;
      }
      const values = Object.fromEntries(
        Object.entries(row.values ?? {}).filter(([id, value]) => previous.values?.[id] !== value),
      );
      keepRecord(
        await request(base + '/records/' + encodeURIComponent(row.id), noteRecord, {
          method: 'PUT',
          body: {
            title: row.title === previous.title ? undefined : row.title,
            body: row.body === previous.body ? undefined : row.body,
            values,
          },
        }),
      );
      if (resources.fields.length) await refreshFields();
    } catch (error) {
      if (error instanceof ApiError && error.data.code === 'revoked') onAccessLost(error.data);
      throw error;
    }
  }

  function viewSession(filter: RecordFilter) {
    const condition = filter.conditions.find(
      (entry) =>
        !('conditions' in entry) && entry.property === 'session' && entry.operator === 'это',
    );
    return condition && !('conditions' in condition) && condition.value
      ? condition.value
      : undefined;
  }
  function startCreation(template?: Template) {
    if (sessionTable) {
      void createSession(template);
      return;
    }
    setCreation({
      id: '',
      database: source,
      title: '',
      values: { ...template?.values },
      body: template?.body,
      // A record created in a view filtered to one session joins that session, so it stays in the view.
      session: viewSession(view.filter),
    });
    setPanel('create');
    setFailure('');
  }
  async function createSession(template?: Template) {
    if (busy) return;
    setBusy(true);
    setFailure('');
    try {
      const result = await request(base + '/sessions', createdSession, {
        method: 'POST',
        body: {
          blank: !template,
          introduction: template?.body,
          date: template?.values.date,
          status: template?.values.status,
          values: template?.values,
        },
      });
      location.assign(address(materialPath(workspace.id, result.id)));
    } catch {
      setFailure('Не удалось создать сессию. Попробуйте ещё раз.');
      setBusy(false);
    }
  }
  async function createRecord() {
    if (!creation?.title.trim() || busy) return;
    setBusy(true);
    setFailure('');
    try {
      const result = await request(base + '/records', noteRecord, {
        method: 'POST',
        body: creation,
      });
      keepRecord(result);
      setPanel(undefined);
      open(result);
    } catch {
      setFailure('Не удалось создать запись');
    } finally {
      setBusy(false);
    }
  }
  async function bulk(action: 'duplicate' | 'property') {
    if (!selected.length || busy) return;
    setBusy(true);
    setFailure('');
    try {
      const changes = await request(base + '/records/bulk', bulkResults, {
        method: 'POST',
        body: {
          ids: selected.map(({ id }) => id),
          database: source,
          action,
          property,
          value: bulkValue,
        },
      });
      changes.forEach(keepRecord);
      if (resources.fields.length) await refreshFields();
      if (sessionTable)
        void query.invalidateQueries({ queryKey: ['workspace', getAccount(), workspace.id] });
      setNotice(
        (action === 'duplicate' ? 'Дублировано записей: ' : 'Обновлено записей: ') + changes.length,
      );
      setSelection([]);
      setPanel(undefined);
      requestAnimationFrame(() =>
        table.current?.querySelector<HTMLElement>('.kms-record-table-wrap')?.focus(),
      );
    } catch {
      setFailure('Не удалось изменить выбранные записи');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (panel) {
      controlPanel.current
        ?.querySelector<HTMLElement>('input, select, button')
        ?.focus({ preventScroll: true });
    }
  }, [panel]);

  const finish = () => {
    setPanel(undefined);
    requestAnimationFrame(() => panelTrigger.current?.focus({ preventScroll: true }));
  };
  const toggle = (name: typeof panel) => {
    setFailure('');
    if (panel === name) {
      finish();
      return;
    }
    panelTrigger.current = document.activeElement as HTMLElement;
    setPanel(name);
  };
  const storeProperty = (id: string, label: string) => {
    const next = {
      id: id || 'custom-' + crypto.randomUUID(),
      label,
      icon: available.get(id)?.icon ?? 'text',
    };
    const definitions = [...custom.filter((entry) => entry.id !== next.id), next];
    localStorage.setItem(key + ':columns', JSON.stringify(definitions));
    setCustom(definitions);
    if (!id) setView((previous) => ({ ...previous, columns: [...previous.columns, next.id] }));
  };
  async function saveDefinition(field: import('@kms/contracts').RecordProperty) {
    const result = await request(
      base + '/fields',
      z.object({ resources: fieldResources, records: z.array(noteRecord) }),
      { method: 'PUT', body: field },
    );
    setResources(result.resources);
    setRecords(result.records);
    if (!available.has(field.id))
      setView((prev) => ({ ...prev, columns: [...prev.columns, field.id] }));
  }
  const nonTitle = columns.filter(({ id }) => id !== 'title');
  const groupLabels = Object.fromEntries(
    displayed.flatMap((row, i) => {
      if (!view.group || !allowed.has(view.group)) return [];
      const label = recordValue(row, view.group);
      return !i || label !== recordValue(displayed[i - 1], view.group)
        ? [[i, label || 'Без значения']]
        : [];
    }),
  );

  // Table and pane rendering follow below.
  return (
    <div className={'record-database' + (expanded && current ? ' record-database--expanded' : '')}>
      <div className="record-database__table" ref={table} hidden={!!(expanded && current)}>
        <PageHeader
          title={title}
          breadcrumbs={[{ text: 'Базы' }, { text: title }]}
          access={false}
          menu={false}
          actions={
            source === 'encounters' && (
              <Button
                icon="dice"
                unavailable={!eligible.length}
                hint={
                  eligible.length
                    ? 'Чем выше вес, тем вероятнее встреча.'
                    : 'Добавьте строку с положительным весом и связанной карточкой.'
                }
                onClick={() => {
                  const result = weightedDraw(eligible);
                  if (!result) return;
                  setDrawn(result.row.title);
                  open(result.target);
                }}
              >
                Бросить
              </Button>
            )
          }
        />
        {drawn && <Notice title={'Выпало: ' + drawn} icon="check" />}
        {!!notice && <p role="status">{notice}</p>}
        {failure && <p role="alert">{failure}</p>}
        <DataTable
          flush={false}
          minWidth={Math.max(
            360,
            shown.reduce(
              (width, column) => width + (view.widths[column.id] ?? defaultColumnWidth(column)),
              editable ? 48 : 0,
            ),
          )}
          wrap={view.wrap}
          groupLabels={groupLabels}
          columns={shown.map((column) => ({
            label: column.label,
            icon: column.icon,
            width: view.widths[column.id] ?? defaultColumnWidth(column),
            onOpen:
              editable && column.id !== 'title' && !column.definition?.inverse
                ? () => {
                    setProperty(column.id);
                    toggle('property');
                  }
                : undefined,
            onResize: editable
              ? (width) =>
                  setView((previous) => ({
                    ...previous,
                    widths: {
                      ...previous.widths,
                      [column.id]: Math.min(520, Math.max(96, Math.round(width))),
                    },
                  }))
              : undefined,
          }))}
          renderCell={(i, j, content) => {
            const row = displayed[i];
            const column = shown[j];
            if (column.definition)
              return (
                <TypedCell
                  configure={configureChoice(row, column.id)}
                  key={row.id + column.id}
                  p={column.definition}
                  row={row}
                  rows={records}
                  r={resources}
                  href={href}
                  save={editable ? update : undefined}
                />
              );
            if (
              !(editable || row.canEdit) ||
              !(
                (source === 'npc' && ['meeting', 'disposition', 'tags'].includes(column.id)) ||
                (sessionTable && column.id === 'date')
              )
            )
              return content;
            return (
              <CellEditor
                key={row.id + ':' + column.id}
                row={row}
                column={column}
                records={sourceRows}
                save={update}
                configure={editable ? configureChoice(row, column.id) : undefined}
              >
                {content}
              </CellEditor>
            );
          }}
          rows={displayed.map((row): DataTableCell[] =>
            shown.map((column) =>
              column.id === 'title'
                ? {
                    kind: 'title',
                    icon: 'card',
                    text: row.title,
                    href: href(row),
                    openId: 'row-' + row.id,
                    onOpen: (event) => open(row, event),
                  }
                : cellFor(row, column, records, href),
            ),
          )}
          database={{
            label: title,
            readOnly: !editable,
            selectable: true,
            openRow: displayed.findIndex(({ id }) => id === current?.id),
            selectedRows: displayed.flatMap((row, index) =>
              selection.includes(row.id) ? [index] : [],
            ),
            onSelectAll: (event) =>
              setSelection(event.target.checked ? displayed.map(({ id }) => id) : []),
            onSelectRow: (i, checked) =>
              setSelection((ids) =>
                checked
                  ? [...new Set([...ids, displayed[i].id])]
                  : ids.filter((id) => id !== displayed[i].id),
              ),
            selection: {
              onClear: () => {
                setSelection([]);
                table.current
                  ?.querySelector<HTMLElement>('input[aria-label="Выбрать все видимые записи"]')
                  ?.focus();
              },
              actions: [
                {
                  label: 'Изменить свойство',
                  onClick: () => {
                    setProperty(nonTitle[0]?.id ?? '');
                    setBulkValue('');
                    toggle('bulk');
                  },
                },
                { label: 'Дублировать', onClick: () => void bulk('duplicate') },
              ],
            },
            addProperty: editable,
            onAddProperty: () => {
              setProperty('');
              toggle('property');
            },
            tabs: saved.map((entry, i) => ({
              label: entry.name,
              active: i === index,
              onClick: () => {
                switchView(entry, i);
                finish();
              },
            })),
            tools: [
              {
                label: 'Поиск',
                icon: 'search',
                active: search !== undefined,
                onClick: () => {
                  setSearch(search === undefined ? '' : undefined);
                  setSelection([]);
                },
              },
              {
                label: 'Фильтр',
                icon: 'filter',
                active: panel === 'filter',
                onClick: () => {
                  setFilterDraft(view.filter);
                  toggle('filter');
                },
              },
              {
                label: 'Сортировка',
                icon: 'list',
                active: panel === 'sort',
                onClick: () => {
                  setViewDraft(view);
                  toggle('sort');
                },
              },
              {
                label: 'Вид',
                icon: 'settings',
                active: panel === 'view',
                onClick: () => {
                  setViewDraft(view);
                  toggle('view');
                },
              },
            ],
            search,
            onSearch: (value) => {
              setSearch(value);
              setSelection([]);
            },
            filters: view.filter.conditions.length
              ? [
                  {
                    label:
                      view.filter === saved[0].filter && source === 'npc'
                        ? 'Сессия: Сессия 14'
                        : 'Условия: ' + view.filter.conditions.length,
                    onClick: () => {
                      setFilterDraft(view.filter);
                      toggle('filter');
                    },
                  },
                ]
              : [],
            onClearFilters: () => {
              setView({ ...view, filter: emptyFilter });
              setSelection([]);
            },
            newLabel: 'Новая',
            onNew: () => startCreation(),
            onTemplates: () => toggle('templates'),
            menuOpen: panel === 'templates',
            calculations: shown.map(({ id }) => {
              if (id === 'title') return { label: 'Количество', value: displayed.length };
              if (id === 'sessions')
                return {
                  label: 'Сумма',
                  value: displayed.reduce(
                    (sum, row) => sum + (Number(recordValue(row, id)) || 0),
                    0,
                  ),
                };
              if (id === 'weight')
                return {
                  label: 'Сумма весов',
                  value: eligible.reduce((sum, row) => sum + row.weight, 0),
                };
              return null;
            }),
          }}
        />
        {!displayed.length && (
          <EmptyState
            title={sourceRows.length ? 'Записи не найдены' : 'Таблица пуста'}
            description={sourceRows.length ? 'Измените запрос или сбросьте фильтры.' : undefined}
          />
        )}
        {panel && (
          <div
            className="record-database__panel"
            ref={controlPanel}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                finish();
              }
            }}
          >
            {panel === 'filter' && (
              <RecordFilters
                draft={filterDraft}
                columns={columns}
                sessions={sessions.map((entry) => ({ value: entry.id, label: entry.title }))}
                onChange={setFilterDraft}
                onCancel={finish}
                onApply={() => {
                  setView({ ...view, filter: filterDraft });
                  setSelection([]);
                  finish();
                }}
              />
            )}
            {panel === 'sort' && (
              <SortControls
                columns={columns}
                draft={viewDraft}
                change={setViewDraft}
                apply={() => {
                  setView(viewDraft);
                  finish();
                }}
                cancel={finish}
              />
            )}
            {panel === 'view' && (
              <ViewControls
                columns={nonTitle}
                draft={viewDraft}
                change={setViewDraft}
                apply={keepView}
                cancel={finish}
              />
            )}
            {panel === 'property' && (
              <PropertyControls
                key={property}
                source={source}
                resources={resources}
                workspace={workspace}
                column={available.get(property)}
                cancel={finish}
                changeOrder={(offset) => {
                  const order = shown.slice(1).map((c) => c.id);
                  const i = order.indexOf(property);
                  if (i < 0 || i + offset < 0 || i + offset >= order.length) return;
                  [order[i], order[i + offset]] = [order[i + offset], order[i]];
                  setView({ ...view, columns: ['title', ...order] });
                }}
                hide={() => {
                  setView({
                    ...view,
                    hiddenFields: [...(view.hiddenFields ?? []), property],
                    columns: view.columns.filter((id) => id !== property),
                  });
                  finish();
                }}
                save={async (label, field) => {
                  if (field) await saveDefinition(field);
                  else storeProperty(property, label);
                  finish();
                }}
              />
            )}
            {panel === 'templates' && (
              <TemplateMenu
                onBlank={() => startCreation()}
                onCreateTemplate={() => {
                  setTemplateDraft({ id: crypto.randomUUID(), name: '', body: '', values: {} });
                  setPanel('template');
                }}
                items={templates.map((template) => ({
                  name: template.name,
                  onCreate: () => startCreation(template),
                  onEdit: () => {
                    setTemplateDraft(template);
                    setPanel('template');
                  },
                }))}
              />
            )}
            {panel === 'template' && templateDraft && (
              <section className="kms-dbpanel" aria-label="Шаблон записи">
                <Field
                  label="Название шаблона"
                  value={templateDraft.name}
                  controlled
                  onChange={(e) => setTemplateDraft({ ...templateDraft, name: e.target.value })}
                />
                <DraftFields
                  columns={nonTitle.filter((c) => !c.definition)}
                  values={templateDraft.values}
                  body={templateDraft.body}
                  records={records}
                  onChange={(values, body) => setTemplateDraft({ ...templateDraft, values, body })}
                />
                <Actions
                  apply="Сохранить шаблон"
                  disabled={!templateDraft.name.trim()}
                  onApply={() => {
                    const next = [
                      ...templates.filter(({ id }) => id !== templateDraft.id),
                      { ...templateDraft, name: templateDraft.name.trim() },
                    ];
                    localStorage.setItem(key + ':templates', JSON.stringify(next));
                    setTemplates(next);
                    finish();
                  }}
                  cancel={finish}
                />
              </section>
            )}
            {panel === 'create' && creation && (
              <section className="kms-dbpanel" aria-label="Новая запись">
                <Field
                  label="Название записи"
                  value={creation.title}
                  controlled
                  onChange={(e) => setCreation({ ...creation, title: e.target.value })}
                />
                <DraftFields
                  columns={nonTitle.filter((c) => !c.definition)}
                  values={creation.values ?? {}}
                  body={creation.body ?? ''}
                  records={records}
                  onChange={(values, body) => setCreation({ ...creation, values, body })}
                />
                <Actions
                  apply="Создать запись"
                  disabled={busy || !creation.title.trim()}
                  onApply={() => void createRecord()}
                  cancel={finish}
                />
              </section>
            )}
            {panel === 'bulk' && (
              <section className="kms-dbpanel" aria-label="Изменить выбранные записи">
                <Field
                  kind="select"
                  label="Свойство"
                  options={nonTitle
                    .filter((c) => !c.definition)
                    .map(({ id, label }) => ({ value: id, label }))}
                  value={property}
                  controlled
                  onChange={(e) => setProperty(e.target.value)}
                />
                <Field
                  label="Значение"
                  value={bulkValue}
                  controlled
                  onChange={(e) => setBulkValue(e.target.value)}
                />
                <Actions
                  apply="Применить"
                  disabled={busy || !property}
                  onApply={() => void bulk('property')}
                  cancel={finish}
                />
              </section>
            )}
          </div>
        )}
        {opened && !current && <EmptyState title="Запись недоступна" />}
      </div>
      {current && (
        <RecordPane
          key={current.id}
          title={liveTitle?.id === current.id ? liveTitle.title : current.title}
          titleLabel={current.database === 'sessions' ? 'Название сессии' : 'Название записи'}
          onTitleChange={canEditCurrent ? (title) => titleChannel.current?.(title) : undefined}
          expanded={expanded}
          save={
            canEditCurrent && (sessionPath ? plan.data : description.data) ? saveState : undefined
          }
          onClose={close}
          onExpand={
            current.database === 'sessions'
              ? () =>
                  sessionStorage.setItem(
                    returnKey,
                    JSON.stringify({ view, search, session: current.id, offset: offset.current }),
                  )
              : expand
          }
          expandHref={
            current.database === 'sessions'
              ? address(materialPath(workspace.id, current.id), { sessions: 'yes' })
              : undefined
          }
        >
          {sessionPath ? (
            <>
              <RecordFields
                row={current}
                titleLabel="Название сессии"
                columns={columns}
                records={records}
                href={href}
                editable={canEditCurrent}
                onSave={update}
                onSaveState={setMetadataSave}
                titleChannel={titleChannel}
                onTitle={trackTitle}
                onAdd={(label) => storeProperty('', label)}
              />
              {plan.data?.note ? (
                <NoteEditor
                  initial={plan.data.note}
                  title={current.title}
                  id={current.id}
                  workspace={workspace}
                  path={sessionPath}
                  onAccessLost={onAccessLost}
                  onSaveState={setBodySave}
                  embedded
                />
              ) : (
                <p role="status">{plan.isError ? 'План недоступен' : 'Открываем план…'}</p>
              )}
            </>
          ) : (
            <>
              <RecordFields
                row={current}
                resources={resources}
                schemaOwner={editable}
                configure={configureChoice}
                definitionForm={
                  editable && current.database === source
                    ? (cancel) => (
                        <PropertyControls
                          source={source}
                          workspace={workspace}
                          resources={resources}
                          hide={cancel}
                          changeOrder={cancel}
                          cancel={cancel}
                          save={async (_, field) => {
                            if (field) await saveDefinition(field);
                            cancel();
                          }}
                        />
                      )
                    : undefined
                }
                columns={
                  current.database === source ? columns : columnsFor(current.database, editable)
                }
                records={records}
                href={href}
                editable={canEditCurrent}
                onSave={update}
                onSaveState={setMetadataSave}
                titleChannel={titleChannel}
                onTitle={trackTitle}
                onAdd={
                  editable && current.database === source
                    ? (label) => storeProperty('', label)
                    : undefined
                }
              />
              <h3>История</h3>
              {description.data && recordPath ? (
                <NoteEditor
                  initial={description.data}
                  title={current.title}
                  id={'record:' + current.id}
                  workspace={workspace}
                  path={recordPath}
                  onAccessLost={onAccessLost}
                  onSaveState={setBodySave}
                  embedded
                />
              ) : (
                <p role="status">
                  {description.isError ? 'Запись недоступна' : 'Открываем запись…'}
                </p>
              )}
            </>
          )}
        </RecordPane>
      )}
    </div>
  );
}
