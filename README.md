# Circus Sites

A unified monorepo containing two Astro static sites: The Feel Good Circus and Juggling Kindness. Both sites are served from a single Vercel project with routing based on domain or URL path.

## Repository structure

```text
circus-sites/
├── sites/
│   ├── thefeelgoodcircus/          # Feel Good Circus site (Astro)
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   ├── astro.config.mjs
│   │   └── vercel.json (deprecated)
│   └── jugglingkindness/           # Juggling Kindness site (Astro)
│       ├── src/
│       ├── public/
│       ├── package.json
│       ├── astro.config.mjs
│       └── vercel.json (deprecated)
├── scripts/
│   ├── merge-builds.js             # Combines both site builds into single output
│   └── serve-merged.js             # Local preview server
├── dist/                           # Unified build output (generated)
│   ├── thefeelgoodcircus/
│   ├── jugglingkindness/
│   └── index.html
├── package.json                    # Root package.json (orchestrates builds)
├── vercel.json                     # Unified Vercel configuration
├── .gitignore
└── README.md
```

## Quick start

### Install all dependencies

```bash
npm run install:all
```

This installs dependencies for the root, thefeelgoodcircus, and jugglingkindness directories.

## Development

### Run individual site in dev mode

```bash
npm run dev:thefeelgoodcircus
```

or

```bash
npm run dev:jugglingkindness
```

### Build all sites

```bash
npm run build
```

This builds both sites and merges their outputs into the `dist/` directory:
- `dist/thefeelgoodcircus/` contains The Feel Good Circus site
- `dist/jugglingkindness/` contains Juggling Kindness site

### Preview merged build locally

```bash
npm run preview
```

Then visit:
- http://localhost:3000/thefeelgoodcircus/
- http://localhost:3000/jugglingkindness/

## Deployment

### Single Vercel Project Setup

This repository is now configured to deploy as a **single Vercel project** from the repository root.

**Vercel Configuration:**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm run install:all`

**Routing:**
- Domain-based: Requests to `thefeelgoodcircus.co.uk` serve from `/thefeelgoodcircus/`, and `jugglingkindness.org` from `/jugglingkindness/`
- Path-based: You can also visit `<domain>/thefeelgoodcircus/` or `<domain>/jugglingkindness/` on any domain

**Vercel Rewrites:**
The `vercel.json` includes rewrites to properly serve static assets from each site's subdirectory.

## Building individual sites

If you need to build just one site (useful for debugging):

```bash
npm run build:thefeelgoodcircus
npm run build:jugglingkindness
```

## CMS

Sveltia CMS is available at `/admin` on each deployed site.

Each site's `sites/<site>/public/admin/config.yml` includes placeholders that must be updated after account setup:

- `GITHUB_USERNAME`
- `CLOUDFLARE_WORKER_URL`

Cloudflare OAuth worker setup is documented separately.

## Migration notes

- The individual site `vercel.json` files in `sites/thefeelgoodcircus/vercel.json` and `sites/jugglingkindness/vercel.json` are now deprecated and can be removed in the future.
- Each site retains its own `package.json` and `astro.config.mjs` for independent building and development.
- The root-level configuration (`package.json`, `vercel.json`) orchestrates the unified deployment.
