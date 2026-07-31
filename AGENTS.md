# Project Guide

## Overview

This repository contains the personal landing page for dawsonjryder.com. It is a single-page TanStack Start application deployed on Netlify.

## Architecture

- `src/routes/__root.tsx` defines the HTML document and site metadata.
- `src/routes/index.tsx` contains the landing page markup and Person structured data.
- `src/styles.css` contains the complete visual system, responsive layout, and motion.
- `src/router.tsx` configures TanStack Router.
- `public/` contains static assets served from the site root.
- `netlify.toml` defines the Netlify build and local development settings.

## Technology

- React 19
- TanStack Start and TanStack Router
- TypeScript
- Tailwind CSS 4
- Vite
- Netlify

## Conventions

- Keep the homepage lightweight and dependency-free beyond the existing framework.
- Use semantic HTML and preserve accessible heading structure.
- Define reusable colors and theme values as CSS custom properties.
- Prefer CSS animations that only change `transform` and `opacity`.
- Include reduced-motion behavior for any new animation.
- Use PascalCase for React components and camelCase for local variables.
- Keep metadata in `src/routes/__root.tsx` synchronized with visible page content.

## Design Notes

The visual direction intentionally adapts the supplied white card, charcoal typography, amber circle, and serif type treatment. The outlined surname and asymmetric composition add a more distinctive editorial character while keeping the page focused entirely on Dawson J Ryder.

## Commands

- `pnpm dev` starts the local Vite development server.
- `pnpm build` creates the production bundle.

The Netlify configuration publishes the TanStack Start client output from `dist/client`.
