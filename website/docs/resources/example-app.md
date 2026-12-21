---
title: Example app
description: Run the NitroUI example that calls every API.
---

# Example app

[`example/`](https://github.com/nhonn/nitro-apple-signin/tree/main/example) is a NitroUI app that calls every API: the HIG-styled `AppleSignInButton`, a sign-in with nonce and state, a credential-state check, and an option to forget the credential. On Android it shows that Sign in with Apple is unavailable.

| File                                       | Contents                                                                |
| ------------------------------------------ | ----------------------------------------------------------------------- |
| `example/src/App.tsx`                      | The screen that calls `isSupported`, `signIn` and `getCredentialState`. |
| `example/src/AppleSignInButton.tsx`        | The copyable [sign-in button](../guides/sign-in-button.mdx).            |
| `example/ios/NitroUI/NitroUI.entitlements` | The Sign in with Apple entitlement.                                     |
| `example/__tests__`                        | Native harness tests for iOS and Android.                               |

## Configure signing

The iOS target already has the Sign in with Apple entitlement. A real sign-in also needs an App ID with **Sign in with Apple** enabled in your team. Put your team and bundle identifier in `example/.env.local`. NitroUI passes its `NITRO_PUBLIC_*` keys to the iOS build settings, which `example/ios/Signing.xcconfig` reads:

```bash
cp example/.env.example example/.env.local   # then set NITRO_PUBLIC_APPLE_TEAM_ID and NITRO_PUBLIC_APP_BUNDLE_ID
```

Sign the device or simulator in to an Apple ID.

## Run

```bash
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>   # shows that Sign in with Apple is unavailable
```
