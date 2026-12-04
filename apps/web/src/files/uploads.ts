import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { uploadResult } from '@kms/contracts';
import { getAccount, request } from '../api';
import { transaction } from '../mocks/database';
import { libraryPath } from './api';

export type QueuedUpload = {
  id: string;
  workspace: string;
  account: string;
  folder: string;
  file: File;
  state: 'uploading' | 'done' | 'error';
};
const changed = new EventTarget();
const active = new Set<string>();
const notify = () => changed.dispatchEvent(new Event('change'));
const listUploads = () =>
  transaction((db) =>
    Object.values(db.uploads ?? {}).filter((item) => item.account === getAccount()),
  );

async function upload(item: QueuedUpload) {
  if (active.has(item.id) || !navigator.onLine || item.account !== getAccount()) return;
  active.add(item.id);
  try {
    const body = new FormData();
    body.set('id', item.id);
    body.set('folder', item.folder);
    body.set('file', item.file);
    await request(libraryPath(item.workspace), uploadResult, { method: 'POST', body });
    await transaction((db) => {
      const stored = db.uploads?.[item.id];
      if (stored) {
        stored.state = 'done';
        stored.file = new File([], item.file.name);
      }
    });
  } catch {
    if (navigator.onLine)
      await transaction((db) => {
        const stored = db.uploads?.[item.id];
        if (stored) stored.state = 'error';
      });
  } finally {
    active.delete(item.id);
    notify();
  }
}
export async function enqueueUpload(workspace: string, folder: string, file: File) {
  const account = getAccount();
  if (!account) return;
  const item: QueuedUpload = {
    id: crypto.randomUUID(),
    workspace,
    account,
    folder,
    file,
    state: 'uploading',
  };
  await transaction((db) => {
    (db.uploads ??= {})[item.id] = item;
  });
  notify();
  void upload(item);
}

export function useResumeUploads(account: string | undefined, workspace: string) {
  const query = useQueryClient();
  useEffect(() => {
    if (!account) return;
    function resume() {
      void listUploads().then((items) => {
        for (const item of items) if (item.state === 'uploading') void upload(item);
      });
    }
    resume();
    function invalidate() {
      void query.invalidateQueries({ queryKey: ['library', account, workspace] });
      void query.invalidateQueries({ queryKey: ['workspace', account, workspace] });
    }
    window.addEventListener('online', resume);
    changed.addEventListener('change', invalidate);
    return () => {
      window.removeEventListener('online', resume);
      changed.removeEventListener('change', invalidate);
    };
  }, [account, query, workspace]);
}

export function useUploads(workspace: string) {
  const [uploads, setUploads] = useState<QueuedUpload[]>([]);
  useEffect(() => {
    let cancelled = false;
    function refresh() {
      void listUploads().then((items) => {
        if (!cancelled) setUploads(items.filter((item) => item.workspace === workspace));
      });
    }
    refresh();
    changed.addEventListener('change', refresh);
    return () => {
      cancelled = true;
      changed.removeEventListener('change', refresh);
    };
  }, [workspace]);
  return {
    uploads,
    async retry(item: QueuedUpload) {
      await transaction((db) => {
        (db.uploads ??= {})[item.id] = { ...item, state: 'uploading' };
      });
      notify();
      void upload(item);
    },
  };
}
