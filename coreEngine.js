'use strict';
const DB_NAME = 'TriageOS_Kernel';
const DB_VERSION = 1;
const STORE_CLINICAL = 'clinical_records';
const STORE_AUDIT = 'system_audit_records';
const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_HASH = 'SHA-256';
const AES_KEY_LENGTH = 256;
const AES_MODE = 'AES-GCM';
const IV_BYTE_LENGTH = 12;
const SALT_BYTE_LENGTH = 16;
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_CLINICAL)) {
        const clinicalStore = db.createObjectStore(STORE_CLINICAL, { keyPath: 'id', autoIncrement: true });
        clinicalStore.createIndex('synced', 'synced', { unique: false });
        clinicalStore.createIndex('timestamp', 'timestamp', { unique: false });
        clinicalStore.createIndex('chainIndex', 'chainIndex', { unique: true });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIT)) {
        const auditStore = db.createObjectStore(STORE_AUDIT, { keyPath: 'id', autoIncrement: true });
        auditStore.createIndex('timestamp', 'timestamp', { unique: false });
        auditStore.createIndex('chainIndex', 'chainIndex', { unique: true });
      }
    };
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}
const CoreEngine = { STORE_CLINICAL, STORE_AUDIT, openDatabase };
if (typeof module !== 'undefined' && module.exports) { module.exports = CoreEngine; } else { window.CoreEngine = CoreEngine; }