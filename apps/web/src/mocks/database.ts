import { seed, type Database } from './seed';

let openPromise: Promise<IDBDatabase> | undefined;

function open() {
  openPromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('kms-mvp-prototype', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('data');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return openPromise;
}

/** The read and write share a transaction, including when requests arrive from two tabs. */
export async function transaction<T>(update: (state: Database) => T): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('data', 'readwrite');
    const store = tx.objectStore('data');
    let result: T;
    let failure: unknown;
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(failure ?? tx.error);
    const request = store.get('current');
    request.onsuccess = () => {
      try {
        const state = (request.result as Database | undefined) ?? seed();
        result = update(state);
        store.put(state, 'current');
      } catch (error) {
        failure = error;
        tx.abort();
      }
    };
  });
}

export function resetDatabase() {
  return transaction((state) =>
    Object.assign(
      state,
      {
        notes: undefined,
        files: undefined,
        messages: undefined,
        folders: undefined,
        helpers: undefined,
        uploads: undefined,
        records: undefined,
        addedRecords: undefined,
        recordEdits: undefined,
        npcLayouts: undefined,
        boards: undefined,
        chats: undefined,
        dicePins: undefined,
        diceRolls: undefined,
        ai: undefined,
        languages: undefined,
        removedDevices: undefined,
        exports: undefined,
        sources: undefined,
        references: undefined,
        imports: undefined,
        importedColumns: undefined,
      },
      seed(),
    ),
  );
}
