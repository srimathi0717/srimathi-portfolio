# Srimathi S — Portfolio

A React portfolio built with Vite, featuring project work, skills, experience, education, achievements, and contact links.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm install
npm run dev
```

## Build for production

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deployment

The project is configured for Vercel with `vercel.json` and Netlify with `netlify.toml` and `public/_redirects`. Both configurations rewrite deep links to the single page app entry point.

## Static assets

Place public files in `public/` and reference them from the app using root paths, such as `/images/srimathi-profile.png`.
