# Changelog

All notable changes to `nitro-apple-signin` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

### Changed

- Supports NitroUI 0.7.0 and later releases: the `nitro-ui-renderer` peer range is now `>=0.3.0`, with no upper bound (was `>=0.3.0 <0.7.0`). NitroUI 0.7.0 still ships `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, so no native changes are needed. The example app now uses NitroUI 0.7.0.

## [0.1.3-beta.1] - 2026-12-18

Prerelease to test publishing from CI. The package code is the same as 0.1.2.

### Added

- Releases publish to npm from CI with provenance; prereleases go to the `next` dist-tag.

## [0.1.2] - 2026-12-17

### Changed

- Supports NitroUI 0.5.x and 0.6.x: the `nitro-ui-renderer` peer range is now `>=0.3.0 <0.7.0`. NitroUI 0.6.1 still ships `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, so no native changes are needed. The example app now uses NitroUI 0.6.1.

## [0.1.1] - 2026-12-07

### Changed

- Supports NitroUI 0.4.x: the `nitro-ui-renderer` peer range is now `>=0.3.0 <0.5.0`. NitroUI 0.4.0 ships the same `nitro-core` nightly, so no native changes are needed.

## [0.1.0] - 2026-12-03

### Added

- `AppleSignIn` Nitro module for NitroUI apps: Sign in with Apple through `AuthenticationServices` on iOS, with Swift and Kotlin implementations. Peer-depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` (NitroUI 0.3.x).
- `isSupported`, `signIn` and `getCredentialState`.
- `fullName` and `email` scopes, a raw `nonce` hashed with SHA-256 before it goes to Apple, and a `state` echoed back in the credential.
- `[CODE]`-tagged errors with `getAppleSignInErrorCode` and the `appleSignInErrorCodes` list.
- Android reports `isSupported() === false` and rejects every other call with `NOT_SUPPORTED`.
