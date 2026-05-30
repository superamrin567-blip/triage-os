'use strict';
const PRIVACY_DB_NAME = 'TriageOS_Privacy';
const PRIVACY_DB_VERSION = 1;
const SALT_STORE = 'device_salt';
const SALT_KEY = 'primary';
const SALT_BYTE_LENGTH = 32;
function openPrivacyDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(PRIVACY_DB_NAME, PRIVACY_DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(SALT_STORE)) {
        db.createObjectStore(SALT_STORE, { keyPath: 'key' });
      }
    };
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}
async function getOrCreateDeviceSalt() {
  const db = await openPrivacyDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SALT_STORE, 'readwrite');
    const store = tx.objectStore(SALT_STORE);
    const getReq = store.get(SALT_KEY);
    getReq.onsuccess = (event) => {
      const existing = event.target.result;
      if (existing) { resolve(new Uint8Array(existing.salt)); return; }
      const newSalt = crypto.getRandomValues(new Uint8Array(SALT_BYTE_LENGTH));
      const putReq = store.put({ key: SALT_KEY, salt: newSalt.buffer });
      putReq.onsuccess = () => resolve(newSalt);
      putReq.onerror = (e) => reject(e.target.error);
    };
    getReq.onerror = (event) => reject(event.target.error);
  });
}
async function generatePatientToken(caseIdentifier) {
  if (!caseIdentifier || typeof caseIdentifier !== 'string') { throw new Error('[Privacy] generatePatientToken: caseIdentifier must be a non-empty string.'); }
  const salt = await getOrCreateDeviceSalt();
  const encoder = new TextEncoder();
  const signingKey = await crypto.subtle.importKey('raw', salt.buffer, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', signingKey, encoder.encode(caseIdentifier.trim().toLowerCase()));
  return Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('');
}
const Privacy = { generatePatientToken, getOrCreateDeviceSalt };
if (typeof module !== 'undefined' && module.exports) { module.exports = Privacy; } else { window.Privacy = Privacy; }