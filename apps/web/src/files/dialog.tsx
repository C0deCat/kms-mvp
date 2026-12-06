import { useSettingsSection } from '../settings/location';
import { useLayoutEffect, useRef, type ComponentProps } from 'react';
import { Dialog } from '@kms/ui';

export function FileDialog({
  onClose,
  focus,
  ...props
}: Omit<ComponentProps<typeof Dialog>, 'onOpenChange'> & {
  onClose: () => void;
  focus?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    const restore = document.activeElement;
    if (!element) return;
    element.showModal();
    if (focus) element.querySelector<HTMLElement>(focus)?.focus();
    return () => {
      element.close();
      if (restore instanceof HTMLElement && restore.isConnected) restore.focus();
    };
  }, [focus]);
  const settings = useSettingsSection();
  useLayoutEffect(() => {
    // Settings opens over the current screen, so a file dialog steps aside and comes back with its state (S12-B12).
    const element = dialog.current;
    if (!element || element.closest('.settings-nested')) return;
    if (settings && element.open) element.close();
    else if (!settings && !element.open) {
      // Reopen after the key that closed Settings, so its Escape does not cancel this dialog too.
      const frame = requestAnimationFrame(() => {
        if (element.isConnected && !element.open) element.showModal();
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [settings]);
  return (
    <dialog
      ref={dialog}
      className="file-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <Dialog {...props} scrim={false} onOpenChange={onClose} />
    </dialog>
  );
}
