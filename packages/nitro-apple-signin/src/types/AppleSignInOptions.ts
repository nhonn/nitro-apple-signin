import type { AppleSignIn } from '../AppleSignIn.nitro'
import type { AppleCredential } from './AppleCredential'
import type { AppleSignInScope } from './AppleSignInScope'

/**
 * Options of {@linkcode AppleSignIn.signIn}.
 */
export interface AppleSignInOptions {
  /** The data to ask for. Defaults to none: Apple then returns only the user ID and tokens. */
  scopes?: AppleSignInScope[]
  /**
   * A random, single-use string that ties the ID token to this request. Pass the raw value: it is hashed with
   * SHA-256 before it goes to Apple, and the ID token's `nonce` claim holds that hash. Firebase and Supabase
   * expect the raw value next to the ID token.
   */
  nonce?: string
  /** An opaque value returned unchanged in {@linkcode AppleCredential.state}, to match the response to the request. */
  state?: string
}
