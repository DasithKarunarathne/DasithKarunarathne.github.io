# Dasith Karunarathne: portfolio site

One-page portfolio built with React and Vite. Light and dark mode, mobile friendly, no tracking.

## Edit the content
All text is in `src/content.js`. Search for `TODO` to find placeholders:
- `email`, `linkedin`: real contact details
- `cv`: put your PDF at `public/cv/Dasith-Karunarathne-CV.pdf`
- project `demo` links (empty means the link is hidden)
- screenshots: add images to `public/screenshots/` and replace the placeholder box in `src/App.jsx`

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Deploy free on GitHub Pages
1. Create a new empty repo on GitHub (for example `portfolio`). Do not add a README there.
2. In this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/DasithKarunarathne/portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. Your site appears at
   `https://dasithkarunarathne.github.io/portfolio/` after about a minute.

`vite.config.js` uses `base: './'`, so it works under any repo name and on a custom domain without changes.
Tip: naming the repo `DasithKarunarathne.github.io` gives the shorter address `https://dasithkarunarathne.github.io/`.

## Security
See `SECURITY.md` for what is built in (Content Security Policy, dependency/secret/code scanning) and the ongoing checklist.
Note: `.github/dependabot.yml` and `.github/workflows/security.yml` must be present when you push.
