# dawsonjryder.com

A focused personal landing page for Dawson J Ryder. The site presents a single editorial nameplate with responsive typography, subtle motion, accessible markup, and search-friendly metadata.

## Technology

- TanStack Start
- React 19
- TypeScript
- Tailwind CSS 4
- Vite
- Netlify

## Local Development

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

The site is available at `http://localhost:3000` by default.

## Project Structure

- `src/routes/index.tsx` — homepage content and structured data
- `src/routes/__root.tsx` — document shell and metadata
- `src/styles.css` — global theme, layout, responsive styles, and animation
- `netlify.toml` — Netlify build and development configuration

## Deployment

Netlify runs `vite build` and publishes the generated client output from `dist/client`.
