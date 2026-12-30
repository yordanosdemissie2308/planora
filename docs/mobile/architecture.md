# Mobile Architecture (Target)

Status: Expo/React Native configuration and architectural scaffold only. Not ready for store publication.

## Stack

Expo SDK 54, Expo Router 6, React Native 0.81, TypeScript, TanStack Query, Zustand, `@planora/api-client`, `@planora/shared-constants`, `@planora/shared-types`, `@planora/design-tokens`.

## Principles

- Shares the single `apps/api` backend; no second backend for mobile.
- `expo-secure-store` for session credentials backed by iOS Keychain / Android Keystore.
- Role-aware navigation derived from backend-verified roles and permissions; a person may be both a client and an organizer and switch permitted roles without duplicate accounts.
- UI gating is never the security boundary; backend authorization is authoritative.
- Push notifications via `expo-notifications`, deep links via `expo-linking` (`planora://` and HTTPS App Links / Universal Links).
- Offline-friendly read caching via TanStack Query persistence in a later stage; sensitive writes require connectivity and backend verification.
- Payments only through approved provider flows; no card data handled directly in the app.

## Publication Checklist (Unverified)

EAS build profiles are configured in `eas.json`, but no Android APK/AAB or iOS IPA build, signing, store submission, or notification/deep-link verification has been performed. Do not claim store readiness until these are verified.
