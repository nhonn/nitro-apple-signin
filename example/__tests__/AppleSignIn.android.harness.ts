import { AppleSignIn } from 'nitro-apple-signin'
import { describe, expect, it } from 'nitro-ui-harness'

import { rejectionCode } from './expectCode'

describe('Android', () => {
  it('reports Sign in with Apple as unsupported', () => {
    expect(AppleSignIn.isSupported()).toBe(false)
  })

  it('rejects signIn with NOT_SUPPORTED', async () => {
    expect(await rejectionCode(AppleSignIn.signIn({ scopes: ['email'] }))).toBe('NOT_SUPPORTED')
  })

  it('rejects getCredentialState with NOT_SUPPORTED', async () => {
    expect(await rejectionCode(AppleSignIn.getCredentialState('000000.user.0000'))).toBe(
      'NOT_SUPPORTED',
    )
  })
})
