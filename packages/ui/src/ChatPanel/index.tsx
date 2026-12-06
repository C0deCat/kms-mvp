import * as React from 'react';
import { Button } from '../Button/index';
import { ChatMessage } from '../ChatMessage/index';
import { DiceComposer } from '../DiceComposer/index';
import { EmptyState } from '../EmptyState/index';
import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { ChatMessageProps, ChatPanelProps } from '../types';

export var ROLL_ERROR =
  'Нужен вид NdM+K, например 2d20+5. Укажите от 1 до 100 кубиков, от 2 до 1000 граней и целый модификатор.';

export function parseRoll(expression: string) {
  var match = expression
    .trim()
    .replace(/−/g, '-')
    .match(/^(\d+)d(\d+)([+-]\d+)?$/i);
  if (!match) return null;
  var count = Number(match[1]);
  var sides = Number(match[2]);
  var modifier = Number(match[3] || 0);
  if (count < 1 || count > 100 || sides < 2 || sides > 1000 || !Number.isSafeInteger(modifier))
    return null;
  return { expression: match[0], count: count, sides: sides, modifier: modifier };
}

// Local workbench demonstration. The production service validates and rolls on the server.
export function previewRoll(
  expression: string,
): Required<Pick<ChatMessageProps, 'kind' | 'expression' | 'dice' | 'modifier' | 'total'>> | null {
  const parsed = parseRoll(expression);
  if (!parsed) return null;
  var dice = Array.from({ length: parsed.count }, function () {
    return 1 + Math.floor(Math.random() * parsed.sides);
  });
  var total = dice.reduce(function (sum, value) {
    return sum + value;
  }, parsed.modifier);
  if (!Number.isSafeInteger(total)) return null;
  return {
    kind: 'roll',
    expression: parsed.expression,
    dice: dice,
    modifier: parsed.modifier,
    total: total,
  };
}

// Availability belongs to the module. Visibility and pinning belong to the member using the chat.
export function ChatPanel(props: ChatPanelProps) {
  var id = React.useId();
  var dice = props.dice;
  var canRoll = !!dice && !props.readOnly;
  var preferenceKey = props.preferenceKey ? 'kms:preview:dice-pin:' + props.preferenceKey : '';
  var [storedPin, setPinned] = React.useState(function () {
    if (dice && dice.view === 'pinned') return true;
    if (!canRoll || !preferenceKey) return false;
    try {
      return window.localStorage.getItem(preferenceKey) === 'true';
    } catch (_) {
      return false;
    }
  });
  var pinned = props.pinned !== undefined && canRoll ? props.pinned : storedPin;
  var [temporary, setTemporary] = React.useState(!!dice && dice.view === 'temporary');
  var [menu, setMenu] = React.useState(!!(dice && dice.menuOpen));
  var [focusRequest, setFocusRequest] = React.useState(0);
  var phone = props.layout === 'phone';
  var conversationKey = props.conversationKey ? 'kms:preview:chat:' + props.conversationKey : '';
  var draftKey = phone && conversationKey ? conversationKey + ':draft' : '';
  var [draft, setDraft] = React.useState(function () {
    if (props.draft !== undefined) return props.draft;
    try {
      return draftKey ? window.sessionStorage.getItem(draftKey) || '' : '';
    } catch (_) {
      return '';
    }
  });
  var [draftError, setDraftError] = React.useState(props.draftError || '');
  var [diceError, setDiceError] = React.useState(dice && dice.error);
  var [rollsOnly, setRollsOnly] = React.useState(props.filter === 'rolls');
  var [posted, setPosted] = React.useState<ChatMessageProps[]>(function () {
    if (!conversationKey) return [];
    try {
      return JSON.parse(window.sessionStorage.getItem(conversationKey) ?? 'null') || [];
    } catch (_) {
      return [];
    }
  });
  var messages = (props.messages || []).concat(posted);
  var menuRef = React.useRef<HTMLDivElement>(null);
  var messageRef = React.useRef<HTMLTextAreaElement>(null);
  var logRef = React.useRef<HTMLOListElement>(null);
  var messageCount = React.useRef(phone ? -1 : messages.length);
  var visible = canRoll && (pinned || temporary);
  var shown = rollsOnly
    ? messages.filter(function (m) {
        return m.kind === 'roll';
      })
    : messages;

  React.useEffect(
    function () {
      if (messages.length > messageCount.current && logRef.current)
        logRef.current.scrollTop = logRef.current.scrollHeight;
      messageCount.current = messages.length;
    },
    [messages.length],
  );

  React.useEffect(
    function () {
      if (!draftKey) return;
      try {
        window.sessionStorage.setItem(draftKey, draft);
      } catch (_) {
        /* Preview only. */
      }
    },
    [draftKey, draft],
  );

  function openDice() {
    setMenu(false);
    setTemporary(!pinned);
    setFocusRequest(function (request) {
      return request + 1;
    });
  }

  function closeDice() {
    setTemporary(false);
    setDiceError('');
    messageRef.current?.focus();
  }

  function changePin() {
    var next = !pinned;
    setMenu(false);
    setTemporary(false);
    if (props.onPinChange) props.onPinChange(next);
    else setPinned(next);
    if (preferenceKey && !props.onPinChange) {
      try {
        window.localStorage.setItem(preferenceKey, String(next));
      } catch (_) {
        /* Storage can be disabled in the preview. */
      }
    }
    if (next)
      setFocusRequest(function (request) {
        return request + 1;
      });
    else {
      setDiceError('');
      messageRef.current?.focus();
    }
  }

  React.useEffect(
    function () {
      if (!conversationKey) return;
      try {
        window.sessionStorage.setItem(conversationKey, JSON.stringify(posted));
      } catch (_) {
        /* Storage can be disabled in the preview. */
      }
    },
    [conversationKey, posted],
  );

  function post(message: Omit<ChatMessageProps, 'time'>) {
    if (props.onPost) {
      return props.onPost(
        message.kind === 'roll'
          ? { kind: 'roll', expression: message.expression || '' }
          : { kind: 'text', text: String(message.text || '') },
      );
    }
    var time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    setPosted(function (previous) {
      return previous.concat(
        Object.assign({ author: props.author || 'Вика', you: true, time: time }, message),
      );
    });
  }

  function roll(expression: string, showError: (error: string) => void) {
    // The application sends the validated expression and the server rolls (S09-B9).
    var parsed = parseRoll(expression);
    var result = props.onPost
      ? parsed && { kind: 'roll' as const, expression: parsed.expression }
      : previewRoll(expression);
    if (!result) {
      showError(ROLL_ERROR);
      return false;
    }
    if (post(result) === false) return false;
    closeDice();
    return true;
  }

  function submitMessage(event: React.SyntheticEvent) {
    event.preventDefault();
    var text = draft.trim();
    if (!text) return;
    var command = canRoll ? text.match(/^\/roll(?:\s+([\s\S]+))?$/) : null;
    if (command) {
      if (!command[1]) openDice();
      else if (!roll(command[1], setDraftError)) {
        messageRef.current?.focus();
        return;
      }
    } else {
      if (post({ kind: 'text', text: text }) === false) return;
      setRollsOnly(false);
    }
    setDraft('');
    setDraftError('');
  }

  function escape(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape') return;
    if (menu) {
      setMenu(false);
      menuRef.current?.querySelector<HTMLElement>('button')?.focus();
    } else if (visible && !pinned) closeDice();
    else return;
    event.stopPropagation();
  }

  return (
    <aside
      className={cx('kms-chat', props.overlay && 'kms-chat--overlay', phone && 'kms-chat--phone')}
      aria-labelledby={id}
      onKeyDown={escape}
    >
      <div className={'kms-chat__head'}>
        <div>
          <h2 id={id} className={'kms-chat__title'}>
            {props.title || 'Чат'}
          </h2>
          <p className={'kms-chat__audience'}>
            <Icon name={props.private ? 'lock' : 'users'} size={14} />
            {props.audience || 'Все, кто может открыть доску'}
          </p>
        </div>
        <div className={'kms-chat__actions'}>
          {canRoll ? (
            <div className={'kms-chat__options'} ref={menuRef}>
              <Button
                variant={'ghost'}
                size={'sm'}
                icon={'dots'}
                iconOnly={true}
                ariaLabel={'Меню чата'}
                controls={menu ? id + '-options' : undefined}
                expanded={menu}
                onClick={function () {
                  setMenu(!menu);
                }}
              />
              {menu ? (
                <div
                  id={id + '-options'}
                  className={'kms-menu kms-chat__menu'}
                  role={'group'}
                  aria-label={'Действия в чате'}
                >
                  <Button variant={'ghost'} size={'sm'} icon={'dice'} onClick={openDice}>
                    {'Открыть бросок кубиков'}
                    <kbd>{'/roll'}</kbd>
                  </Button>
                  <Button variant={'ghost'} size={'sm'} icon={'pin'} onClick={changePin}>
                    {pinned ? 'Открепить в чатах пространства' : 'Закрепить в чатах пространства'}
                  </Button>
                </div>
              ) : null}
            </div>
          ) : null}
          <Button
            variant={'ghost'}
            size={'sm'}
            icon={'close'}
            iconOnly={true}
            ariaLabel={'Закрыть чат'}
            href={props.closeHref}
            onClick={props.onClose}
          />
        </div>
      </div>
      {dice ? (
        <div className={'kms-chat__filter'} role={'group'} aria-label={'Показать в чате'}>
          <button
            type={'button'}
            aria-pressed={!rollsOnly}
            onClick={function () {
              setRollsOnly(false);
            }}
          >
            {'Все сообщения'}
          </button>
          <button
            type={'button'}
            aria-pressed={rollsOnly}
            onClick={function () {
              setRollsOnly(true);
            }}
          >
            <Icon name={'dice'} size={14} />
            {'Только броски'}
          </button>
        </div>
      ) : null}
      {shown.length ? (
        <ol
          ref={logRef}
          className={'kms-chat__log'}
          role={'log'}
          aria-label={rollsOnly ? 'Броски' : 'Сообщения'}
        >
          {shown.map(function (m, i) {
            return h(ChatMessage, Object.assign({ key: i }, m));
          })}
        </ol>
      ) : (
        <div className={'kms-chat__log'}>
          <EmptyState
            icon={rollsOnly ? 'dice' : 'chat'}
            title={rollsOnly ? 'Бросков пока нет' : props.emptyTitle || 'Сообщений пока нет'}
            description={
              rollsOnly
                ? undefined
                : props.emptyDescription ||
                  'Напишите первым. Сообщения видят все, кто может открыть доску.'
            }
          />
        </div>
      )}
      <div className={'kms-chat__composer'}>
        {visible
          ? h(
              DiceComposer,
              Object.assign({}, dice, {
                error: diceError,
                pinned: pinned,
                focusRequest: focusRequest,
                onClose: pinned ? undefined : closeDice,
                onEdit: function () {
                  setDiceError('');
                },
                onRoll: function (expression: string) {
                  return roll(expression, setDiceError);
                },
              }),
            )
          : null}
        {props.readOnly ? (
          <p className={'kms-note'}>
            {props.readOnlyNote || 'Писать в чат могут участники с доступом к доске.'}
          </p>
        ) : (
          <form className={'kms-chat__write'} onSubmit={submitMessage}>
            <div className={'kms-chat__draft'}>
              <label htmlFor={id + '-m'} className={'kms-vh'}>
                {'Сообщение'}
              </label>
              <textarea
                id={id + '-m'}
                ref={messageRef}
                className={cx('kms-chat__input', draftError && 'kms-chat__input--error')}
                rows={2}
                placeholder={'Сообщение в чат доски'}
                value={draft}
                aria-invalid={draftError ? 'true' : undefined}
                aria-describedby={draftError ? id + '-error' : undefined}
                onChange={function (event) {
                  setDraft(event.target.value);
                  setDraftError('');
                }}
                onKeyDown={function (event) {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing)
                    submitMessage(event);
                }}
              />
              {draftError ? (
                <p
                  id={id + '-error'}
                  className={'kms-dicecomposer__help kms-dicecomposer__help--error'}
                  role={'alert'}
                >
                  {draftError}
                </p>
              ) : null}
            </div>
            <Button type={'submit'} icon={'send'} iconOnly={true} ariaLabel={'Отправить'} />
          </form>
        )}
      </div>
    </aside>
  );
}
