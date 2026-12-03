import { describe, expect, test } from 'bun:test'

import { getAppleSignInErrorCode } from './getAppleSignInErrorCode'

describe('getAppleSignInErrorCode', () => {
  test('reads the code of a rejected promise', () => {
    expect(
      getAppleSignInErrorCode(new Error('[IN_PROGRESS] Another Apple sign-in is already running.')),
    ).toBe('IN_PROGRESS')
  })

  test('reads the code of a synchronous throw prefixed with the method name', () => {
    expect(
      getAppleSignInErrorCode(
        new Error('signIn: [NOT_SUPPORTED] Android has no Sign in with Apple.'),
      ),
    ).toBe('NOT_SUPPORTED')
  })

  test('reads the code before an Android stack trace', () => {
    const message =
      '[NOT_SUPPORTED] Android has no Sign in with Apple.\n\tat com.margelo.nitro.applesignin.Hybrid'
    expect(getAppleSignInErrorCode(new Error(message))).toBe('NOT_SUPPORTED')
  })

  test('returns undefined for unknown codes and untagged errors', () => {
    expect(getAppleSignInErrorCode(new Error('[NOT_CONFIGURED] Google code'))).toBeUndefined()
    expect(getAppleSignInErrorCode(new Error('plain failure'))).toBeUndefined()
    expect(getAppleSignInErrorCode('[IN_PROGRESS] not an Error')).toBeUndefined()
  })
})
