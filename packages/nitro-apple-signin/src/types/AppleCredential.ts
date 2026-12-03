import type { AppleSignIn } from '../AppleSignIn.nitro'
import type { AppleFullName } from './AppleFullName'
import type { AppleRealUserStatus } from './AppleRealUserStatus'
import type { AppleSignInOptions } from './AppleSignInOptions'

/**
 * The credential Apple issues when a user signs in.
 *
 * @see {@linkcode AppleSignIn.signIn}
 */
export interface AppleCredential {
  /**
   * The stable user identifier, the `sub` claim of the ID token. It is the same on every device signed in with
   * the same Apple ID for apps of one developer team. Store it and pass it to {@linkcode AppleSignIn.getCredentialState}.
   */
  user: string
  /** The OpenID Connect ID token (JWT). Verify it on your backend against Apple's public keys. */
  identityToken: string
  /** A short-lived, single-use code your backend exchanges with Apple for refresh tokens. */
  authorizationCode: string
  /**
   * The email address, when the `email` scope was requested. Present only on the user's first sign-in to this app,
   * and possibly an `@privaterelay.appleid.com` address.
   */
  email?: string
  /** The name, when the `fullName` scope was requested. Present only on the user's first sign-in to this app. */
  fullName?: AppleFullName
  /** Apple's guess whether the user is a real person. */
  realUserStatus: AppleRealUserStatus
  /** The {@linkcode AppleSignInOptions.state} passed to the request. */
  state?: string
}
