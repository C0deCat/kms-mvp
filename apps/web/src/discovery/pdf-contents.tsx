import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { PdfDocument } from '@kms/contracts';
import { Button, Icon } from '@kms/ui';

type Entry = PdfDocument['toc'][number];

export function PdfContents({
  entries,
  page,
  pinned,
  overlay,
  focus,
  navigate,
  pin,
  close,
  pointerEnter,
  pointerLeave,
  focusLeave,
}: {
  entries: Entry[];
  page: number;
  pinned: boolean;
  overlay: boolean;
  focus: number;
  navigate: (page: number) => void;
  pin: () => void;
  close: () => void;
  pointerEnter: () => void;
  pointerLeave: () => void;
  focusLeave: (next: EventTarget | null) => void;
}) {
  const current = entries.reduce((last, entry, i) => (entry.page <= page ? i : last), -1);
  const initial = entries.flatMap((entry, index) => {
    if (index >= current || entry.level >= entries[current].level) return [];
    return entries.slice(index + 1, current + 1).every((item) => item.level > entry.level)
      ? [index]
      : [];
  });
  const [opened, setOpened] = useState(initial);
  const [focused, setFocused] = useState(Math.max(0, current));
  const tree = useRef<HTMLUListElement>(null);
  const collapsedAncestor = (index: number) =>
    entries
      .slice(0, index)
      .some(
        (entry, i) =>
          entry.level < entries[index].level &&
          !opened.includes(i) &&
          entries.slice(i + 1, index + 1).every((child) => child.level > entry.level),
      );
  const visible = entries.map((_, index) => index).filter((index) => !collapsedAncestor(index));
  const active = visible.includes(focused) ? focused : visible[0];

  // Only a new request moves focus into the tree. A remount, such as the overlay opening
  // when the toggle gains focus, keeps focus where it is.
  const handled = useRef(focus);
  useEffect(() => {
    if (focus === handled.current) return;
    handled.current = focus;
    const selected =
      tree.current?.querySelector<HTMLButtonElement>('[aria-current="location"]') ??
      tree.current?.querySelector<HTMLButtonElement>('button');
    selected?.focus();
  }, [focus]);

  function move(index: number | undefined) {
    if (index === undefined) return;
    setFocused(index);
    requestAnimationFrame(() =>
      tree.current?.querySelector<HTMLButtonElement>('[data-tree-index="' + index + '"]')?.focus(),
    );
  }

  function toggle(index: number) {
    setOpened((old) =>
      old.includes(index) ? old.filter((item) => item !== index) : [...old, index],
    );
  }

  function keyboard(event: KeyboardEvent, index: number, hasChildren: boolean) {
    const position = visible.indexOf(index);
    const parent = entries
      .slice(0, index)
      .reduce((last, entry, i) => (entry.level < entries[index].level ? i : last), -1);
    switch (event.key) {
      case 'ArrowDown':
        move(visible[position + 1]);
        break;
      case 'ArrowUp':
        move(visible[position - 1]);
        break;
      case 'Home':
        move(visible[0]);
        break;
      case 'End':
        move(visible.at(-1));
        break;
      case 'ArrowRight':
        if (hasChildren && !opened.includes(index)) toggle(index);
        else if (hasChildren) move(index + 1);
        break;
      case 'ArrowLeft':
        if (hasChildren && opened.includes(index)) toggle(index);
        else if (parent >= 0) move(parent);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <nav
      id="prototype-pdf-toc"
      className={'kms-pdf__contents' + (overlay ? ' kms-pdf__contents--overlay' : '')}
      aria-label="Оглавление документа"
      onPointerEnter={pointerEnter}
      onPointerLeave={pointerLeave}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) focusLeave(event.relatedTarget);
      }}
    >
      <div className="kms-pdf__contentshead">
        <h2 className="kms-pdf__label">
          Оглавление <span className="kms-fragment__count">{entries.length}</span>
        </h2>
        <button
          type="button"
          className={'kms-btn kms-btn--ghost kms-pdf__pin' + (pinned ? ' kms-pdf__pin--on' : '')}
          aria-label="Закрепить оглавление"
          aria-pressed={pinned}
          onClick={pin}
        >
          <Icon name="pin" size={18} />
        </button>
        {overlay && (
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            icon="close"
            ariaLabel="Скрыть оглавление"
            onClick={close}
          />
        )}
      </div>
      <ul ref={tree} className="kms-pdf__toc" role="tree" aria-label="Оглавление">
        {visible.map((index) => {
          const entry = entries[index];
          const hasChildren = entries[index + 1]?.level > entry.level;
          const open = opened.includes(index);
          const selected = current === index;
          return (
            <li
              role="none"
              key={entry.page}
              className={
                'kms-pdf__tocitem kms-pdf__tocitem--l' +
                entry.level +
                (selected ? ' kms-pdf__tocitem--current' : '')
              }
            >
              <span className="kms-pdf__tocrow">
                <button
                  type="button"
                  role="treeitem"
                  data-tree-index={index}
                  tabIndex={index === active ? 0 : -1}
                  aria-level={entry.level}
                  aria-expanded={hasChildren ? open : undefined}
                  aria-current={selected ? 'location' : undefined}
                  onFocus={() => setFocused(index)}
                  onKeyDown={(event) => keyboard(event, index, hasChildren)}
                  onClick={() => navigate(entry.page)}
                >
                  <span
                    className="kms-pdf__twisty"
                    aria-hidden="true"
                    onClick={(event) => {
                      if (!hasChildren) return;
                      // The chevron toggles the branch; the rest of the row opens its page.
                      event.stopPropagation();
                      setFocused(index);
                      toggle(index);
                    }}
                  >
                    {hasChildren && <Icon name={open ? 'chevronDown' : 'chevronRight'} size={14} />}
                  </span>
                  <span className="kms-pdf__toctext">{entry.title}</span>
                  <span className="kms-pdf__tocpage">{entry.page}</span>
                </button>
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
