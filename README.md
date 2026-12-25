# nitro-apple-signin

[![CI](https://github.com/nhonn/nitro-apple-signin/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-apple-signin/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-apple-signin)](https://www.npmjs.com/package/nitro-apple-signin)

**Add native Sign in with Apple to NitroUI apps on iOS, with one JavaScript API that reports itself unsupported on Android.**

Sign in with Apple for [NitroUI](https://nitro-ui.com) apps: Apple's `AuthenticationServices` on iOS, built with Nitro 1.0 (`nitro-core`). Android reports `isSupported() === false`.

```sh
bun add nitro-apple-signin
```

Requires `nitro-ui-renderer` 0.3.0 or later and the `nitro-core` nightly it ships with. Docs: [nitro-apple-signin.otterspark.xyz](https://nitro-apple-signin.otterspark.xyz). Setup and API: [package README](packages/nitro-apple-signin/README.md).

| Path                                                         | Contents                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-apple-signin`](packages/nitro-apple-signin) | The published package: `AppleSignIn` spec, Swift and Kotlin implementations, and the Swift package. See its [README](packages/nitro-apple-signin/README.md).                                                                                           |
| [`example`](example)                                         | A NitroUI app that calls every API, with a "Sign in with Apple" button styled to Apple's guidelines that you can copy (`example/src/AppleSignInButton.tsx`).                                                                                           |
| [`website`](website)                                         | The [documentation site](https://nitro-apple-signin.otterspark.xyz) ([Nimbus](https://nimbus-docs.com), deployed to Cloudflare Workers). Run it with `cd website && bun install && bun run dev`.                                                       |
| [`.agents/skills`](.agents/skills)                           | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## FAQ

**How do I add Sign in with Apple to a NitroUI app?**
Run `bun add nitro-apple-signin` and `bun run nitro-ui prepare`, enable Sign in with Apple on the app's identifier and in its entitlements, then call `AppleSignIn.signIn({ scopes: ['fullName', 'email'] })`. See [Quick start](https://nitro-apple-signin.otterspark.xyz/docs/getting-started/quick-start).

**Does it work on Android?**
No: Apple has no native Sign in with Apple on Android. There `AppleSignIn.isSupported()` returns `false` and the other methods reject with `NOT_SUPPORTED`, so the same code runs on both platforms.

**Why are the user's email and name missing?**
Apple sends `email` and `fullName` only on the first sign-in, and only for the scopes you request. Send them to your backend with the `identityToken` on that first sign-in.

**How do I verify the sign-in on my server?**
Pass a raw, single-use `nonce` to `signIn`, then send the backend the `identityToken`, the raw nonce and the `authorizationCode`. The module hashes the nonce with SHA-256 before it goes to Apple, so the token's `nonce` claim holds that hash. See [Backend verification](https://nitro-apple-signin.otterspark.xyz/docs/guides/backend-verification).

**How is it different from expo-apple-authentication or @invertase/react-native-apple-authentication?**
`nitro-apple-signin` is built for NitroUI apps on Nitro 1.0 (`nitro-core`) and calls Apple's `AuthenticationServices` directly, with no third-party SDK. It ships no button UI: copy the example app's `AppleSignInButton.tsx`, styled to Apple's guidelines.

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test         # TypeScript unit tests
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the native tests and pull request checklist, and the [changelog](packages/nitro-apple-signin/CHANGELOG.md) for releases.

The workspace pins `nitro-core` and `nitrogen` to the nightly that NitroUI 0.3.x through 0.7.x depend on, so the package and the NitroUI CLI share one copy.

## Run the example

The example's iOS target already has the Sign in with Apple entitlement (`example/ios/NitroUI/NitroUI.entitlements`). A real sign-in also needs an App ID with **Sign in with Apple** enabled in your team. Put your team and bundle identifier in `example/.env.local` (NitroUI passes its `NITRO_PUBLIC_*` keys to the iOS build settings, which `example/ios/Signing.xcconfig` reads), and sign the device or simulator in to an Apple ID:

```sh
cp example/.env.example example/.env.local   # then set NITRO_PUBLIC_APPLE_TEAM_ID and NITRO_PUBLIC_APP_BUNDLE_ID
```

Then:

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>   # shows that Sign in with Apple is unavailable
```

Restore the skills on a fresh clone with `bunx skills install`.

Part of [OtterSpark OSS](https://oss.otterspark.xyz/).

## License

[MIT](LICENSE)
