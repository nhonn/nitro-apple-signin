// Marketing homepage in the MiniMax layout: hero, vibrant product matrix, white feature tiles,
// tabbed code showcase, stats strip, coral promo card. Every claim is checkable in the package
// README or source.
import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-apple-signin'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>v0.1.1</span>
        <span>A Nitro 1.0 module for NitroUI</span>
      </div>
      {/* 80px display, -2px tracking: keep it to two short lines. */}
      <h1 className={styles.heroTitle}>
        Sign in with Apple
        <br />
        for NitroUI apps
      </h1>
      <p className={styles.heroSubtitle}>
        {
          "Apple's AuthenticationServices on iOS, with no third-party SDK. Typed credentials, hashed nonces and tagged errors, and a clean NOT_SUPPORTED on Android."
        }
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/apple-sign-in">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  /** Short: ~16 characters per line at 32px in a 280px card. Long identifiers go in the eyebrow. */
  title: string
  tagline: string
  to: string
  /** Big 44px mark at the card bottom: a short word or number such as "iOS 16+". */
  mark: string
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'signIn(options?)',
    title: "Apple's native sheet",
    tagline: 'AuthenticationServices on iOS. Cancelling resolves undefined, not an error.',
    to: '/docs/guides/sign-in',
    mark: 'iOS 16+',
  },
  {
    tone: 'blue',
    eyebrow: 'getCredentialState',
    title: 'Catch revoked users',
    tagline: 'Check the stored user ID at launch and sign out revoked or unknown users.',
    to: '/docs/guides/credential-state',
    mark: '4 states',
  },
  {
    tone: 'magenta',
    eyebrow: 'nonce',
    title: 'Hashed nonce',
    tagline: 'Pass the raw value; Apple gets its hash. Ready for Firebase and Supabase.',
    to: '/docs/guides/backend-verification',
    mark: 'SHA-256',
  },
  {
    tone: 'dark',
    eyebrow: 'getAppleSignInErrorCode',
    title: 'Tagged errors',
    tagline: 'Every native failure carries a [CODE] tag you can switch on.',
    to: '/docs/api/errors',
    mark: '5 codes',
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Three methods, nothing extra</h2>
        <p className={styles.sectionSubtitle}>
          {'Sign in, check the credential, read the error. The whole surface fits on one page.'}
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>
              <span className={styles.cardMarkText}>{product.mark}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Line icons for feature tiles; pick per feature. */
const icons = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
  lock: (
    <svg {...iconProps}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  server: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  refresh: (
    <svg {...iconProps}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  shield: (
    <svg {...iconProps}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  warning: (
    <svg {...iconProps}>
      <path d="M12 3l9.5 17h-19z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  ),
  minus: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </svg>
  ),
  pill: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M8 12h8" />
    </svg>
  ),
}

interface Feature {
  title: string
  description: string
  to: string
  icon: keyof typeof icons
}

const features: Feature[] = [
  {
    title: 'No third-party SDK',
    description: "Swift on top of Apple's AuthenticationServices and CryptoKit.",
    to: '/docs/guides/platforms',
    icon: 'shield',
  },
  {
    title: 'Name and email',
    description: 'fullName and email scopes, delivered on the first sign-in.',
    to: '/docs/guides/sign-in',
    icon: 'user',
  },
  {
    title: 'Backend-ready tokens',
    description: 'Identity token, single-use authorization code and stable user ID.',
    to: '/docs/guides/backend-verification',
    icon: 'server',
  },
  {
    title: 'Request state',
    description: 'An opaque state value comes back unchanged in the credential.',
    to: '/docs/api/types',
    icon: 'lock',
  },
  {
    title: 'One at a time',
    description: 'A second sign-in while the sheet shows rejects with IN_PROGRESS.',
    to: '/docs/guides/sign-in',
    icon: 'refresh',
  },
  {
    title: 'Clear failures',
    description: 'SIGN_IN_FAILED messages include the ASAuthorizationError number.',
    to: '/docs/guides/errors',
    icon: 'warning',
  },
  {
    title: 'Safe on Android',
    description: 'isSupported() is false; other calls reject with NOT_SUPPORTED.',
    to: '/docs/guides/platforms',
    icon: 'minus',
  },
  {
    title: 'HIG button to copy',
    description: 'The example ships a Sign in with Apple button in three styles.',
    to: '/docs/guides/sign-in-button',
    icon: 'pill',
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Built for real sign-in flows</h2>
        <p className={styles.sectionSubtitle}>
          {'The details Apple leaves to you, handled in the module or documented here.'}
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{icons[feature.icon]}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Keep lines under ~80 characters: the code pane is ~640px wide on desktop.
const samples = [
  {
    id: 'quick',
    label: 'Sign in',
    code: `import { AppleSignIn } from 'nitro-apple-signin'

if (AppleSignIn.isSupported()) {
  const credential = await AppleSignIn.signIn({
    scopes: ['fullName', 'email'],
    nonce: rawNonce,
  })
  if (credential !== undefined) {
    // Email and name arrive only on the first sign-in.
    await sendToBackend(credential.identityToken, credential.email)
    saveUserId(credential.user)
  }
}`,
  },
  {
    id: 'state',
    label: 'Launch check',
    code: `import { AppleSignIn } from 'nitro-apple-signin'

// Sign out users who revoked access in Settings.
const state = await AppleSignIn.getCredentialState(storedUserId)
if (state === 'revoked' || state === 'notFound') signOut()`,
  },
  {
    id: 'errors',
    label: 'Errors',
    code: `import { AppleSignIn, getAppleSignInErrorCode } from 'nitro-apple-signin'

try {
  await AppleSignIn.signIn({ scopes: ['email'] })
} catch (error) {
  switch (getAppleSignInErrorCode(error)) {
    case 'IN_PROGRESS':
      return // a sign-in is already showing
    case 'SIGN_IN_FAILED':
      return showSetupHint()
    default:
      throw error
  }
}`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>A few lines per flow</h2>
          <p className={styles.sectionSubtitle}>
            {'Sign in, check the credential at launch, and branch on typed error codes.'}
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/sign-in">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="ts">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

const stats = [
  { value: '3', label: 'Static methods on AppleSignIn' },
  { value: '5', label: 'Tagged error codes' },
  { value: '4', label: 'Credential states' },
  { value: 'iOS 16+', label: 'Minimum iOS version' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Add Sign in with Apple today</h2>
          <p className={styles.promoText}>
            {'Enable the capability, add one entitlement, call signIn.'}
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="Sign in with Apple for NitroUI" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
