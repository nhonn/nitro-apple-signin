import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'

import styles from './styles.module.css'

// Mirrors example/src/AppleSignInButton.tsx: `styles`, `labels` and the layout metrics (height 44,
// horizontal padding 16, gap 6, 17pt logo and label, corner radius 6, opacity 0.38 when inactive).
const buttonStyles = {
  black: { background: '#000000', border: undefined, content: '#ffffff' },
  white: { background: '#ffffff', border: undefined, content: '#000000' },
  whiteOutline: { background: '#ffffff', border: '#000000', content: '#000000' },
} as const

const labels = {
  signIn: 'Sign in with Apple',
  signUp: 'Sign up with Apple',
  continue: 'Continue with Apple',
} as const

type ButtonStyle = keyof typeof buttonStyles
type Label = keyof typeof labels

// example/src/assets/apple-logo.svg
const appleLogoPath =
  'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701'

function Pills<T extends string>({
  label,
  values,
  value,
  onChange,
}: {
  label: string
  values: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div className={styles.group} role="radiogroup" aria-label={label}>
      <span className={styles.groupLabel}>{label}</span>
      {values.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === value}
          className={clsx(styles.pill, option === value && styles.pillActive)}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default function AppleSignInButtonPreview(): ReactNode {
  const [buttonStyle, setButtonStyle] = useState<ButtonStyle>('black')
  const [text, setText] = useState<Label>('signIn')
  const [disabled, setDisabled] = useState(false)
  const colors = buttonStyles[buttonStyle]

  return (
    <div className={styles.preview}>
      <div className={clsx(styles.stage, buttonStyle !== 'black' && styles.stageDark)}>
        <div
          className={styles.button}
          style={{
            background: colors.background,
            color: colors.content,
            border: colors.border === undefined ? 'none' : `1px solid ${colors.border}`,
            opacity: disabled ? 0.38 : 1,
          }}
        >
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
            <path fill="currentColor" d={appleLogoPath} />
          </svg>
          <span>{labels[text]}</span>
        </div>
      </div>
      <div className={styles.controls}>
        <Pills
          label="buttonStyle"
          values={['black', 'white', 'whiteOutline'] as const}
          value={buttonStyle}
          onChange={setButtonStyle}
        />
        <Pills
          label="text"
          values={['signIn', 'signUp', 'continue'] as const}
          value={text}
          onChange={setText}
        />
        <Pills
          label="disabled"
          values={['false', 'true'] as const}
          value={disabled ? 'true' : 'false'}
          onChange={(value) => setDisabled(value === 'true')}
        />
      </div>
    </div>
  )
}
