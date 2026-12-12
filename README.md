# palomaressoftware.com

Marketing site for **Palomares Software**, served via GitHub Pages at
[www.palomaressoftware.com](https://www.palomaressoftware.com).

React + Vite single-page app. The centerpiece is a **Live Agent Console** that
transparently animates a real agent loop (plan → JSON-RPC tool call → observe → act).

## Stack
- React 18 + Vite 5
- framer-motion for animation
- No backend — fully static output

## Develop
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/
npm run preview    # serve the production build locally
```

## Deploy
Push to `main`. The GitHub Actions workflow (`.github/workflows/deploy.yml`) runs
`npm ci && npm run build` and publishes `dist/` to GitHub Pages.

**One-time setting:** Settings → Pages → Build and deployment → Source → **GitHub Actions**.
The custom domain (`www.palomaressoftware.com`, via `public/CNAME`) and its HTTPS
certificate carry over.

## Layout
- `index.html` — Vite entry
- `src/` — app source (`App.jsx`, `components/`, `data.js`, `index.css`)
- `public/` — static assets copied verbatim into `dist/` (`logo.png`, `CNAME`)
- `legacy/` — the original hand-written static page, kept for reference
