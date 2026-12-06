import { useRouter, useRouterState } from '@tanstack/react-router';

// The Settings window keeps its open section in the URL (ADR 0069), over the current screen.

export const settingsSections = [
  'account',
  'ai',
  'kms',
  'workspace',
  'members',
  'files',
  'export',
  'module',
] as const;
export type SettingsSection = (typeof settingsSections)[number];

let trigger: HTMLElement | null = null;

export function readSettingsSection(search: string): SettingsSection | undefined {
  const value = new URLSearchParams(search).get('settings');
  return settingsSections.find((section) => section === value);
}

export function settingsAddress(section?: SettingsSection) {
  const url = new URL(window.location.href);
  if (section) url.searchParams.set('settings', section);
  else url.searchParams.delete('settings');
  return url.pathname + url.search + url.hash;
}

export function useSettingsSection() {
  return useRouterState({ select: (state) => readSettingsSection(state.location.searchStr) });
}

/** Opens Settings over the current screen and remembers where focus returns when it closes. */
export function useOpenSettings() {
  const router = useRouter();
  return (section: SettingsSection) => {
    if (!readSettingsSection(window.location.search))
      trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    router.history.push(settingsAddress(section));
  };
}

export function settingsTrigger() {
  const element = trigger;
  trigger = null;
  return element?.isConnected ? element : null;
}
