/**
 * Keeps the portraits already made while the visitor is away paying for another
 * one at Stripe. They stay on this device and are removed as soon as the next
 * portrait arrives or the visitor starts over. IndexedDB, because full-size
 * portraits don't fit in localStorage next to the two parent photos.
 */
const DB = 'minime';
const STORE = 'stash';
const KEY = 'portraits';

function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore(STORE);
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction(STORE, mode);
      const request = run(tx.objectStore(STORE));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}

export async function stashPortraits(portraits: string[]): Promise<boolean> {
  try {
    await withStore('readwrite', (store) => store.put(portraits, KEY));
    return true;
  } catch {
    return false;
  }
}

export async function loadStashedPortraits(): Promise<string[]> {
  try {
    const saved = await withStore<unknown>('readonly', (store) => store.get(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export async function clearStashedPortraits(): Promise<void> {
  try {
    await withStore('readwrite', (store) => store.delete(KEY));
  } catch {
    /* nothing was stored */
  }
}
