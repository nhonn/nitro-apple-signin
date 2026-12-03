import { useCallback, useMemo, useState } from 'react'
import { Image, TapGestureRecognizer, Text, View, type ViewProps } from 'nitro-ui-renderer'
import { AppleSignIn, type AppleCredential, type AppleSignInOptions } from 'nitro-apple-signin'

import appleLogo from './assets/apple-logo.svg'

/** Button colors from Apple's Human Interface Guidelines for Sign in with Apple. */
const styles = {
  black: { background: 0x000000ff, border: undefined, content: 0xffffffff },
  white: { background: 0xffffffff, border: undefined, content: 0x000000ff },
  whiteOutline: { background: 0xffffffff, border: 0x000000ff, content: 0x000000ff },
} as const

const labels = {
  signIn: 'Sign in with Apple',
  signUp: 'Sign up with Apple',
  continue: 'Continue with Apple',
} as const

export interface AppleSignInButtonProps {
  /** Receives the credential after a successful sign-in. */
  onSignIn: (credential: AppleCredential) => void
  /** Called when the user closes Apple's sheet. */
  onCancel?: () => void
  /** Receives sign-in failures; read the code with `getAppleSignInErrorCode`. Left out, failures reject unhandled. */
  onError?: (error: unknown) => void
  /** Passed to `AppleSignIn.signIn` on every tap. */
  options?: AppleSignInOptions
  /** The label. Defaults to `signIn`. */
  text?: keyof typeof labels
  /** Defaults to `black`. Use `white` or `whiteOutline` on dark backgrounds. */
  buttonStyle?: keyof typeof styles
  /** Defaults to 6. */
  cornerRadius?: number
  /** Dims the button and ignores taps. */
  disabled?: boolean
  /** Outer layout such as margins or width; the button keeps its own height and padding. */
  layout?: ViewProps['layout']
}

/**
 * A "Sign in with Apple" button styled to Apple's Human Interface Guidelines. A tap runs `AppleSignIn.signIn`;
 * taps are ignored while it runs. Render it only when `AppleSignIn.isSupported()` returns `true`.
 */
export function AppleSignInButton({
  onSignIn,
  onCancel,
  onError,
  options,
  text = 'signIn',
  buttonStyle = 'black',
  cornerRadius = 6,
  disabled = false,
  layout,
}: AppleSignInButtonProps) {
  const [busy, setBusy] = useState(false)
  const colors = styles[buttonStyle]
  const inactive = disabled || busy

  const press = useCallback(async () => {
    setBusy(true)
    try {
      const credential = await AppleSignIn.signIn(options)
      if (credential === undefined) onCancel?.()
      else onSignIn(credential)
    } catch (error) {
      if (onError === undefined) throw error
      onError(error)
    } finally {
      setBusy(false)
    }
  }, [options, onSignIn, onCancel, onError])

  const gestures = useMemo(() => {
    const tap = new TapGestureRecognizer()
    tap.onTap = () => void press()
    return [tap]
  }, [press])

  return (
    <View
      gestureRecognizers={gestures}
      isUserInteractionEnabled={!inactive}
      style={{
        background: colors.background,
        borderColor: colors.border,
        cornerRadius,
        opacity: inactive ? 0.38 : 1,
      }}
      layout={{
        ...layout,
        height: 44,
        borderWidth: colors.border === undefined ? 0 : 1,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
      }}
    >
      <Image
        image={appleLogo}
        style={{ tintColor: colors.content }}
        layout={{ width: 17, height: 17 }}
      />
      <Text color={colors.content} fontSize={17} fontWeight="semibold" numberOfLines={1}>
        {labels[text]}
      </Text>
    </View>
  )
}
