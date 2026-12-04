import type { LibraryItem } from '@kms/contracts';
import { address } from '../scenarios';
import { materialPath } from '../workspace/home';
import { pdfPath } from '../discovery/location';

export const libraryPath = (workspace: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/library';
export const recordingPath = (workspace: string, file: string) =>
  '/w/' + encodeURIComponent(workspace) + '/file/' + encodeURIComponent(file);
export function libraryFileHref(workspace: string, item: LibraryItem) {
  if (item.pdf) return address(pdfPath(workspace, item.pdf));
  if (item.kind === 'audio') return address(recordingPath(workspace, item.id));
  return address(materialPath(workspace, item.folder || 'files'), { file: item.id });
}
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
