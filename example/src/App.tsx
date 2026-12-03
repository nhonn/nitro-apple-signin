import { useCallback, useState } from 'react'
import { AppleSignIn, getAppleSignInErrorCode, type AppleCredential } from 'nitro-apple-signin'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
} from 'nitro-ui-renderer'

import { AppleSignInButton } from './AppleSignInButton'
import { Button } from './Button'

function describeError(error: unknown): string {
  const code = getAppleSignInErrorCode(error)
  const message = error instanceof Error ? error.message : String(error)
  return code === undefined ? message : `${code}: ${message}`
}

/** A random, single-use nonce. Production apps should use a cryptographically secure source. */
function makeNonce(): string {
  return Array.from({ length: 32 }, () => Math.floor(Math.random() * 36).toString(36)).join('')
}

function describeCredential(credential: AppleCredential): string {
  const name = [credential.fullName?.givenName, credential.fullName?.familyName]
    .filter((part) => part !== undefined)
    .join(' ')
  return `Signed in as ${credential.email ?? (name || credential.user)}.`
}

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [supported] = useState(() => AppleSignIn.isSupported())
  const [credential, setCredential] = useState<AppleCredential | undefined>()
  const [status, setStatus] = useState(
    supported ? 'Ready.' : 'Sign in with Apple is not available on this platform.',
  )

  const run = useCallback((label: string, action: () => Promise<string>) => {
    setStatus(`${label}...`)
    action().then(setStatus, (error: unknown) => setStatus(describeError(error)))
  }, [])

  const signIn = useCallback(
    () =>
      run('Signing in', async () => {
        const signedIn = await AppleSignIn.signIn({
          scopes: ['fullName', 'email'],
          nonce: makeNonce(),
          state: 'example',
        })
        if (signedIn === undefined) return 'Sign-in cancelled.'
        setCredential(signedIn)
        return describeCredential(signedIn)
      }),
    [run],
  )
  const checkCredentialState = useCallback(
    () =>
      run('Checking credential state', async () => {
        if (credential === undefined) return 'Sign in first.'
        return `Credential state: ${await AppleSignIn.getCredentialState(credential.user)}.`
      }),
    [run, credential],
  )
  const forget = useCallback(() => {
    setCredential(undefined)
    setStatus('Forgot the credential.')
  }, [])

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          Sign in with Apple
        </Text>
        <Text color={0x666666ff} layout={{ marginTop: 8 }}>
          {status}
        </Text>
        <View layout={{ marginTop: 16 }}>
          <Text fontWeight="semibold" color={textColor}>
            {credential === undefined ? 'No user' : credential.user}
          </Text>
          {credential !== undefined && (
            <Text color={0x666666ff}>Real user status: {credential.realUserStatus}</Text>
          )}
          {credential?.email !== undefined && <Text color={0x666666ff}>{credential.email}</Text>}
        </View>
        {supported && (
          <AppleSignInButton
            buttonStyle={colorScheme === 'dark' ? 'white' : 'black'}
            options={{ scopes: ['fullName', 'email'] }}
            layout={{ marginTop: 16 }}
            onSignIn={(signedIn) => {
              setCredential(signedIn)
              setStatus(describeCredential(signedIn))
            }}
            onCancel={() => setStatus('Sign-in cancelled.')}
            onError={(error) => setStatus(describeError(error))}
          />
        )}
        <Button title="Sign in with nonce and state" onPress={signIn} />
        <Button title="Check credential state" onPress={checkCredentialState} />
        <Button title="Forget credential" onPress={forget} />
      </ScrollViewContent>
    </ScrollView>
  )
}
