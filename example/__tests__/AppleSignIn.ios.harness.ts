import { AppleSignIn } from 'nitro-apple-signin'
import { describe, expect, it } from 'nitro-ui-harness'

// These tests run the native module without an Apple ID or network access, and never show the sign-in sheet.
describe('iOS', () => {
  it('reports Sign in with Apple as supported', () => {
    expect(AppleSignIn.isSupported()).toBe(true)
  })

  it('resolves notFound for a user that never signed in', async () => {
    await expect(AppleSignIn.getCredentialState('000000.unknown.0000')).resolves.toBe('notFound')
  })
})
