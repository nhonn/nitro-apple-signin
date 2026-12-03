import type { AppleSignIn } from '../AppleSignIn.nitro'

/**
 * Whether an Apple ID still authorizes this app.
 *
 * - `authorized`: the user is signed in.
 * - `revoked`: the user stopped using Apple ID with this app; sign them out.
 * - `notFound`: the user never signed in to this app with this Apple ID, or the device has no Apple ID.
 * - `transferred`: the app moved to another developer team; migrate the user's identifier.
 *
 * @see {@linkcode AppleSignIn.getCredentialState}
 */
export type AppleCredentialState = 'authorized' | 'revoked' | 'notFound' | 'transferred'
