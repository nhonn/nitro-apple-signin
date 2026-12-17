# nitro-apple-signin

[![CI](https://github.com/nhonn/nitro-apple-signin/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-apple-signin/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-apple-signin)](https://www.npmjs.com/package/nitro-apple-signin)

Sign in with Apple for [NitroUI](https://nitro-ui.com) apps: Apple's `AuthenticationServices` on iOS, built with Nitro 1.0 (`nitro-core`). Android reports `isSupported() === false`.

```sh
bun add nitro-apple-signin
```

Requires `nitro-ui-renderer` 0.3.x through 0.6.x and the `nitro-core` nightly it ships with. Docs: [nitro-apple-signin.otterspark.xyz](https://nitro-apple-signin.otterspark.xyz). Setup and API: [package README](packages/nitro-apple-signin/README.md).

| Path                                                         | Contents                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-apple-signin`](packages/nitro-apple-signin) | The published package: `AppleSignIn` spec, Swift and Kotlin implementations, and the Swift package. See its [README](packages/nitro-apple-signin/README.md).                                                                                           |
| [`example`](example)                                         | A NitroUI app that calls every API, with a "Sign in with Apple" button styled to Apple's guidelines that you can copy (`example/src/AppleSignInButton.tsx`).                                                                                           |
| [`website`](website)                                         | The [documentation site](https://nitro-apple-signin.otterspark.xyz) (Docusaurus, deployed to Cloudflare Workers). Run it with `cd website && bun install && bun run start`.                                                                            |
| [`.agents/skills`](.agents/skills)                           | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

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

The workspace pins `nitro-core` and `nitrogen` to the nightly that NitroUI 0.3.x through 0.6.x depend on, so the package and the NitroUI CLI share one copy.

## Run the example

The example's iOS target already has the Sign in with Apple entitlement (`example/ios/NitroUI/NitroUI.entitlements`). A real sign-in also needs an App ID with **Sign in with Apple** enabled in your team. Put your team and bundle identifier in `example/.env` (read by `example/ios/Signing.xcconfig`), and sign the device or simulator in to an Apple ID:

```sh
cp example/.env.example example/.env   # then set APPLE_TEAM_ID and APP_BUNDLE_ID
```

Then:

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>   # shows that Sign in with Apple is unavailable
```

Restore the skills on a fresh clone with `bunx skills install`.

## License

[MIT](LICENSE)
