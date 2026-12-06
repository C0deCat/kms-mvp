import { useRouter } from '@tanstack/react-router';
import type { Workspace } from '@kms/contracts';
import { AuthCard, Button } from '@kms/ui';
import { address } from '../scenarios';
import { homePath } from '../workspace/switcher';

/** A closed board and a missing one answer the same, so the screen reveals nothing about it (S09-B3). */
export function BoardNoAccess({ workspace }: { workspace: Workspace }) {
  const router = useRouter();
  return (
    <div className="board-closed">
      <AuthCard
        brand={false}
        icon="lock"
        title="Нет доступа к этой доске"
        description="Доска закрыта для вас или удалена. Если она вам нужна, попросите доступ у владельца пространства."
      >
        <Button
          href={address(homePath(workspace.id))}
          onClick={(event) => {
            event.preventDefault();
            router.history.push(address(homePath(workspace.id)));
          }}
        >
          На главную
        </Button>
        <Button variant="secondary" icon="chevronLeft" onClick={() => router.history.back()}>
          Назад
        </Button>
      </AuthCard>
    </div>
  );
}
