# Circus Sites

This repository contains two independent Astro static sites in a monorepo-style folder layout.

## Repository structure

```text
circus-sites/
├── sites/
│   ├── thefeelgoodcircus/
│   └── jugglingkindness/
├── .gitignore
└── README.md
```

Each site is self-contained with its own `package.json`, Astro config, and deployment config.

## Run locally

### Site 1: The Feel Good Circus

```bash
cd sites/thefeelgoodcircus
npm install
npm run dev
```

### Site 2: Juggling Kindness

```bash
cd sites/jugglingkindness
npm install
npm run dev
```

## Deployment model

Two separate Vercel projects are used, both pointing to this repository:

- Project 1 root directory: `sites/thefeelgoodcircus`
- Project 2 root directory: `sites/jugglingkindness`

Each project builds and deploys independently.

## CMS

Sveltia CMS is available at `/admin` on each deployed site.

Both `public/admin/config.yml` files include placeholders that must be updated after account setup:

- `GITHUB_USERNAME`
- `CLOUDFLARE_WORKER_URL`

Cloudflare OAuth worker setup is documented separately.
