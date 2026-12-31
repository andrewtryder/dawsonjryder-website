# Migration notes

Exported from Netlify deploy 6a6cd88d09f06a9470ceb025 on 2026-12-31.

- The original site was a single-page TanStack Start application. Netlify rendered the homepage with a server function, and the deploy contained no index.html. This repository's index.html is the HTML returned for the homepage of that deploy.
- The other five site files are the original static assets. Asset filenames retain the capitalization referenced by the homepage; Netlify's file listing reported them in lowercase.
- Netlify site configuration had no build command or publish directory set. The initial source configuration used "vite build" and published to "dist/client". The deploy summary reported no redirect rules, no header rules, and no edge functions.
- Netlify had no forms, snippet injections, or domain aliases for this site. The custom domain was dawsonjryder.com, with HTTPS forced.
- Unknown paths returned a 404 "Not Found" page on Netlify. This repository does not include a custom 404 page.
- Netlify returned HSTS and X-Content-Type-Options: nosniff response headers.
