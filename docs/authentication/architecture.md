# Authentication Architecture (Target)

Status: architecture definition. Authentication is not implemented yet.

## Unified Identity

- One `User` record per person across all web apps and mobile.
- Email/password login and future federated flows are handled exclusively by `apps/api`.
- Passwords are stored only as salted hashes (e.g. Argon2id) server-side; plaintext passwords are never stored or logged.
- First-party web apps prefer secure HttpOnly, Secure, SameSite server-side session cookies with CSRF protection on state-changing requests.
- Mobile uses platform-secure credential storage (`expo-secure-store` / Keychain / Keystore) for token lifecycle; no secrets are bundled in Expo public env variables.
- `EXPO_PUBLIC_API_URL` is a non-secret endpoint configuration only.

## Token & Session Rules

- Short-lived access credentials, refresh rotation, revocation on logout and role/permission changes.
- No privileged tokens in browser `localStorage`.
- `api-client` defaults to `credentials: 'include'` for web and accepts an injected `getAccessToken` callback for mobile.

## Account Creation & Invitations

Staff, Admin, and Payment Office accounts are created only via Super Admin secure invitation and activation flows with expiring, single-use tokens and independent credential setup. Admin accounts cannot elevate their own role or create Super Admins.

## Verification Isolation

Fayda identity verification is a distinct process from password authentication and organizer platform approval. No simulated verification success is permitted.
