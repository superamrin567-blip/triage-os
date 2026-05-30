'use strict';
const IV_BYTES = 12;
const SALT_BYTES = 16;
self.addEventListener('message', async (event) => {
  const { id, op } = event.data;
  try {
    let result;
    switch (op) {
      case 'deriveKey': {
        const { pin, salt } = event.data;
        const keyMaterial = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), { name: 'PBKDF2' }, false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 100000, hash: 'SHA-256' }, keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
        const keyId = `key_${Date.now()}_${Math.random().toString(36).slice(2)}`;
        workerKeys.set(keyId, key);
        result = { keyId };
        break;
      }
      case 'encrypt': {
        const { keyId, payload } = event.data;
        const key = workerKeys.get(keyId);
        if (!key) throw new Error('Key not found');
        const plaintext = new TextEncoder().encode(JSON.stringify(payload));
        const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
        const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);
        result = { iv: Array.from(iv), ciphertext: Array.from(new Uint8Array(ciphertext)) };
        break;
      }
      case 'sha256': {
        const { input } = event.data;
        const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
        result = Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, '0')).join('');
        break;
      }
      default:
        throw new Error(`Unknown operation: ${op}`);
    }
    self.postMessage({ id, result });
  } catch (err) {
    self.postMessage({ id, error: err.message });
  }
});
const workerKeys = new Map();