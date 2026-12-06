import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { z } from 'zod';
import { diceRoll, type DiceRoll, type NoteBlock, type Workspace } from '@kms/contracts';
import { Button, DiceBlock, Icon } from '@kms/ui';
import { request } from '../api';
import { formatTime, rememberPlanScroll, boardPath } from '../boards/api';
import { address } from '../scenarios';

const opened = z.object({ id: z.string(), created: z.boolean() });

/** Opens the session's GM board, creating it on the first open (S08-B5, S09-B1). */
export function useOpenSessionBoard(workspace: string, page: string) {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  return {
    failed,
    open: async () => {
      try {
        const result = await request(
          '/workspaces/' + encodeURIComponent(workspace) + '/sessions/' + encodeURIComponent(page) + '/board',
          opened,
          { method: 'POST' },
        );
        setFailed(false);
        rememberPlanScroll(workspace, page);
        router.history.push(
          address(boardPath(workspace, result.id), result.created ? { created: '1' } : {}),
        );
      } catch {
        setFailed(true);
      }
    },
  };
}

export function SessionBoardButton({ workspace, page }: { workspace: string; page: string }) {
  const board = useOpenSessionBoard(workspace, page);
  return (
    <>
      <Button size="sm" variant="secondary" icon="board" onClick={() => void board.open()}>
        Открыть экран мастера
      </Button>
      {board.failed && (
        <span className="kms-note" role="alert">
          Не удалось открыть доску. Повторите.
        </span>
      )}
    </>
  );
}

/** «Экран мастера: [[Сессия N · экран мастера]]», unresolved until the board exists (S08-B5). */
export function SessionBoardLink({ workspace, page, item }: { workspace: string; page: string; item: NoteBlock }) {
  const board = useOpenSessionBoard(workspace, page);
  const href = item.target ? address(boardPath(workspace, item.target)) : '#';
  return (
    <p className="note-read-text session-board-link">
      Экран мастера:{' '}
      <a
        href={href}
        className={'kms-pagelink' + (item.target ? '' : ' kms-pagelink--missing')}
        aria-label={item.target ? undefined : item.text + ' — ещё не создан, создать'}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          void board.open();
        }}
      >
        <Icon name="board" size={15} strokeWidth={1.6} />
        {item.text}
        {!item.target && (
          <span className="kms-pagelink__note" aria-hidden="true">
            {' (ещё не создан)'}
          </span>
        )}
      </a>
      {board.failed && (
        <span className="kms-note" role="alert">
          {' '}
          Не удалось открыть доску. Повторите.
        </span>
      )}
    </p>
  );
}

function rollView(roll: DiceRoll) {
  return {
    dice: roll.dice,
    modifier: roll.modifier,
    total: roll.total,
    author: roll.author,
    time: formatTime(roll.at),
    expression: roll.expression,
  };
}

/** A dice block on a page: readers roll, editors also change it in place (S09-B6, S09-B20). */
export function PageDiceBlock({
  workspace,
  page,
  item,
  update,
}: {
  workspace: Workspace;
  page: string;
  item: NoteBlock;
  update?: (values: Partial<NoteBlock>) => void;
}) {
  const [rolls, setRolls] = useState<DiceRoll[]>(item.rolls ?? []);
  const [editing, setEditing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [last, ...history] = rolls;
  return (
    <div className="page-dice">
      <DiceBlock
        module="D&D 2024"
        label={item.text || 'Бросок'}
        expression={item.expression ?? '1d20'}
        editing={editing}
        last={last && rollView(last)}
        history={history.map((roll) => ({
          author: roll.author,
          time: formatTime(roll.at),
          expression: roll.expression,
          total: roll.total,
        }))}
        onRoll={async () => {
          try {
            const next = await request(
              '/workspaces/' +
                encodeURIComponent(workspace.id) +
                '/pages/' +
                encodeURIComponent(page) +
                '/dice/' +
                encodeURIComponent(item.id),
              z.array(diceRoll),
              { method: 'POST' },
            );
            setRolls(next);
            setFailed(false);
          } catch {
            setFailed(true);
          }
        }}
        onEdit={update ? () => setEditing(true) : undefined}
        onSave={(values) => {
          update?.({ text: values.label, expression: values.expression });
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
      {failed && (
        <p className="kms-note" role="alert">
          Бросок не выполнен. Сохраните блок и повторите.
        </p>
      )}
    </div>
  );
}
