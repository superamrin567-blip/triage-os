# TriageOS — Clinical Decision Support for Community Health Workers

**Live at:** https://superamrin567-blip.github.io/triage-os/

## What is TriageOS?

TriageOS is an offline-first PWA (Progressive Web App) that provides WHO IMCI-referenced clinical decision support for community health workers in low-connectivity zones.

### Key Features:
- ✅ **Fully offline** — Works on $40 smartphones with zero internet
- ✅ **WHO IMCI protocols** — Childhood pneumonia (P-01) and malaria triage (P-02)
- ✅ **End-to-end encryption** — AES-256-GCM with PBKDF2 key derivation
- ✅ **Pseudonymisation** — Patient tokens, no PII transmitted
- ✅ **Tamper-evident ledger** — SHA-256 hash-chained audit trail
- ✅ **Background sync** — Records upload automatically when online
- ✅ **Bilingual** — English and Greek

## Architecture

### Core Modules:
- **coreEngine.js** — IndexedDB + AES-256-GCM encryption
- **privacy.js** — HMAC-SHA-256 patient token generation
- **openMRS.js** — FHIR R4 integration layer
- **syncTelemetry.js** — Outbound queue management
- **sw.js** — Service Worker (offline-first + background sync)
- **crypto-worker.js** — WebCrypto operations in Web Worker

## Privacy & Security

- **No PII Transmitted**: Patient names replaced with 64-char HMAC-SHA-256 tokens
- **Encryption**: All records encrypted with AES-256-GCM before storage
- **Audit Trail**: Immutable SHA-256 hash chain
- **Compliance**: GDPR Art. 4(5), 25, 32 — Pseudonymisation by design

## Getting Started

### Open the PWA:
1. Visit: https://superamrin567-blip.github.io/triage-os/
2. On mobile: Tap browser menu → "Add to Home Screen"
3. Works completely offline

## Status

⚠️ **Draft v0.1** — Unvalidated. Pending clinical review.

---

**TriageOS** — *Clinical guidance where there is no clinical guidance.*