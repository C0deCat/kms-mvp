import type { LibraryItem } from '@kms/contracts';

export const libraryPath = (workspace: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/library';
export const recordingPath = (workspace: string, file: string) =>
  '/w/' + encodeURIComponent(workspace) + '/file/' + encodeURIComponent(file);
export const recapSettingsPath = (workspace: string, file: string) =>
  recordingPath(workspace, file) + '/summary';
export const fileSize = (bytes: number) =>
  bytes && bytes < 1024
    ? bytes + ' Б'
    : bytes
      ? new Intl.NumberFormat('ru', { maximumFractionDigits: 1 }).format(
          bytes / 1024 ** (bytes >= 1024 ** 2 ? 2 : 1),
        ) + (bytes >= 1024 ** 2 ? ' МБ' : ' КБ')
      : '—';
export const fileIcon = (file: LibraryItem) =>
  file.kind === 'audio' ? 'audio' : file.kind === 'image' ? 'image' : 'pdf';
