import { accountId, apiError, type AccountId, type ApiFailure } from '@kms/contracts';
import type { z } from 'zod';
import { parseScenario, scenarioAccount } from './scenarios';

const storage = 'kms-demo-account';
export const draftKey = (workspaceId: string) =>
  'kms-demo-draft:' + getAccount() + ':' + workspaceId;

export function selectInitialAccount(): AccountId | undefined {
  const flags = parseScenario(new URLSearchParams(location.search).get('scenario'));
  const account = scenarioAccount(flags);
  const marker = 'kms-demo-selected-scenario';
  const selected = [...flags].find((flag) => scenarioAccount(new Set([flag])) === account);
  if (!account) sessionStorage.removeItem(marker);
  else if (selected && sessionStorage.getItem(marker) !== selected) {
    setAccount(account);
    sessionStorage.setItem(marker, selected);
  }
  return getAccount();
}

export function getAccount() {
  return accountId.safeParse(sessionStorage.getItem(storage)).data;
}

export function setAccount(account?: AccountId) {
  if (account) sessionStorage.setItem(storage, account);
  else sessionStorage.removeItem(storage);
}

export class ApiError extends Error {
  constructor(public readonly data: ApiFailure) {
    super(data.code);
  }
}

type RequestOptions = {
  method?: 'POST' | 'PUT';
  body?: unknown;
  signal?: AbortSignal;
};

async function send(url: string, options: RequestOptions = {}) {
  const headers = new Headers();
  const account = getAccount();
  if (account) {
    headers.set('x-kms-demo-account', account);
    if (localStorage.getItem('kms-demo-ai:' + account)) headers.set('x-kms-demo-ai', 'connected');
  }
  const scenario = new URLSearchParams(location.search).get('scenario');
  if (scenario) headers.set('x-kms-demo-scenario', scenario);
  const workspaceId = url.match(/^\/workspaces\/([^/]+)$/)?.[1];
  if (workspaceId && sessionStorage.getItem(draftKey(decodeURIComponent(workspaceId))))
    headers.set('x-kms-demo-unsaved', 'yes');
  if (options.body !== undefined && !(options.body instanceof FormData))
    headers.set('content-type', 'application/json');
  return fetch('/api' + url, {
    method: options.method,
    body:
      options.body instanceof FormData
        ? options.body
        : options.body === undefined
          ? undefined
          : JSON.stringify(options.body),
    headers,
    signal: options.signal,
  });
}

export async function request<T>(
  url: string,
  result: z.ZodType<T>,
  options?: RequestOptions,
): Promise<T> {
  const response = await send(url, options);
  const payload = response.status === 204 ? undefined : await response.json();
  if (!response.ok) throw new ApiError(apiError.parse(payload));
  return result.parse(payload);
}

export async function requestPdf(url: string, signal: AbortSignal) {
  const response = await send(url, { signal });
  if (!response.ok) throw new ApiError(apiError.parse(await response.json()));
  return new Uint8Array(await response.arrayBuffer());
}

export async function requestAttachment(url: string) {
  const response = await send(url);
  if (!response.ok) throw new ApiError(apiError.parse(await response.json()));
  return response.blob();
}
