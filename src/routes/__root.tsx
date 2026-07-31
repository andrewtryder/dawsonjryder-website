import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { title: 'Dawson J Ryder' },
      {
        name: 'description',
        content: 'The personal landing page of Dawson J Ryder.',
      },
      { name: 'author', content: 'Dawson J Ryder' },
      { name: 'robots', content: 'index, follow' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://dawsonjryder.com' },
      { property: 'og:title', content: 'Dawson J Ryder' },
      {
        property: 'og:description',
        content: 'The personal landing page of Dawson J Ryder.',
      },
      { property: 'og:site_name', content: 'Dawson J Ryder' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: 'Dawson J Ryder' },
      {
        name: 'twitter:description',
        content: 'The personal landing page of Dawson J Ryder.',
      },
      { name: 'theme-color', content: '#f6f4ef' },
    ],
    links: [{ rel: 'canonical', href: 'https://dawsonjryder.com' }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
