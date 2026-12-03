import { appleSignInErrorCodes, type AppleSignInErrorCode } from './AppleSignInErrorCode'

// Native errors cross the bridge as text only, so the native side starts each message with `[CODE] `.
// A synchronous throw arrives prefixed with the method name, such as `signIn: [CODE] ...`,
// and Android appends the Kotlin stack trace after the message.
const taggedMessage = /^(?:[^\n[]*: )?\[([A-Z_]+)\] /

function isAppleSignInErrorCode(value: string): value is AppleSignInErrorCode {
  return appleSignInErrorCodes.some((code) => code === value)
}

/**
 * Returns the {@linkcode AppleSignInErrorCode} of an error thrown or rejected by `AppleSignIn`,
 * or `undefined` for any other value.
 */
export function getAppleSignInErrorCode(error: unknown): AppleSignInErrorCode | undefined {
  if (!(error instanceof Error)) return undefined
  const match = taggedMessage.exec(error.message)
  const code = match?.[1]
  if (code === undefined || !isAppleSignInErrorCode(code)) return undefined
  return code
}
