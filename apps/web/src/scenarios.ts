import type { AccountId } from '@kms/contracts';

export const scenarioFlags = [
  'owner',
  'member',
  'reader',
  'invitee',
  'wrong-account',
  'revoked',
  'offline',
  'slow',
  'create-fail',
  'save-conflict',
  'no-ai',
  'ai-failure',
  'reference-down',
  'reference-unconfigured',
  'comment-fail',
  'pdf-denied',
  'helper-offline',
  'ocr-fail',
  'recognition-fail',
  'audio-action-fail',
  'recap-save-fail',
  'team',
  'ai-key-invalid',
  'ai-unreachable',
  'settings-fail',
  'export-fail',
  'import',
  'import-fail',
  'library',
] as const;

export type ScenarioFlag = (typeof scenarioFlags)[number];

export function parseScenario(raw: string | null): Set<ScenarioFlag> {
  const requested = new Set((raw ?? '').split(','));
  return new Set(scenarioFlags.filter((flag) => requested.has(flag)));
}

export function scenarioAccount(flags: Set<ScenarioFlag>): AccountId | undefined {
  if (flags.has('owner')) return 'owner';
  if (flags.has('reader')) return 'anya';
  if (flags.has('wrong-account')) return 'wrong';
  if (flags.has('member') || flags.has('invitee') || flags.has('revoked')) return 'boris';
  return undefined;
}

export function address(path: string, extra: Record<string, string> = {}) {
  const url = new URL(path, window.location.origin);
  const scenario = new URLSearchParams(window.location.search).get('scenario');
  if (scenario) url.searchParams.set('scenario', scenario);
  const lang = new URLSearchParams(location.search).get('lang');
  if (lang === 'en') url.searchParams.set('lang', lang);
  for (const [key, value] of Object.entries(extra)) url.searchParams.set(key, value);
  return url.pathname + url.search + url.hash;
}
