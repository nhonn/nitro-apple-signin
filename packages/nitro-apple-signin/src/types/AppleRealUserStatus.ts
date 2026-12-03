import type { AppleCredential } from './AppleCredential'

/**
 * Apple's guess whether the user is a real person, from on-device signals.
 *
 * - `likelyReal`: the user appears to be a real person.
 * - `unknown`: Apple cannot tell; treat the user like any other.
 * - `unsupported`: the device cannot tell. Apple reports a status only on the first sign-in.
 *
 * @see {@linkcode AppleCredential.realUserStatus}
 */
export type AppleRealUserStatus = 'likelyReal' | 'unknown' | 'unsupported'
