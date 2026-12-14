import { useEffect, useRef, useState } from 'react';
import {
  referenceResults,
  searchAccess,
  searchResponse,
  type SearchHit,
  type SearchResponse,
} from '@kms/contracts';
import { ApiError, request } from '../api';

export type SearchResults = {
  q: string;
  local: SearchResponse;
  references: SearchHit[];
  referenceStatus: 'pending' | 'ready' | 'failed';
  lastAttempt?: number;
};
export type SearchReturn = {
  results: SearchResults;
  expanded: string[];
  result: string;
  action: number;
  scroll: number;
};
const returns = new Map<string, SearchReturn & { expires: number }>();

export function rememberSearch(key: string, data: SearchReturn) {
  for (const [id, entry] of returns) if (entry.expires <= Date.now()) returns.delete(id);
  returns.set(key, { ...data, expires: Date.now() + 30 * 60_000 });
}

export function takeSearch(key: string) {
  const entry = returns.get(key);
  if (entry && entry.expires > Date.now()) return entry;
  returns.delete(key);
}

export function forgetSearch(key: string) {
  returns.delete(key);
}

function denied(error: unknown) {
  return (
    error instanceof ApiError && ['denied', 'revoked', 'unauthenticated'].includes(error.data.code)
  );
}

async function loadReferences(
  base: string,
  results: SearchResults,
  signal: AbortSignal,
  retry = false,
) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal.addEventListener('abort', abort, { once: true });
  const timeout = setTimeout(abort, 4000);
  try {
    const references = await request(
      base + '/references?q=' + encodeURIComponent(results.q) + (retry ? '&retry=1' : ''),
      referenceResults,
      { signal: controller.signal },
    );
    return { ...results, references, referenceStatus: 'ready' as const };
  } catch (error) {
    if (denied(error)) throw error;
    return {
      ...results,
      referenceStatus: 'failed' as const,
      lastAttempt: retry ? Date.now() : undefined,
    };
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener('abort', abort);
  }
}

export function useSearchRun(workspace: string, q: string, restored?: SearchResults) {
  const [results, setResults] = useState<SearchResults>();
  const [allowedFiles, setAllowedFiles] = useState<string[]>([]);
  const [allowedPdfs, setAllowedPdfs] = useState<string[]>();
  const [accessLost, setAccessLost] = useState(false);
  const [loading, setLoading] = useState<'waiting' | 'skeleton' | 'slow'>();
  const [error, setError] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [appended, setAppended] = useState(0);
  const [attempt, restart] = useState(0);
  const existing = useRef(restored);
  const keep = useRef<string | undefined>(undefined);
  const active = useRef<AbortController | undefined>(undefined);
  const retry = useRef<AbortController | undefined>(undefined);
  const base = '/workspaces/' + encodeURIComponent(workspace);

  function loseAccess() {
    existing.current = undefined;
    active.current?.abort();
    retry.current?.abort();
    setAccessLost(true);
    setAllowedPdfs(undefined);
    setResults(undefined);
    setLoading(undefined);
  }

  useEffect(() => {
    let activeCheck: AbortController | undefined;
    function check() {
      activeCheck?.abort();
      const controller = new AbortController();
      activeCheck = controller;
      void request(base + '/search-access', searchAccess, { signal: controller.signal })
        .then(({ pdfs, files }) => {
          if (!controller.signal.aborted) { setAllowedPdfs(pdfs); setAllowedFiles(files); }
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return;
          if (denied(error)) loseAccess();
          else if (existing.current) {
            existing.current = undefined;
            restart((value) => value + 1);
          }
        });
    }
    check();
    const interval = window.setInterval(check, 3000);
    window.addEventListener('focus', check);
    return () => {
      activeCheck?.abort();
      window.clearInterval(interval);
      window.removeEventListener('focus', check);
    };
  }, [base]);

  useEffect(() => {
    const controller = new AbortController();
    active.current = controller;
    retry.current?.abort();
    setRetrying(false);
    setError(false);
    setAppended(0);
    const raw = q.trim();
    const cached = existing.current;
    existing.current = undefined;
    let skeleton: ReturnType<typeof setTimeout> | undefined;
    let slow: ReturnType<typeof setTimeout> | undefined;

    async function run() {
      try {
        if (keep.current === q) {
          keep.current = undefined;
          return;
        }
        if (!raw) {
          setResults(undefined);
          setLoading(undefined);
          return;
        }
        let current = cached?.q === q ? cached : undefined;
        if (!current) {
          setLoading('waiting');
          skeleton = setTimeout(() => setLoading('skeleton'), 300);
          slow = setTimeout(() => setLoading('slow'), 5000);
          const local = await request(
            base + '/search?q=' + encodeURIComponent(raw),
            searchResponse,
            { signal: controller.signal },
          );
          if (controller.signal.aborted) return;
          current = {
            q,
            local,
            references: [],
            referenceStatus: local.references ? 'pending' : 'ready',
          };
        }
        clearTimeout(skeleton);
        clearTimeout(slow);
        setLoading(undefined);
        setResults(current);
        if (current.referenceStatus !== 'pending') return;
        const completed = await loadReferences(base, current, controller.signal);
        if (controller.signal.aborted) return;
        setResults(completed);
        setAppended(completed.references.length);
      } catch (failure) {
        if (controller.signal.aborted) return;
        if (denied(failure)) loseAccess();
        else {
          setLoading(undefined);
          setError(true);
        }
      } finally {
        clearTimeout(skeleton);
        clearTimeout(slow);
      }
    }

    void run();
    return () => {
      controller.abort();
      retry.current?.abort();
      clearTimeout(skeleton);
      clearTimeout(slow);
    };
  }, [attempt, base, q]);

  async function retryReference() {
    if (!results || retrying) return;
    const controller = new AbortController();
    retry.current = controller;
    setRetrying(true);
    setAppended(0);
    try {
      const completed = await loadReferences(base, results, controller.signal, true);
      if (controller.signal.aborted) return;
      setResults(completed);
      setAppended(completed.references.length);
    } catch (error) {
      if (!controller.signal.aborted && denied(error)) loseAccess();
    } finally {
      if (retry.current === controller) setRetrying(false);
    }
  }

  const visible =
    results && allowedPdfs && !accessLost
      ? {
          ...results,
          local: {
            ...results.local,
            results: results.local.results
              .filter((hit) => hit.uploadedFile ? allowedFiles.includes(hit.id) : hit.type !== 'pdf' || allowedPdfs.includes(hit.book ?? hit.id))
              .map((hit) =>
                hit.replacement?.kind === 'pdf' && !allowedPdfs.includes(hit.replacement.target)
                  ? { ...hit, replaces: undefined, replacement: undefined }
                  : hit,
              ),
          },
        }
      : undefined;

  return {
    results: visible,
    accessLost,
    loading,
    error,
    retrying,
    appended,
    retryReference,
    rerun: () => restart((value) => value + 1),
    cancel: () => {
      active.current?.abort();
      keep.current = results?.q;
      setLoading(undefined);
    },
  };
}
