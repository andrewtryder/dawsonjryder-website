# dawsonjryder.com

The personal landing page of Dawson J Ryder, a simple single-page site displaying his name. Live at [https://dawsonjryder.com/](https://dawsonjryder.com/).

This is a static snapshot exported from Netlify deploy 6a6cd88d09f06a9470ceb025.

The site files are at the repository root. No build step is needed. To serve the site locally, run `python3 -m http.server 8000` from the repository root.

See [MIGRATION.md](MIGRATION.md) for notes about the export.

The original Netlify source code and its Git history are preserved on the [original-source](https://github.com/andrewtryder/dawsonjryder-website/tree/original-source) branch (with the separate original master branch preserved on [original-source-master](https://github.com/andrewtryder/dawsonjryder-website/tree/original-source-master)).

## Hosting & deployment

- **Hosting:** Azure Static Web Apps (Free) app `swa-dawsonjryder` in resource group `rg-ryder-websites` (East US 2). Default hostname: `orange-grass-05cfcbf0f.3.azurestaticapps.net`.
- **Deployment:** [.github/workflows/azure-static-web-apps.yml](.github/workflows/azure-static-web-apps.yml) deploys automatically on every push to `main`, using the GitHub Actions secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. The workflow publishes the repository root directly; no build step is needed.
- **Security headers:** The deployment workflow automatically updates Content-Security-Policy hashes for inline scripts and styles using [scripts/update-csp-hashes.mjs](scripts/update-csp-hashes.mjs). Run `node scripts/update-csp-hashes.mjs` to update `staticwebapp.config.json` locally.
- **DNS and redirects:** Cloudflare manages DNS, with proxied (orange-cloud) CNAME records pointing to the `azurestaticapps.net` hostname. Cloudflare Redirect Rules redirect `www.dawsonjryder.com` to the canonical address **https://dawsonjryder.com/** and redirect dawsonryder.com to the same site.
- **Analytics:** Cloudflare Web Analytics is enabled in automatic mode.
