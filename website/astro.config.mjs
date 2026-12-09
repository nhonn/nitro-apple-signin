// @ts-check
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repo = 'https://github.com/nhonn/nitro-apple-signin'
const npm = 'https://www.npmjs.com/package/nitro-apple-signin'

export default defineConfig({
  site: 'https://nitro-apple-signin.otterspark.xyz',
  // Keep the old URLs: /docs/guides/sign-in is emitted as docs/guides/sign-in.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    react(),
    starlight({
      title: 'nitro-apple-signin',
      description:
        'Sign in with Apple for NitroUI apps: AuthenticationServices on iOS, built with Nitro 1.0.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/img/logo.svg',
      social: [
        { icon: 'npm', label: 'npm', href: npm },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      editLink: { baseUrl: `${repo}/edit/main/website/` },
      customCss: ['@fontsource-variable/dm-sans', './src/styles/custom.css'],
      // The design has no dark palette: light mode only, no theme switch.
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      expressiveCode: { themes: ['github-light'] },
      sidebar: [
        'docs',
        {
          label: 'Get started',
          items: [
            'docs/getting-started/installation',
            'docs/getting-started/ios-setup',
            'docs/getting-started/quick-start',
          ],
        },
        {
          label: 'Guides',
          items: [
            'docs/guides/sign-in',
            'docs/guides/backend-verification',
            'docs/guides/credential-state',
            'docs/guides/sign-in-button',
            'docs/guides/errors',
            'docs/guides/platforms',
          ],
        },
        {
          label: 'API reference',
          items: ['docs/api/apple-sign-in', 'docs/api/errors', 'docs/api/types'],
        },
        {
          label: 'Resources',
          items: [
            'docs/resources/example-app',
            'docs/resources/contributing',
            'docs/resources/changelog',
          ],
        },
      ],
      plugins: [starlightLinksValidator()],
    }),
  ],
})
