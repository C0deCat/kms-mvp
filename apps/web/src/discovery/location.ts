import { resultType, type ResultType } from '@kms/contracts';
import { address } from '../scenarios';

export type SearchState = {
  q: string;
  type?: ResultType;
  tag?: string;
  sort?: string;
};
export const resultsAnchor = 'search-results';
export const searchPath = (workspace: string) => '/w/' + encodeURIComponent(workspace) + '/search';
export const pdfPath = (workspace: string, book: string) =>
  '/w/' + encodeURIComponent(workspace) + '/pdf/' + encodeURIComponent(book);

export function readSearch(raw: Record<string, unknown>): SearchState {
  return {
    q: ['string', 'number', 'boolean'].includes(typeof raw.q) ? String(raw.q) : '',
    type: resultType.safeParse(raw.type).data,
    tag: raw.tag === 'rules' || raw.tag === 'travel' ? raw.tag : undefined,
    sort: raw.sort === 'title' || raw.sort === 'source' ? raw.sort : undefined,
  };
}

export function searchAddress(workspace: string, state: SearchState, settings?: string) {
  const { q, type, tag, sort } = state;
  return address(searchPath(workspace), {
    ws: workspace,
    q,
    ...(type ? { type } : {}),
    ...(tag ? { tag } : {}),
    ...(sort ? { sort } : {}),
    ...(settings ? { settings } : {}),
  });
}

export function safeSearchReturn(value: string | undefined, workspace: string) {
  if (!value?.startsWith(searchPath(workspace) + '?')) return undefined;
  const url = new URL(value, location.origin);
  return url.pathname === searchPath(workspace) ? url.pathname + url.search : undefined;
}

/** A library address the PDF viewer may return to: a Files folder with its filter and file. */
export function safeLibraryReturn(value: string | undefined, workspace: string) {
  const prefix = '/w/' + encodeURIComponent(workspace) + '/page/';
  if (!value?.startsWith(prefix)) return undefined;
  const url = new URL(value, location.origin);
  return /^[\w-]+$/.test(url.pathname.slice(prefix.length)) ? url.pathname + url.search : undefined;
}
