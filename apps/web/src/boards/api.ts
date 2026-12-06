import { useQuery } from '@tanstack/react-query';
import { board as boardSchema } from '@kms/contracts';
import { request } from '../api';
import { useSession } from '../session';
import { homePath } from '../workspace/switcher';

export const boardPath = (workspace: string, id: string) =>
  homePath(workspace) + '/board/' + encodeURIComponent(id);
export const boardApi = (workspace: string, id: string) =>
  '/workspaces/' + encodeURIComponent(workspace) + '/boards/' + encodeURIComponent(id);
export const boardKey = (member: string | undefined, workspace: string, id: string) => [
  'board',
  member,
  workspace,
  id,
];

export function useBoard(workspace: string, id: string, enabled = true) {
  const session = useSession();
  return useQuery({
    queryKey: boardKey(session.id, workspace, id),
    queryFn: ({ signal }) => request(boardApi(workspace, id), boardSchema, { signal }),
    enabled: enabled && !!session.id,
    retry: false,
    refetchOnWindowFocus: false,
  });
}

/** Chat delivery between tabs uses browser-local mock storage (Phase 7 constraint, S09-B4). */
export const chatChannel = (workspace: string, id: string) => 'kms-board-chat:' + workspace + '/' + id;

export function formatTime(at: number, now = Date.now()) {
  const date = new Date(at);
  const time = date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const today = new Date(now);
  const yesterday = new Date(now);
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return time;
  if (date.toDateString() === yesterday.toDateString()) return 'вчера, ' + time;
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) + ', ' + time;
}

/** The plan remembers its scroll before opening its board, so «К плану» returns to it (S09-B1). */
export const planScrollKey = (workspace: string, page: string) => 'kms-plan-scroll:' + workspace + '/' + page;
export function rememberPlanScroll(workspace: string, page: string) {
  sessionStorage.setItem(planScrollKey(workspace, page), String(window.scrollY));
}
