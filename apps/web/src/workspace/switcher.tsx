import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { WorkspaceSummary } from '@kms/contracts';
import { SearchField, WorkspaceHeading, WorkspaceMenu } from '@kms/ui';
import { useTranslation } from 'react-i18next';
import { address } from '../scenarios';

export const homePath = (id: string) => '/w/' + encodeURIComponent(id);
export const focusKey = 'kms-home-heading-focus';

export function WorkspaceSwitcher({
  workspace,
  all,
  onCreate,
}: {
  workspace: WorkspaceSummary;
  all: WorkspaceSummary[];
  onCreate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const current = Math.max(
    0,
    all.findIndex((entry) => entry.id === workspace.id),
  );
  const [focused, setFocused] = useState(current);
  const container = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();

  function dismiss() {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  }

  useEffect(() => {
    if (sessionStorage.getItem(focusKey) !== workspace.id) return;
    sessionStorage.removeItem(focusKey);
    heading.current?.focus();
  }, [workspace.id]);

  useEffect(() => {
    if (open)
      container.current
        ?.querySelectorAll<HTMLElement>('[role=menuitemradio], [role=menuitem]')
        [focused]?.focus();
  }, [focused, open]);

  useEffect(() => {
    if (!open) return;
    function outside(event: MouseEvent) {
      if (event.target instanceof Element && !event.target.closest('.kms-heading, .kms-wsmenu'))
        dismiss();
    }
    document.addEventListener('click', outside);
    return () => document.removeEventListener('click', outside);
  }, [open]);

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k' &&
        !container.current?.closest('[inert]')
      ) {
        event.preventDefault();
        search.current?.focus();
      }
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);

  function keyboard(event: KeyboardEvent<HTMLElement>) {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const length = all.length + 1;
      setFocused((index) => (index + (event.key === 'ArrowDown' ? 1 : -1) + length) % length);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setFocused(event.key === 'Home' ? 0 : all.length);
    } else if (event.key === 'Tab') setOpen(false);
  }

  function choose(index: number) {
    const entry = all[index];
    if (!entry || entry.id === workspace.id) dismiss();
    else location.assign(address(homePath(entry.id)));
  }

  return (
    <header className="workspace-header" ref={container} onKeyDown={keyboard}>
      <WorkspaceHeading
        workspace={workspace.name}
        expanded={open}
        headingRef={heading}
        buttonRef={toggle}
        onToggle={() => {
          if (open) dismiss();
          else {
            setFocused(current);
            setOpen(true);
          }
        }}
      >
        {open && (
          <WorkspaceMenu
            focused={focused}
            onSelect={choose}
            onCreate={() => {
              setOpen(false);
              onCreate();
            }}
            items={all.map((entry) => ({
              name: entry.name,
              meta:
                (entry.role === 'owner' ? 'Владелец' : 'Участник') +
                (entry.template === 'ttrpg' ? ' · модуль НРИ' : ''),
              href: address(homePath(entry.id)),
              current: entry.id === workspace.id,
            }))}
          />
        )}
      </WorkspaceHeading>
      <SearchField
        label={t('search', { name: workspace.name })}
        ref={search}
        defaultValue={new URLSearchParams(location.search).get('q') ?? undefined}
        onSubmit={(query) =>
          location.assign(address(homePath(workspace.id) + '/search', { q: query.trim() }))
        }
      />
    </header>
  );
}
