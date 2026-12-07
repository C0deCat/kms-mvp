import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { fileKind } from '@kms/contracts';
import { Button } from '@kms/ui';
import { request } from '../api';
import { Picker } from './picker';

const files = z.array(z.object({ id: z.string(), title: z.string(), kind: fileKind.optional() }));

export function InsertField({
  title,
  label,
  action,
  error,
  cancel,
  submit,
}: {
  title: string;
  label: string;
  action: string;
  error: string;
  cancel: () => void;
  submit: (value: string) => Promise<void>;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => input.current?.focus(), []);
  return (
    <form
      className="kms-menu note-settings"
      aria-label={title}
      onSubmit={async (event) => {
        event.preventDefault();
        const value = input.current?.value.trim();
        if (!value || pending) return;
        setPending(true);
        setFailed(false);
        try {
          await submit(value);
        } catch {
          setFailed(true);
          input.current?.focus();
        } finally {
          setPending(false);
        }
      }}
    >
      <label>
        {label}
        <input
          className="note-input"
          ref={input}
          required
          maxLength={title === 'Вложенная страница' ? 150 : undefined}
        />
      </label>
      {failed && <p role="alert">{error}</p>}
      <div className="kms-actions">
        <Button type="submit" disabled={pending}>
          {action}
        </Button>
        <Button variant="secondary" onClick={cancel}>
          Отмена
        </Button>
      </div>
    </form>
  );
}

export function InsertFile({
  workspace,
  privateFile,
  setPrivateFile,
  cancel,
  upload,
  select,
}: {
  workspace: string;
  privateFile: boolean;
  setPrivateFile: (value: boolean) => void;
  cancel: () => void;
  upload: () => void;
  select: (file: z.infer<typeof files>[number]) => void;
}) {
  const library = useQuery({
    queryKey: ['attachment-library', workspace],
    queryFn: () => request('/workspaces/' + workspace + '/attachments', files),
    staleTime: 0,
  });
  return (
    <div className="kms-menu note-settings" role="dialog" aria-label="Ссылка на файл">
      <Button variant="secondary" icon="paperclip" onClick={upload}>
        Загрузить файл
      </Button>
      {/* A new file gets its own access, set here, before it becomes a block on the page (F-51, ADR 0031). */}
      <label className="note-file-private">
        <input
          type="checkbox"
          checked={privateFile}
          onChange={(event) => setPrivateFile(event.target.checked)}
        />{' '}
        Личный файл: видите только вы
      </label>
      <Picker
        label="Файлы пространства"
        options={(library.data ?? []).map((file) => ({
          id: file.id,
          label: file.title,
          icon: 'paperclip',
        }))}
        empty={
          library.isPending
            ? 'Загрузка файлов…'
            : library.isError
              ? 'Не удалось открыть список файлов'
              : 'Нет подходящих файлов'
        }
        accept={(id) => {
          const file = library.data?.find((entry) => entry.id === id);
          if (file) select(file);
        }}
        close={cancel}
      />
      <Button variant="text" onClick={cancel}>
        Отмена
      </Button>
    </div>
  );
}
