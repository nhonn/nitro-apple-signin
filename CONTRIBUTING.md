# Contributing

Thanks for helping improve `nitro-apple-signin`. Bug reports, fixes and documentation improvements are welcome.

## Before you open an issue

Most sign-in failures come from the app's setup, not the library. Check these first:

- **`SIGN_IN_FAILED` with `ASAuthorizationError` 1000**: the app lacks the `com.apple.developer.applesignin` entitlement, its App ID does not have **Sign in with Apple** enabled, or the device is not signed in to an Apple ID.
- **`notFound` from `getCredentialState`**: the user ID belongs to another app or developer team, or the device is signed in to another Apple ID.
- **`NOT_SUPPORTED` on Android**: expected. Apple offers no native Sign in with Apple on Android; check `AppleSignIn.isSupported()` before showing the button.

See the [package README](packages/nitro-apple-signin/README.md#set-up-ios) for the full setup. Report a bug with the [bug template](https://github.com/nhonn/nitro-apple-signin/issues/new/choose), including the error code from `getAppleSignInErrorCode(error)` and the full error message.

## Set up

You need [Bun](https://bun.sh) 1.4.4 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                                  | Contents                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------- |
| `packages/nitro-apple-signin/src`                     | The TypeScript API and the `AppleSignIn.nitro.ts` Nitro spec. |
| `packages/nitro-apple-signin/ios`                     | The Swift implementation.                                     |
| `packages/nitro-apple-signin/android/src/main/java/…` | The Kotlin implementation, which reports `NOT_SUPPORTED`.     |
| `example`                                             | A NitroUI app that calls every API, and the native tests.     |

After changing `AppleSignIn.nitro.ts` or a type in `src/types`, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
bun run test
```

`bun install` sets up a pre-commit hook (`.githooks/pre-commit`) that runs the lint, format and typecheck checks.

`bun run test` runs the TypeScript unit tests. Native behaviour is covered by [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests in `example/__tests__`, which run inside the example app:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

CI builds the example and runs the harness tests on an iOS simulator and an Android emulator. Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`. Harness tests must not show Apple's sign-in sheet: nothing can dismiss it in CI.

To try a sign-in by hand, see [Run the example](README.md#run-the-example).

## Pull requests

- Keep the Swift and Kotlin implementations in step. Android rejects every call except `isSupported` with `NOT_SUPPORTED`.
- Every native failure must reject with a `[CODE]`-tagged message from `AppleSignInErrorCode`. Add a new code to `appleSignInErrorCodes`, the README table, and both native error types.
- Add an entry under `## [Unreleased]` in [`packages/nitro-apple-signin/CHANGELOG.md`](packages/nitro-apple-signin/CHANGELOG.md) for user-visible changes.
- Add or update harness tests for native behaviour that can run without an Apple ID.

## Releasing

Maintainers release from `main`:

1. Move the `[Unreleased]` entries in the changelog under a new version heading and update the compare links.
2. Bump `version` in `packages/nitro-apple-signin/package.json`.
3. Tag the commit `vX.Y.Z`, then run `bun publish` in `packages/nitro-apple-signin`.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
