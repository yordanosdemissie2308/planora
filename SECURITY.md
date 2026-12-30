# Security Policy

## Reporting

Report suspected vulnerabilities privately to the Planora maintainers. Do not open public issues containing credentials, identity data, or exploit details.

## Baseline Rules

- Never commit `.env`, private keys, tokens, or production credentials. Use `.env.example` placeholders only.
- Never store secrets in web or mobile application source, bundles, or public environment variables.
- Backend (`apps/api`) is the sole authority for authentication, authorization, validation, and privileged actions.
- Never rely on UI-level role checks to protect privileged endpoints.
- Never store plaintext passwords or raw biometric/identity credentials.
- Do not implement simulated identity verification or fake payment success.
- Preserve audit records for privileged actions and verification events.

See `docs/security/baseline.md` for implemented controls and required pre-production hardening. Security compliance is not claimed until verified.
