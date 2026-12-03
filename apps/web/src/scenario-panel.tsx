import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { Button } from '@kms/ui';
import { request } from './api';
import { parseScenario, scenarioFlags } from './scenarios';
import { useSession } from './session';
import { usePreferences } from './workspace/preferences';

export function ScenarioPanel() {
  const { id } = useSession();
  const [value, setValue] = useState(new URLSearchParams(location.search).get('scenario') ?? '');
  const [status, setStatus] = useState('');
  if (!import.meta.env.DEV) return null;

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = new URL(location.href);
    const parsed = [...parseScenario(value)].join(',');
    if (parsed) url.searchParams.set('scenario', parsed);
    else url.searchParams.delete('scenario');
    location.assign(url);
  }

  async function mutate(action: string, success: string) {
    try {
      await request('/demo/' + action, z.undefined(), { method: 'POST' });
      if (action === 'reset') {
        usePreferences.persist.clearStorage();
        location.reload();
      } else setStatus(success);
    } catch {
      setStatus('Не удалось обновить тестовые данные.');
    }
  }

  return (
    <aside className="scenario-panel" aria-label="Инструменты прототипа">
      <details>
        <summary>Сценарии прототипа</summary>
        <div className="scenario-panel__content">
          <form className="form-stack" onSubmit={apply}>
            <label htmlFor="scenario-value">Сценарий</label>
            <input
              id="scenario-value"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <p className="kms-note">Параметры через запятую: {scenarioFlags.join(', ')}.</p>
            <Button type="submit" size="sm">
              Применить
            </Button>
          </form>
          {id === 'owner' && (
            <div className="kms-actions">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void mutate('revoke', 'Доступ Бориса отозван')}
              >
                Отозвать доступ Бориса
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void mutate('cancel-invitation', 'Приглашение отменено')}
              >
                Отменить приглашение
              </Button>
            </div>
          )}
          <Button size="sm" variant="text" onClick={() => void mutate('reset', '')}>
            Сбросить тестовые данные
          </Button>
          {status && <p role="status">{status}</p>}
        </div>
      </details>
    </aside>
  );
}
