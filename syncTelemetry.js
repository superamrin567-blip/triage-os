'use strict';
const SYNC_DB_NAME = 'TriageOS_SyncQueue';
const SYNC_DB_VERSION = 1;
const QUEUE_STORE = 'outbound_queue';
let _syncConfig = { endpoint: null, apiKey: null, useOpenMRS: false, batchSize: 20 };
function configure(config) { _syncConfig = { ..._syncConfig, ...config }; }
function openSyncDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(SYNC_DB_NAME, SYNC_DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(QUEUE_STORE)) {
        const store = db.createObjectStore(QUEUE_STORE, { keyPath: 'queueId', autoIncrement: true });
        store.createIndex('status', 'status', { unique: false });
        store.createIndex('timestamp', 'timestamp', { unique: false });
      }
    };
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}
const SyncTelemetry = { configure, openSyncDB };
if (typeof module !== 'undefined' && module.exports) { module.exports = SyncTelemetry; } else { window.SyncTelemetry = SyncTelemetry; }