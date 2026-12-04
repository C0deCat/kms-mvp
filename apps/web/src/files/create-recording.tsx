import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Field, ModeChoice, PairingCode } from '@kms/ui';
import {
  helperState,
  library,
  uploadResult,
  validateLibraryUpload,
  type RecognitionRoute,
} from '@kms/contracts';
import { ApiError, getAccount, request } from '../api';
import { address } from '../scenarios';
import { FileDialog } from './dialog';
import { fileSize, libraryPath, recordingPath } from './api';

type Target = { page: string; block: string; name: string };
const helperKey = () => ['local-helper', getAccount()];
export const libraryKey = (workspace: string) => ['library', getAccount(), workspace];

export function useHelper(enabled = true) {
  return useQuery({
    queryKey: helperKey(),
    queryFn: ({ signal }) => request('/helper', helperState, { signal }),
    refetchInterval: 750,
    enabled,
  });
}
export function changeHelper(body: unknown) {
  return request('/helper', helperState, { method: 'POST', body });
}
export function useLibrary(workspace: string, poll = false) {
  return useQuery({
    queryKey: libraryKey(workspace),
    queryFn: ({ signal }) => request(libraryPath(workspace), library, { signal }),
    refetchInterval: poll ? 800 : false,
  });
}

function PairHelper({ close }: { close: () => void }) {
  const query = useQueryClient();
  const { data } = useHelper();
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState('');
  const [error, setError] = useState('');
  const renew = useRef<HTMLButtonElement>(null);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(interval);
  }, []);
  const expired = !!data?.expires && now >= data.expires;
  useEffect(() => {
    if (expired) renew.current?.focus();
  }, [expired]);

  async function action(body: unknown) {
    try {
      query.setQueryData(helperKey(), await changeHelper(body));
      setError('');
    } catch (issue) {
      const code = issue instanceof ApiError ? issue.data.code : '';
      setError(
        code === 'offline'
          ? 'Слишком много попыток. Подождите минуту.'
          : code === 'expired'
            ? 'Код истёк или уже использован. Получите новый код.'
            : 'Код не подошёл. Проверьте его или получите новый.',
      );
    }
  }
  return (
    <FileDialog
      title="Подключить локальный помощник"
      onClose={close}
      width={540}
      actions={
        <Button variant="secondary" onClick={close}>
          {data?.paired ? 'Готово' : 'Назад'}
        </Button>
      }
    >
      <PairingCode
        code={data?.code?.replace(/^(...)/, '$1-')}
        state={data?.paired ? 'paired' : expired ? 'expired' : 'waiting'}
        device="Этот компьютер"
        copied={copied}
        renewRef={renew}
        steps={['Запустите локальный помощник.', 'Введите одноразовый код подключения.']}
        onRenew={() => {
          setCopied(false);
          void action({ action: 'issue' });
        }}
        onCopy={async () => {
          try {
            await navigator.clipboard.writeText(data?.code ?? '');
            setCopied(true);
          } catch {
            setError('Не удалось скопировать код.');
          }
        }}
      />
      {copied && (
        <span className="kms-vh" role="status">
          Скопировано
        </span>
      )}
      {!data?.paired && import.meta.env.DEV && (
        <details className="file-helper-tools">
          <summary>Помощник в прототипе</summary>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void action({ action: 'pair', code: typed });
            }}
          >
            <Field
              label="Код в помощнике"
              value={typed}
              controlled
              onChange={(event) => setTyped(event.target.value)}
            />
            <Button type="submit" size="sm">
              Подключить
            </Button>
          </form>
        </details>
      )}
      {error && <p role="alert">{error}</p>}
    </FileDialog>
  );
}
export function AiConnection({ close, connected }: { close: () => void; connected: () => void }) {
  return (
    <FileDialog title="Подключение к AI" onClose={close} width={480} focus="input[type=password]">
      <form
        className="file-form"
        onSubmit={(event) => {
          event.preventDefault();
          const key = event.currentTarget.querySelector<HTMLInputElement>('input')?.value.trim();
          if (!key) return;
          localStorage.setItem('kms-demo-ai:' + getAccount(), 'connected');
          connected();
          close();
        }}
      >
        <label className="file-form">
          Ключ API
          <input type="password" autoComplete="off" required />
        </label>
        <div className="kms-actions">
          <Button type="submit">Сохранить</Button>
          <Button variant="secondary" onClick={close}>
            Отмена
          </Button>
        </div>
      </form>
    </FileDialog>
  );
}

export function CreateRecording({
  workspace,
  target,
  folder = '',
  source,
  onClose,
  onCreated,
}: {
  workspace: string;
  target?: Target;
  folder?: string;
  source?: File;
  onClose: () => void;
  onCreated?: (id: string) => void;
}) {
  const query = useQueryClient();
  const { data: files, refetch } = useLibrary(workspace);
  const { data: helper } = useHelper();
  const [route, setRoute] = useState<RecognitionRoute>();
  const [file, setFile] = useState(source);
  const [pairing, setPairing] = useState(false);
  const [settings, setSettings] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [duplicate, setDuplicate] = useState<string>();
  const root = useRef<HTMLDivElement>(null);
  const didFocus = useRef(false);
  const id = useRef(crypto.randomUUID());
  const selected =
    route && (route === 'local' ? helper?.online : files?.ai)
      ? route
      : helper?.lastRoute === 'server' && files?.ai
        ? 'server'
        : helper?.online
          ? 'local'
          : files?.ai
            ? 'server'
            : undefined;

  useEffect(() => {
    const input = root.current?.querySelector<HTMLElement>('input[type=radio]:checked');
    if (input && !didFocus.current) {
      input.focus();
      didFocus.current = true;
    }
  }, [selected]);

  async function save(existing?: string) {
    if (busy || (!existing && (!file || !selected))) return;
    setBusy(true);
    setError('');
    const body = new FormData();
    body.set('id', id.current);
    body.set('folder', folder);
    if (file && selected === 'local') {
      body.set('localName', file.name);
      body.set('localSize', String(file.size));
    } else if (file) body.set('file', file);
    if (selected) body.set('route', selected);
    if (target) {
      body.set('page', target.page);
      body.set('block', target.block);
    }
    if (existing) body.set('existing', existing);
    try {
      const result = await request(libraryPath(workspace), uploadResult, { method: 'POST', body });
      if (result.duplicate) setDuplicate(result.id);
      else if (onCreated) onCreated(result.id);
      else location.assign(address(recordingPath(workspace, result.id)));
    } catch {
      setError('Не удалось создать аудиозапись. Проверьте подключение и повторите.');
    } finally {
      setBusy(false);
    }
  }
  async function openPairing() {
    try {
      query.setQueryData(helperKey(), await changeHelper({ action: 'issue' }));
      setPairing(true);
    } catch {
      setError('Не удалось получить код подключения.');
    }
  }
  return (
    <>
      <FileDialog
        title={target ? 'Создать аудиозапись «' + target.name + '»' : 'Загрузить аудиозапись'}
        description={
          target
            ? 'Название взято из ссылки на этой странице. Выберите аудиофайл и где распознать речь. Транскрипт видите вы и владелец пространства.'
            : 'Выберите, где распознать речь. Транскрипт видите вы и владелец пространства.'
        }
        onClose={busy ? () => undefined : onClose}
        width={600}
        actions={
          <>
            <Button variant="secondary" disabled={busy} onClick={onClose}>
              Отмена
            </Button>
            <Button
              disabled={busy || (!duplicate && (!file || !selected))}
              onClick={() => void save(duplicate)}
            >
              {duplicate ? 'Привязать существующий файл' : 'Создать и распознать'}
            </Button>
          </>
        }
      >
        <div ref={root} className="file-form">
          {duplicate ? (
            <p role="status">Аудиозапись с таким названием уже есть в файлах пространства.</p>
          ) : (
            <>
              <Field
                kind="file"
                label="Аудиофайл"
                value={file ? file.name + ' · ' + fileSize(file.size) : undefined}
                accept="audio/*,.m4a,.flac,.opus,.webm"
                buttonLabel={file ? 'Выбрать другой аудиофайл' : 'Выбрать аудиофайл'}
                onChange={(event) => {
                  if (!(event.currentTarget instanceof HTMLInputElement)) return;
                  const input = event.currentTarget.files?.[0];
                  if (!input) return;
                  const result = validateLibraryUpload(input, true);
                  setError(result.error ?? '');
                  setFile(result.kind ? input : undefined);
                }}
              />
              <ModeChoice
                value={selected}
                onChange={(value) => setRoute(value === 'local' ? 'local' : 'server')}
                options={[
                  {
                    value: 'local',
                    icon: 'monitor',
                    title: 'На этом компьютере',
                    description:
                      'Аудио остаётся на вашем компьютере. В KMS попадёт только транскрипт.',
                    disabled: !helper?.online,
                    status: helper?.paired
                      ? {
                          status: helper.online ? 'online' : 'offline',
                          text: helper.online
                            ? 'Помощник на этом компьютере · в сети'
                            : 'Помощник на этом компьютере не запущен',
                        }
                      : undefined,
                    action: !helper?.paired ? (
                      <Button variant="secondary" size="sm" onClick={() => void openPairing()}>
                        Подключить помощник
                      </Button>
                    ) : !helper.online && import.meta.env.DEV ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={async () => {
                          try {
                            query.setQueryData(
                              helperKey(),
                              await changeHelper({ action: 'online', online: true }),
                            );
                          } catch {
                            setError('Не удалось запустить помощник.');
                          }
                        }}
                      >
                        Запустить помощник
                      </Button>
                    ) : undefined,
                  },
                  {
                    value: 'server',
                    icon: 'server',
                    title: 'На сервере KMS',
                    description:
                      'Аудио загрузится в файлы пространства с ограниченным доступом. Распознавание использует ваш доступ к AI.',
                    disabled: !files?.ai,
                    reason: files && !files.ai ? 'Нужен доступ к AI.' : undefined,
                    action:
                      files && !files.ai ? (
                        <Button variant="secondary" size="sm" onClick={() => setSettings(true)}>
                          Настроить доступ к AI
                        </Button>
                      ) : undefined,
                  },
                ]}
              />
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </FileDialog>
      {pairing && <PairHelper close={() => setPairing(false)} />}
      {settings && (
        <AiConnection close={() => setSettings(false)} connected={() => void refetch()} />
      )}
    </>
  );
}

export function SessionRecordingLink({
  workspace,
  page,
  block,
  name,
  file,
  editable,
}: {
  workspace: string;
  page: string;
  block: string;
  name: string;
  file?: string;
  editable: boolean;
}) {
  const [creating, setCreating] = useState(false);
  if (file) return <a href={address(recordingPath(workspace, file))}>{name}</a>;
  if (!editable) return <span>{name} (ещё не создана)</span>;
  return (
    <>
      <a
        href={'#recording-' + block}
        className="note-unresolved"
        onClick={(event) => {
          event.preventDefault();
          setCreating(true);
        }}
      >
        {name} <span className="kms-note">(ещё не создана)</span>
      </a>
      {creating && (
        <CreateRecording
          workspace={workspace}
          target={{ page, block, name }}
          onClose={() => setCreating(false)}
        />
      )}
    </>
  );
}
