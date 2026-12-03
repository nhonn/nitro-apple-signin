import type { AppleSignIn } from '../AppleSignIn.nitro'
import type { AppleCredential } from './AppleCredential'
import type { AppleSignInOptions } from './AppleSignInOptions'

/**
 * Data an app can ask for during {@linkcode AppleSignIn.signIn}.
 *
 * - `fullName`: fills {@linkcode AppleCredential.fullName}.
 * - `email`: fills {@linkcode AppleCredential.email}, possibly an Apple private relay address.
 *
 * @see {@linkcode AppleSignInOptions.scopes}
 */
export type AppleSignInScope = 'fullName' | 'email'
