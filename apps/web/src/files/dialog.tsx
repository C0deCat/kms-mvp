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
