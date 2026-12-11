// Pembungkus tipis IndexedDB untuk cerita tersimpan dan antrean offline.
const DB_NAME = 'dicoding-story';
const DB_VERSION = 1;
const SAVED_STORE = 'saved';
const PENDING_STORE = 'pending';

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SAVED_STORE)) {
        db.createObjectStore(SAVED_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(PENDING_STORE)) {
        db.createObjectStore(PENDING_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function run(storeName, mode, action) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const request = action(store);
        tx.oncomplete = () => {
          db.close();
          resolve(request?.result);
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      })
  );
}

export function saveStory(story) {
  return run(SAVED_STORE, 'readwrite', (store) => store.put(story));
}

export function getSavedStories() {
  return run(SAVED_STORE, 'readonly', (store) => store.getAll());
}

export function deleteSavedStory(id) {
  return run(SAVED_STORE, 'readwrite', (store) => store.delete(id));
}

export function queueStory(story) {
  return run(PENDING_STORE, 'readwrite', (store) => store.add(story));
}

export function getPendingStories() {
  return run(PENDING_STORE, 'readonly', (store) => store.getAll());
}

export function deletePendingStory(id) {
  return run(PENDING_STORE, 'readwrite', (store) => store.delete(id));
}
