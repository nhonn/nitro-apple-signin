import { Android, iOS, type HybridObject } from 'nitro-core'

import type { AppleCredential } from './types/AppleCredential'
import type { AppleCredentialState } from './types/AppleCredentialState'
import type { AppleSignInOptions } from './types/AppleSignInOptions'

export * from '#nitro/AppleSignIn'

/**
 * Signs users in with their Apple ID through `AuthenticationServices` on iOS.
 *
 * Apple offers no native Sign in with Apple on Android: {@linkcode AppleSignIn.isSupported} returns `false` there
 * and the other methods reject with `NOT_SUPPORTED`. Failures reject with an `Error` whose message starts with a
 * `[CODE]` tag; read it with `getAppleSignInErrorCode`. One sign-in runs at a time; a call made while another runs
 * rejects with `IN_PROGRESS`.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridAppleSignIn' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridAppleSignIn' } })
export declare class AppleSignIn extends HybridObject {
  /**
   * Returns whether this platform can sign in with Apple: `true` on iOS, `false` on Android.
   * Use it to decide whether to show a "Sign in with Apple" button.
   */
  static isSupported(): boolean

  /**
   * Shows Apple's sign-in sheet and resolves the credential, or `undefined` when the user cancels.
   *
   * Apple returns the email and full name only the first time a user signs in to this app; store them then.
   * Needs the "Sign in with Apple" capability in the app's entitlements.
   */
  static signIn(options?: AppleSignInOptions): Promise<AppleCredential | undefined>

  /**
   * Returns whether the Apple ID `userId` still authorizes this app. Check it on launch with the
   * {@linkcode AppleCredential.user} you stored, and sign out when it is `revoked` or `notFound`.
   */
  static getCredentialState(userId: string): Promise<AppleCredentialState>
}
