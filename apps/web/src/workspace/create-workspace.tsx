import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import {
  createWorkspace,
  workspaceSummary,
  workspaceTemplate,
  type CreateWorkspace,
  type WorkspaceSummary,
} from '@kms/contracts';
import { Button, Dialog, Field, ModeChoice, Notice, TaskProgress } from '@kms/ui';
import { request } from '../api';

type Values = Omit<CreateWorkspace, 'requestId'>;
const formSchema = createWorkspace.omit({ requestId: true });
const templates = [
  {
    value: 'blank',
    icon: 'page',
    title: 'Пустое пространство',
    description: 'Главная и файлы. Страницы и базы вы создадите сами.',
  },
  {
    value: 'ttrpg',
    icon: 'dice',
    title: 'Кампания НРИ',
    description: 'Модуль НРИ создаст базы, страницу и папку «Правила» и главную по умолчанию.',
  },
];

export function CreateWorkspaceDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (workspace: WorkspaceSummary) => void;
}) {
  const content = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const working = useRef<HTMLDivElement>(null);
  const requestId = useRef(crypto.randomUUID());
  const form = useForm<Values>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', template: 'blank' },
  });
  const create = useMutation({
    mutationFn: (values: Values) =>
      request('/workspaces', workspaceSummary, {
        method: 'POST',
        body: { ...values, requestId: requestId.current },
      }),
    onSuccess: onCreated,
  });
  const name = form.watch('name');
  const pending = create.isPending;
  useEffect(() => {
    if (pending) working.current?.focus();
    else field.current?.focus();
  }, [pending]);

  function trap(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && pending) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (event.key !== 'Tab') return;
    const controls = [
      ...(content.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), input:not(:disabled), a[href]',
      ) ?? []),
    ];
    if (!controls.length) {
      event.preventDefault();
      return;
    }
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="workspace-dialog" ref={content} tabIndex={-1} onKeyDown={trap}>
      <Dialog
        title="Новое пространство"
        width={600}
        closable={!pending}
        onOpenChange={
          pending
            ? undefined
            : (open) => {
                if (!open) onClose();
              }
        }
        description="Вы станете владельцем пространства. Участников можно пригласить позже."
      >
        {pending ? (
          <div ref={working} tabIndex={-1}>
            <TaskProgress
              title={'Создаём пространство «' + name.trim() + '»'}
              description="Когда всё будет готово, автоматически откроется главная нового пространства."
            />
          </div>
        ) : (
          <form
            className="form-stack"
            onSubmit={form.handleSubmit((values) => create.mutate(values))}
          >
            {create.isError && (
              <Notice
                tone="warning"
                title="Не удалось создать пространство: нет связи с сервером KMS"
                description="Название и шаблон сохранены. Проверьте подключение и повторите."
              />
            )}
            <Controller
              control={form.control}
              name="name"
              render={({ field: nameField, fieldState }) => (
                <Field
                  controlled
                  label="Название"
                  value={nameField.value}
                  ref={field}
                  error={fieldState.error?.message}
                  hint="Его увидят участники. Название можно изменить в Настройках."
                  onChange={(event) => nameField.onChange(event.target.value)}
                />
              )}
            />
            <Controller
              control={form.control}
              name="template"
              render={({ field: template }) => (
                <ModeChoice
                  legend="С чего начать"
                  options={templates}
                  value={template.value}
                  onChange={(value) => template.onChange(workspaceTemplate.parse(value))}
                />
              )}
            />
            <div className="kms-actions">
              <Button
                type="submit"
                icon={create.isError ? 'refresh' : 'plus'}
                disabled={!name.trim()}
              >
                {create.isError ? 'Повторить' : 'Создать пространство'}
              </Button>
              <Button variant="secondary" onClick={onClose}>
                Отмена
              </Button>
            </div>
          </form>
        )}
      </Dialog>
    </div>
  );
}
