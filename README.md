# Wady El Neel Group

Premium Arabic-first Link-in-Bio style website for **Wady El Neel Group / مجموعة وادي النيل التجارية**, an Egyptian retail group established in Maghagha, Minya in 1948.

## Run locally

Requirements: Node.js 20+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

The Vite server listens on `http://localhost:3000`. Build a production bundle with:

```bash
pnpm build
pnpm preview
```

## Deploy to Vercel

Import the repository into Vercel. Use the default Vite settings, or set **Build Command** to `pnpm build` and **Output Directory** to `dist`. Keep the project on Node 20+ and enable pnpm via the committed `packageManager` field.

## Deploy to GitHub Pages

Build with `pnpm build` and publish the generated `dist/` folder using a GitHub Pages action such as `actions/deploy-pages`. If the site is served from a repository subpath rather than a custom domain, set Vite's `base` in `vite.config.ts` to the repository path before building, for example `base: '/repository-name/'`.

The category images currently use Manus-managed storage paths so they can be replaced asynchronously without changing the component code. For a fully standalone non-Manus deployment, download those generated image assets into `public/images/` and replace the six paths in `src/data.ts` with local `/images/...` paths.

## Content notes

All branch Facebook links, Google Maps links, and the Messenger support URL are centralized in `src/data.ts` and preserved exactly from the brief. The verified business phone number `01116326894` is used only for the direct-call and WhatsApp CTAs in `src/App.tsx`; no addresses, opening hours, ratings, Instagram accounts, or unverified ordering claims are included.
