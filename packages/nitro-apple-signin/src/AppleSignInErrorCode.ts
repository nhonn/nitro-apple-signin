/**
 * Every code that `AppleSignIn` writes into the `[CODE]` tag of its error messages.
 *
 * @see {@linkcode AppleSignInErrorCode}
 */
export const appleSignInErrorCodes = [
  'NOT_SUPPORTED',
  'NO_PRESENTER',
  'IN_PROGRESS',
  'SIGN_IN_FAILED',
  'CREDENTIAL_STATE_FAILED',
] as const

/**
 * Classifies an `AppleSignIn` failure.
 *
 * - `NOT_SUPPORTED`: the platform has no Sign in with Apple (Android).
 * - `NO_PRESENTER`: no foreground window can present the sign-in sheet.
 * - `IN_PROGRESS`: another sign-in is already running.
 * - `SIGN_IN_FAILED`: Apple could not complete the sign-in, such as when the app lacks the "Sign in with Apple"
 *   entitlement or the device has no Apple ID.
 * - `CREDENTIAL_STATE_FAILED`: Apple could not report the credential state.
 */
export type AppleSignInErrorCode = (typeof appleSignInErrorCodes)[number]
