# Aaditya Singh Tomar — Portfolio (React + Vite)

Multi-file React + Vite version of Draft 1 with real image/PDF assets in `public/` and automatic GitHub Pages deployment.

## Local development
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Push all files from this folder to the root of your `main` branch.
2. In your GitHub repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Wait ~1 minute for `.github/workflows/deploy.yml` to finish—your site will be live at `https://aad1-tya.github.io/portfolio/` (and works unchanged once you attach `aadityatomar.in`).

## Deploy to Vercel / Cloudflare Pages (works with private repos)
Import the repo directly—Vite is detected automatically (`npm run build`, output folder `dist`).
