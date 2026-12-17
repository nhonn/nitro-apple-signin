# nitro-apple-signin

Sign in with Apple for [NitroUI](https://nitro-ui.com) apps. iOS uses Apple's `AuthenticationServices`, with no third-party SDK. Built on Nitro 1.0 (`nitro-core`) with Swift and Kotlin implementations.

Apple has no native Sign in with Apple on Android: `AppleSignIn.isSupported()` returns `false` there, and the other methods reject with `NOT_SUPPORTED`.

## Install

```sh
bun add nitro-apple-signin
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, and links its Swift package into the iOS build and its Kotlin sources into the Android runtime library.

`nitro-core` is a peer dependency: the app's NitroUI release provides it, so the app keeps a single copy. The package supports NitroUI 0.3.x through 0.6.x (`nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`).

## Set up iOS

1. In the [Apple Developer portal](https://developer.apple.com/account/resources/identifiers/list), enable **Sign in with Apple** on the app's identifier.
2. Add the capability to the app's entitlements file in the permanent `ios/` project:

```xml
<key>com.apple.developer.applesignin</key>
<array>
  <string>Default</string>
</array>
```

Without the entitlement, `signIn` rejects with `SIGN_IN_FAILED` (`ASAuthorizationError` 1000).

## Quick start

```ts
import { AppleSignIn } from 'nitro-apple-signin'

if (AppleSignIn.isSupported()) {
  const credential = await AppleSignIn.signIn({ scopes: ['fullName', 'email'], nonce: rawNonce })
  if (credential !== undefined) {
    // Email and name arrive only on the first sign-in: send them with the token.
    await sendToBackend(
      credential.identityToken,
      credential.authorizationCode,
      credential.fullName,
      credential.email,
    )
    saveUserId(credential.user)
  }
}

// At launch: sign out users who revoked access in Settings.
const state = await AppleSignIn.getCredentialState(storedUserId)
if (state === 'revoked' || state === 'notFound') signOut()
```

### Sign-in button

The package ships no UI. The example app has a "Sign in with Apple" button styled to [Apple's Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple), built from NitroUI views on top of `AppleSignIn.signIn`. Copy [`AppleSignInButton.tsx`](https://github.com/nhonn/nitro-apple-signin/blob/main/example/src/AppleSignInButton.tsx) and [`assets/apple-logo.svg`](https://github.com/nhonn/nitro-apple-signin/blob/main/example/src/assets/apple-logo.svg) into your app:

```tsx
{
  AppleSignIn.isSupported() && (
    <AppleSignInButton
      buttonStyle="black" // black, white or whiteOutline
      text="continue" // signIn, signUp or continue
      options={{ scopes: ['fullName', 'email'] }}
      onSignIn={(credential) => sendToBackend(credential.identityToken)}
      onCancel={() => {}}
      onError={(error) => showError(getAppleSignInErrorCode(error))}
    />
  )
}
```

It ignores taps while sign-in runs, so a double tap never rejects with `IN_PROGRESS`.

## API

All methods are static on `AppleSignIn`.

| Method                       | Result                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| `isSupported()`              | `true` on iOS, `false` on Android. Synchronous.                                                      |
| `signIn(options?)`           | Shows Apple's sign-in sheet. Resolves the `AppleCredential`, or `undefined` when the user cancels.   |
| `getCredentialState(userId)` | Whether the Apple ID still authorizes the app: `authorized`, `revoked`, `notFound` or `transferred`. |

`signIn` options:

| Option   | Meaning                                                                                                                                                                      |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scopes` | `fullName` and/or `email`. Defaults to none.                                                                                                                                 |
| `nonce`  | A raw, random, single-use string. It is hashed with SHA-256 before it goes to Apple; the ID token's `nonce` claim holds that hash. Firebase and Supabase take the raw value. |
| `state`  | An opaque value returned unchanged in `credential.state`.                                                                                                                    |

The `AppleCredential` holds `user` (the stable user ID), `identityToken` (JWT; verify it on your backend), `authorizationCode` (single use, for Apple's token endpoint), `realUserStatus`, `state`, and, on the first sign-in only, `email` and `fullName`.

One sign-in runs at a time: a call made while the sheet is showing rejects with `IN_PROGRESS`.

### Errors

Nitro carries only an error's message across the bridge, so every native failure starts with a `[CODE]` tag. `getAppleSignInErrorCode(error)` returns it:

| Code                      | Meaning                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `NOT_SUPPORTED`           | Android: no Sign in with Apple.                                                                   |
| `NO_PRESENTER`            | No foreground window can show the sign-in sheet.                                                  |
| `IN_PROGRESS`             | Another sign-in is still running.                                                                 |
| `SIGN_IN_FAILED`          | Apple could not complete the sign-in, such as a missing entitlement or no Apple ID on the device. |
| `CREDENTIAL_STATE_FAILED` | Apple could not report the credential state.                                                      |

## Requirements

- NitroUI 0.3.x through 0.6.x, iOS 16+.

## Contributing

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-apple-signin/blob/main/CONTRIBUTING.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License

MIT
