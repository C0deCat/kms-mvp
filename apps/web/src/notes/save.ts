import { useCallback, useEffect, useRef, useState } from 'react';
import { note, type ApiFailure, type Note, type NoteBlock, type NoteUpdate } from '@kms/contracts';
import { ApiError, draftKey, request } from '../api';

type SaveState = 'saved' | 'saving' | 'offline';

function readQueue(key: string): NoteUpdate[] {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? '[]') as NoteUpdate[];
  } catch {
    return [];
  }
}

export function useNoteSave(
  initial: Note,
  path: string,
  workspace: string,
  onRevoked: (error: ApiFailure) => void,
) {
  const workspaceKey = draftKey(workspace);
  const key = workspaceKey + ':' + path;
  const [initialQueue] = useState(() => readQueue(key));
  const queue = useRef(initialQueue);
  const [document, setDocument] = useState(initial);
  const [blocks, setBlocks] = useState(queue.current.at(-1)?.blocks ?? initial.blocks);
  const latest = useRef(blocks);
  const [state, setState] = useState<SaveState>(queue.current.length ? 'saving' : 'saved');
  const [error, setError] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const sending = useRef(false);
  const mounted = useRef(false);
  const revoked = useRef(onRevoked);
  useEffect(() => {
    revoked.current = onRevoked;
  }, [onRevoked]);

  const persist = useCallback(() => {
    if (queue.current.length) {
      sessionStorage.setItem(key, JSON.stringify(queue.current));
      sessionStorage.setItem(workspaceKey, 'dirty');
    } else {
      sessionStorage.removeItem(key);
      const prefix = workspaceKey + ':';
      if (!Object.keys(sessionStorage).some((entry) => entry.startsWith(prefix)))
        sessionStorage.removeItem(workspaceKey);
    }
  }, [key, workspaceKey]);

  const flush = useCallback(async () => {
    if (sending.current || !queue.current.length) return;
    if (!navigator.onLine) {
      setState('offline');
      return;
    }
    sending.current = true;
    setError(false);
    setState('saving');
    try {
      while (queue.current.length && navigator.onLine) {
        const saved = await request(path, note, {
          method: 'PUT',
          body: queue.current[0],
        });
        queue.current.shift();
        persist();
        if (mounted.current && !queue.current.length) {
          setDocument(saved);
          latest.current = saved.blocks;
          setBlocks(saved.blocks);
        }
      }
      if (mounted.current) setState(queue.current.length ? 'offline' : 'saved');
    } catch (failure) {
      if (failure instanceof ApiError && failure.data.code === 'revoked') {
        queue.current = [];
        persist();
        if (mounted.current) revoked.current(failure.data);
      } else if (
        !navigator.onLine ||
        failure instanceof TypeError ||
        (failure instanceof ApiError && failure.data.code === 'offline')
      ) {
        if (mounted.current) setState('offline');
      } else if (mounted.current) setError(true);
    } finally {
      sending.current = false;
    }
  }, [path, persist]);

  useEffect(() => {
    mounted.current = true;
    function offline() {
      if (queue.current.length) setState('offline');
    }
    function online() {
      void flush();
    }
    window.addEventListener('online', online);
    window.addEventListener('offline', offline);
    if (queue.current.length) void flush();
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
      window.removeEventListener('online', online);
      window.removeEventListener('offline', offline);
    };
  }, [flush]);

  function change(next: NoteBlock[], immediate = false) {
    const previous = latest.current;
    latest.current = next;
    setBlocks(next);
    setState(navigator.onLine ? 'saving' : 'offline');
    const update = { base: previous, blocks: next, sentAt: Date.now() };
    const pending = queue.current.at(-1);
    if (pending && !sending.current && timer.current) {
      queue.current[queue.current.length - 1] = {
        ...update,
        base: pending.base,
      };
    } else queue.current.push(update);
    persist();
    window.clearTimeout(timer.current);
    timer.current = undefined;
    if (immediate) void flush();
    else
      timer.current = window.setTimeout(() => {
        timer.current = undefined;
        void flush();
      }, 380);
  }

  return { document, setDocument, blocks, latest, change, state, error, flush };
}
