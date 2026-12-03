import { getAppleSignInErrorCode, type AppleSignInErrorCode } from 'nitro-apple-signin'

/** Returns the error code an `AppleSignIn` promise rejects with. Fails when it resolves. */
export async function rejectionCode(
  promise: Promise<unknown>,
): Promise<AppleSignInErrorCode | undefined> {
  try {
    await promise
  } catch (error) {
    return getAppleSignInErrorCode(error)
  }
  throw new Error('Expected the promise to reject.')
}
