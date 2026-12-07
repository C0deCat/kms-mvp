import type { NoteBlock } from '@kms/contracts';
import { getAccount } from '../api';
import { parsePdfRegion } from '../discovery/pdf-region';

export const blockMime = 'application/x-kms-note-block';

export function copyToken(block: NoteBlock, page: string) {
  const token = 'kms-block:' + crypto.randomUUID();
  sessionStorage.setItem(token, JSON.stringify({ account: getAccount(), block: { ...block, copiedFrom: { page, block: block.id } } }));
  return token;
}

export function pastedBlock(value: string, workspace: string): Partial<NoteBlock> | undefined {
  if (value.startsWith('kms-block:')) {
    const stored = sessionStorage.getItem(value);
    if (!stored) return;
    const { account, block } = JSON.parse(stored) as {
      account: string;
      block: NoteBlock;
    };
    if (account === getAccount()) return block;
    return;
  }
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return;
  }
  if (url.origin === location.origin) {
    const match = url.pathname.match(/^\/w\/([^/]+)\/pdf\/(rest|chronicle)$/);
    const page = Number(url.searchParams.get('page'));
    if (match?.[1] !== workspace || !Number.isSafeInteger(page) || page < 1) return;
    const region = parsePdfRegion(url.searchParams.get('region'));
    if (url.searchParams.has('region') && !region) return;
    const file = match[2];
    return {
      kind: 'quote',
      sourceKind: 'pdf',
      target: file,
      page,
      region,
      replaces: false,
      source: file === 'rest' ? 'PHB 2024.pdf' : 'Хроники Вейрмута · книга мастера.pdf',
      text: url.searchParams.get('mark') ?? 'Выделенная область',
    };
  }
  if (url.origin === 'https://5e.tools' && url.pathname === '/variantrules.html') {
    return {
      kind: 'quote',
      sourceKind: 'reference',
      target: url.origin + url.pathname + url.hash,
      source: '5etools · Short Rest',
      text: 'Short Rest uses a brief stop to recover before travelling again.',
      replaces: false,
    };
  }
}
