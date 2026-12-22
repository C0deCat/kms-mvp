import { Button, ChildPages, Icon, RecordCard } from '@kms/ui';
import type { Note, NoteBlock, RecordFilter, Workspace } from '@kms/contracts';
import { SessionRecordingLink } from '../files/create-recording';
import { recordingPath } from '../files/api';
import { address } from '../scenarios';
import { pdfPath } from '../discovery/location';
import { formatPdfRegion, PdfRegionPreview } from '../discovery/pdf-region';
import { materialPath } from '../workspace/home';
import { LinkedRecords } from './session';
import { PageDiceBlock, SessionBoardLink } from './board-blocks';
import { recordProperties } from '../records/model';

export function newBlock(kind: NoteBlock['kind'] = 'text', text = ''): NoteBlock {
  return { id: crypto.randomUUID(), kind, text };
}

export function BlockContent({
  item,
  page,
  data,
  workspace,
  roleOpen,
  toggleRole,
  download,
  updateRecord,
  updateFilter,
  updateBlock,
}: {
  item: NoteBlock;
  page: string;
  data: Note;
  workspace: Workspace;
  roleOpen: boolean;
  toggleRole: () => void;
  download: (id: string, title: string) => void;
  updateRecord: (record: Note['records'][number]) => void;
  updateFilter?: (filter: RecordFilter) => void;
  updateBlock?: (values: Partial<NoteBlock>) => void;
}) {
  switch (item.kind) {
    case 'heading':
      return <h2>{item.text}</h2>;
    case 'bulletList':
    case 'orderedList': {
      const List = item.kind === 'bulletList' ? 'ul' : 'ol';
      return (
        <List className="note-read-list">
          {item.text.split('\n').map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </List>
      );
    }
    case 'page': {
      // F-50: a child page is a block in the body, so it moves among the other blocks.
      const child = data.children.find((entry) => entry.id === item.target);
      return (
        <ChildPages
          label="Вложенная страница"
          items={[
            {
              title: item.text,
              icon: child?.icon ?? 'page',
              href: item.target ? address(materialPath(workspace.id, item.target)) : undefined,
              meta: child?.updated
                ? 'Изменена ' +
                  new Date(child.updated).toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'short',
                  })
                : undefined,
            },
          ]}
        />
      );
    }
    case 'link': {
      // A record opens as a card in its database.
      const record = data.records.find((entry) => 'record:' + entry.id === item.target);
      return item.target ? (
        <a
          href={
            record
              ? address(materialPath(workspace.id, record.database)) + '#record-' + record.id
              : address(materialPath(workspace.id, item.target))
          }
        >
          {item.text}
        </a>
      ) : (
        <span>
          {item.text}
          {item.deleted && <span className="kms-note"> · Страница удалена</span>}
        </span>
      );
    }
    case 'quote': {
      const url =
        item.unavailable || !item.target
          ? undefined
          : item.sourceKind === 'pdf'
            ? address(pdfPath(workspace.id, item.target), {
                page: String(item.page ?? 1),
                ...(item.region ? { region: formatPdfRegion(item.region) } : { mark: item.text }),
              })
            : item.target.startsWith('https://5e.tools/variantrules.html')
              ? item.target
              : undefined;
      return (
        <figure className={'kms-quote' + (item.replaces ? ' kms-quote--replaces' : '')}>
          <Icon name="quote" className="kms-quote__mark" size={20} />
          <blockquote className="kms-quote__text" cite={url}>
            {item.region && <PdfRegionPreview region={item.region} />}
            {item.text}
          </blockquote>
          <figcaption className="kms-quote__foot">
            <span className="kms-quote__src">
              {item.unavailable ? 'Источник недоступен' : item.source}
              {item.page ? ' · с. ' + item.page : ''}
            </span>
            {url && (
              <a className="kms-quote__open" href={url}>
                Открыть в источнике
              </a>
            )}
            {data.canEdit && !item.readOnly && !item.unavailable ? (
              <button
                className="kms-rolebtn"
                type="button"
                aria-haspopup="menu"
                aria-expanded={roleOpen}
                aria-label={
                  'Роль цитаты из ' + item.source + ': ' + (item.replaces ? 'Заменяет' : 'нет')
                }
                onClick={toggleRole}
              >
                Роль: <b>{item.replaces ? 'Заменяет' : 'нет'}</b>
              </button>
            ) : (
              item.replaces && <span className="kms-badge kms-badge--rule">Заменяет</span>
            )}
          </figcaption>
        </figure>
      );
    }
    case 'card': {
      const record = data.records.find((entry) => entry.id === item.target);
      return record ? (
        <RecordCard
          title={record.title}
          callNumber={record.number ?? ''}
          properties={recordProperties(record)}
          href={address(materialPath(workspace.id, record.database)) + '#record-' + record.id}
        />
      ) : null;
    }
    case 'view':
      return item.target ? (
        <LinkedRecords
          db={item.target}
          session={item.source}
          filter={item.filter}
          records={data.records}
          workspace={workspace}
          canEdit={data.canEdit && !item.readOnly && workspace.role === 'owner'}
          onEdit={updateRecord}
          onFilter={updateFilter}
        />
      ) : null;
    case 'recording':
      return (
        <SessionRecordingLink workspace={workspace.id} page={page} block={item.id} name={item.text}
          file={item.target} editable={data.canEdit && !item.readOnly} />
      );
    case 'board':
      return <SessionBoardLink workspace={workspace.id} page={page} item={item} />;
    case 'dice':
      return <PageDiceBlock key={item.id} workspace={workspace} page={page} item={item} update={updateBlock} />;
    case 'attachment':
      return (
        item.target && (
          <div className="kms-attach">
            <Icon name="files" size={21} />
            <Button variant="text" href={item.fileKind === 'audio' ? address(recordingPath(workspace.id, item.target!)) :
                item.target.startsWith('pdf-') ? address(pdfPath(workspace.id, item.target.slice(4))) : undefined}
              onClick={item.fileKind === 'audio' || item.target.startsWith('pdf-') ? undefined : () => download(item.target!, item.text)}>
              {item.text}
            </Button>
            {!!item.fileHiddenFor?.length && <p className="kms-note">Файл недоступен: {item.fileHiddenFor.join(', ')}</p>}
          </div>
        )
      );
    default:
      return item.text ? <p className="note-read-text">{item.text}</p> : null;
  }
}
