export function positionNotePopover(
  panel: HTMLElement,
  anchor: HTMLElement,
  align: 'start' | 'end' = 'start',
) {
  const margin = 8;
  const bounds = anchor.getBoundingClientRect();
  const below = window.innerHeight - bounds.bottom - margin;
  const above = bounds.top - margin;
  const openAbove = panel.scrollHeight > below && above > below;
  panel.style.maxHeight = Math.max(0, openAbove ? above : below) + 'px';

  const block = anchor.closest('.note-block')?.getBoundingClientRect();
  const left = align === 'end' ? bounds.right - panel.offsetWidth : (block?.left ?? bounds.left);
  panel.style.left =
    Math.max(margin, Math.min(left, window.innerWidth - margin - panel.offsetWidth)) + 'px';
  panel.style.top =
    (openAbove ? Math.max(margin, bounds.top - panel.offsetHeight) : bounds.bottom) + 'px';
}
