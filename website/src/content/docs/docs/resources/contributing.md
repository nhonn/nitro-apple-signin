---
title: Contributing
description: Set up the repo, run the checks and work on the docs.
---

Bug reports, fixes and documentation improvements are welcome. The full guide is [CONTRIBUTING.md](https://github.com/nhonn/nitro-apple-signin/blob/main/CONTRIBUTING.md).

## Set up

You need [Bun](https://bun.sh) 1.4.4 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```bash
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                                  | Contents                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------- |
| `packages/nitro-apple-signin/src`                     | The TypeScript API and the `AppleSignIn.nitro.ts` Nitro spec. |
| `packages/nitro-apple-signin/ios`                     | The Swift implementation.                                     |
| `packages/nitro-apple-signin/android/src/main/java/…` | The Kotlin implementation, which reports `NOT_SUPPORTED`.     |
| `example`                                             | A NitroUI app that calls every API, and the native tests.     |
| `website`                                             | This documentation site.                                      |

After changing `AppleSignIn.nitro.ts` or a type in `src/types`, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

```bash
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
bun run test           # TypeScript unit tests
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

Native tests use [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) and live in `example/__tests__`. Name platform-only tests `*.ios.harness.ts` or `*.android.harness.ts`. Harness tests must not show Apple's sign-in sheet: nothing can dismiss it in CI.

## Pull requests

- Keep the Swift and Kotlin implementations in step.
- Every native failure must reject with a `[CODE]`-tagged message. Add a new code to `appleSignInErrorCodes`, the README table, these docs and both native error types.
- Add an entry under `## [Unreleased]` in `packages/nitro-apple-signin/CHANGELOG.md` for user-visible changes.

## Work on the docs

The site is a standalone [Astro Starlight](https://starlight.astro.build) project in `website/`, outside the Bun workspace:

```bash
cd website
bun install
bun run dev     # dev server with live reload
bun run build   # production build into dist/; fails on broken links
bun run check   # type-check with astro check
```
