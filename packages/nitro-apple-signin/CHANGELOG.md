# Changelog

All notable changes to `nitro-apple-signin` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

### Added

- `AppleSignIn` Nitro module for NitroUI apps: Sign in with Apple through `AuthenticationServices` on iOS, with Swift and Kotlin implementations. Peer-depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` (NitroUI 0.3.x).
- `isSupported`, `signIn` and `getCredentialState`.
- `fullName` and `email` scopes, a raw `nonce` hashed with SHA-256 before it goes to Apple, and a `state` echoed back in the credential.
- `AppleSignInResult` that resolves `success` or `cancelled`, the `isAppleSignInSuccess` type guard, and the `signInWithApple()` helper.
- `[CODE]`-tagged errors with `getAppleSignInErrorCode` and the `appleSignInErrorCodes` list.
- Android reports `isSupported() === false` and rejects every other call with `NOT_SUPPORTED`.
