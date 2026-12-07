import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { uploadChunk } from '@kms/contracts';
import { ApiError, getAccount, request } from '../api';
import { transaction } from '../mocks/database';
import { libraryPath } from './api';

/** An upload in the background queue. It survives navigation and resumes from the byte it reached. */
export type QueuedUpload = {
  id: string;
  workspace: string;
  account: string;
  folder: string;
  file: File;
  size?: number;
  received?: number;
  state: 'uploading' | 'paused' | 'done' | 'error';
};
const chunkSize = 256 * 1024;
const changed = new EventTarget();
const active = new Set<string>();
const notify = () => changed.dispatchEvent(new Event('change'));
/** The page is unloading: an aborted chunk pauses the upload, and the next page resumes it. */
let leaving = false;
addEventListener('pagehide', () => (leaving = true));
addEventListener('beforeunload', () => (leaving = true));
addEventListener('pageshow', () => (leaving = false));
const listUploads = () =>
  transaction((db) =>
    Object.values(db.uploads ?? {}).filter((item) => item.account === getAccount()),
  );
const sessionPath = (item: QueuedUpload) =>
  libraryPath(item.workspace) + '/uploads/' + encodeURIComponent(item.id);

function store(id: string, change: Partial<QueuedUpload>) {
  return transaction((db) => {
    const stored = db.uploads?.[id];
    if (stored) Object.assign(stored, change);
  }).then(notify);
}

async function serverOffset(item: QueuedUpload) {
  try {
    return (await request(sessionPath(item), uploadChunk)).received;
  } catch (error) {
    if (error instanceof ApiError && error.data.code === 'missing') return 0;
    throw error;
  }
}

async function upload(item: QueuedUpload) {
  if (active.has(item.id) || item.account !== getAccount()) return;
  if (!navigator.onLine) {
    await store(item.id, { state: 'paused' });
    return;
  }
  active.add(item.id);
  try {
    let received = item.received ? await serverOffset(item) : 0;
    let transient = 0;
    await store(item.id, { state: 'uploading', received });
    while (received < item.file.size) {
      if (!navigator.onLine) {
        await store(item.id, { state: 'paused', received });
        return;
      }
      const stored = await transaction((db) => db.uploads?.[item.id]);
      if (!stored) return;
      const body = new FormData();
      body.set('name', item.file.name);
      body.set('size', String(item.file.size));
      body.set('folder', item.folder);
      body.set('chunk', item.file.slice(received, received + chunkSize));
      try {
        const result = await request(sessionPath(item) + '?offset=' + received, uploadChunk, {
          method: 'PUT',
          body,
        });
        received = result.received;
      } catch (error) {
        if (!navigator.onLine || leaving) {
          await store(item.id, { state: 'paused', received });
          return;
        }
        if (error instanceof ApiError && error.data.code === 'conflict') {
          received = await serverOffset(item);
          continue;
        }
        // A dropped request (a reload or a network blip) is retried from the server's offset.
        if (!(error instanceof ApiError) && transient++ < 3) {
          await new Promise((resolve) => setTimeout(resolve, 400 * transient));
          received = await serverOffset(item);
          continue;
        }
        throw error;
      }
      transient = 0;
      await store(item.id, { received });
    }
    await store(item.id, {
      state: 'done',
      received,
      size: item.file.size,
      file: new File([], item.file.name),
    });
  } catch {
    await store(item.id, { state: navigator.onLine && !leaving ? 'error' : 'paused' });
  } finally {
    active.delete(item.id);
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
    size: file.size,
    received: 0,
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
        for (const item of items)
          if (item.state === 'uploading' || item.state === 'paused') void upload(item);
      });
    }
    resume();
    function pause() {
      void listUploads().then((items) => {
        for (const item of items)
          if (item.state === 'uploading' && !active.has(item.id))
            void store(item.id, { state: 'paused' });
      });
    }
    let finished = '';
    function invalidate() {
      void listUploads().then((items) => {
        const done = items
          .filter((item) => item.state === 'done')
          .map((item) => item.id)
          .join();
        if (done === finished) return;
        finished = done;
        void query.invalidateQueries({ queryKey: ['library', account, workspace] });
        void query.invalidateQueries({ queryKey: ['workspace', account, workspace] });
      });
    }
    window.addEventListener('online', resume);
    window.addEventListener('offline', pause);
    changed.addEventListener('change', invalidate);
    return () => {
      window.removeEventListener('online', resume);
      window.removeEventListener('offline', pause);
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
      await store(item.id, { state: 'uploading' });
      void upload({ ...item, state: 'uploading' });
    },
    /** Stops an upload, drops what the server received and removes the row. */
    async cancel(item: QueuedUpload) {
      await transaction((db) => {
        delete db.uploads?.[item.id];
      });
      notify();
      await request(sessionPath(item), z.undefined(), { method: 'DELETE' }).catch(() => undefined);
    },
    /** Removes finished rows from the queue. */
    async clear(ids: string[]) {
      await transaction((db) => {
        for (const id of ids) delete db.uploads?.[id];
      });
      notify();
    },
  };
}
