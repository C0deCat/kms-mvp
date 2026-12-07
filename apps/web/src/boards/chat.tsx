import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  boardChat,
  chatMessage,
  memberPreferences,
  type Board,
  type ChatMessage,
  type Workspace,
} from '@kms/contracts';
import { ChatPanel } from '@kms/ui';
import { request } from '../api';
import { boardApi, chatChannel, formatTime } from './api';

const preferencesApi = (workspace: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/preferences';

/** The member's pin preference, kept by the server for every chat in the workspace (S09-B10). */
export function useDicePin(workspace: string, member: string) {
  const queryClient = useQueryClient();
  const key = ['preferences', member, workspace];
  const query = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => request(preferencesApi(workspace), memberPreferences, { signal }),
  });
  return {
    pinned: query.data?.dicePinned ?? false,
    change: async (dicePinned: boolean) => {
      queryClient.setQueryData(key, { dicePinned });
      try {
        const next = await request(preferencesApi(workspace), memberPreferences, {
          method: 'PUT',
          body: { dicePinned },
        });
        queryClient.setQueryData(key, next);
      } catch {
        void query.refetch();
      }
    },
  };
}

function audienceLine(board: Board) {
  if (board.private) return 'Видите только вы';
  const names = board.audience;
  const list = names.length > 1 ? names.slice(0, -1).join(', ') + ' и ' + names[names.length - 1] : names[0];
  return list + ' — все, кто может открыть доску';
}

export function BoardChat({
  workspace,
  board,
  member,
  close,
}: {
  workspace: Workspace;
  board: Board;
  member: string;
  close: () => void;
}) {
  const queryClient = useQueryClient();
  const key = ['board-chat', member, workspace.id, board.id];
  const pin = useDicePin(workspace.id, member);
  const [failed, setFailed] = useState(false);
  const chat = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => request(boardApi(workspace.id, board.id) + '/chat', boardChat, { signal }),
  });

  useEffect(() => {
    const channel = new BroadcastChannel(chatChannel(workspace.id, board.id));
    channel.onmessage = () => void queryClient.invalidateQueries({ queryKey: key });
    return () => channel.close();
  }, [workspace.id, board.id, member]);

  async function send(post: { kind: 'text'; text: string } | { kind: 'roll'; expression: string }) {
    try {
      const message = await request(boardApi(workspace.id, board.id) + '/chat', chatMessage, {
        method: 'POST',
        body: { ...post, requestId: crypto.randomUUID() },
      });
      queryClient.setQueryData<ChatMessage[]>(key, (current = []) =>
        current.some((entry) => entry.id === message.id) ? current : [...current, message],
      );
      setFailed(false);
      const channel = new BroadcastChannel(chatChannel(workspace.id, board.id));
      channel.postMessage('posted');
      channel.close();
    } catch {
      setFailed(true);
    }
  }

  const messages = (chat.data ?? []).map((message: ChatMessage) => ({
    kind: message.kind,
    author: message.author,
    you: message.authorId === member,
    time: formatTime(message.at),
    text: message.text,
    label: message.label,
    expression: message.expression,
    dice: message.dice,
    modifier: message.modifier,
    total: message.total,
    module: message.kind === 'roll' ? 'Модуль НРИ' : undefined,
  }));

  return (
    <div
      className="board-chat"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        event.preventDefault();
        event.stopPropagation();
        close();
      }}
    >
      <ChatPanel
        overlay
        audience={audienceLine(board)}
        private={board.private}
        messages={messages}
        dice={board.module ? {} : undefined}
        readOnly={!board.canEdit && !board.audience.length}
        // While the history loads, the panel does not claim that the chat is empty (F-57).
        emptyTitle={chat.isPending ? 'Загружаем сообщения…' : 'Сообщений пока нет'}
        emptyDescription={
          chat.isPending
            ? 'История чата появится через мгновение.'
            : board.private
              ? 'Здесь будут ваши заметки и броски во время игры. Этот чат видите только вы.'
              : undefined
        }
        pinned={board.module ? pin.pinned : undefined}
        onPinChange={board.module ? (next) => void pin.change(next) : undefined}
        onPost={(post) => {
          void send(post);
        }}
        onClose={close}
      />
      {failed && (
        <p className="board-chat__error" role="alert">
          Сообщение не отправлено. Проверьте связь и отправьте ещё раз.
        </p>
      )}
    </div>
  );
}
