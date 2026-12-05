import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// Non-collapsible level-1 categories render as small uppercase section labels (src/css/custom.css).
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      items: [
        'getting-started/installation',
        'getting-started/ios-setup',
        'getting-started/quick-start',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: [
        'guides/sign-in',
        'guides/backend-verification',
        'guides/credential-state',
        'guides/sign-in-button',
        'guides/errors',
        'guides/platforms',
      ],
    },
    {
      type: 'category',
      label: 'API reference',
      collapsible: false,
      items: ['api/apple-sign-in', 'api/errors', 'api/types'],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/example-app', 'resources/contributing', 'resources/changelog'],
    },
  ],
}

export default sidebars
