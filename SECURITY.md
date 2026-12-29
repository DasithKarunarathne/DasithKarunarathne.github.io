# Security

This is a static site (no server, no database, no forms, no cookies, no analytics).

## Reporting a problem
Email the address in `public/.well-known/security.txt`. Please do not open a public issue for a vulnerability.

## What is in place
- **Content Security Policy** (added to the production build by `vite.config.js`): only this site's own scripts and styles run; no inline scripts, no network calls from the page, no plugins, no form posts.
- **Referrer policy** limits what is sent to other sites.
- **External links** use `rel="noreferrer"` (also prevents `window.opener` access).
- **No secrets in the repo.** The site has no API keys. Gitleaks scans every push.
- **Dependencies**: Dependabot opens update PRs weekly (npm and GitHub Actions); CI runs `npm audit` and fails on high severity.
- **Code scanning**: CodeQL runs on every push and weekly (free for public repos).
- **Deploy permissions**: the workflow uses least-privilege tokens; the build job can only read.

## Ongoing checklist
- [ ] Turn on in GitHub: Settings > Code security > Dependabot alerts, secret scanning and push protection.
- [ ] Enable branch protection on `main` (require PR + passing checks) and 2FA on the GitHub account (use a passkey or authenticator app).
- [ ] Settings > Pages > enable **Enforce HTTPS**.
- [ ] Review Dependabot PRs weekly; update `Expires` in security.txt each year.
- [ ] Keep contact details minimal (a public email attracts spam; use a dedicated address).
- [ ] If you later add a contact form or analytics, update the CSP and re-review.

## Limits worth knowing
GitHub Pages cannot send custom HTTP headers, so `frame-ancestors` (anti-clickjacking) and HSTS settings can't be set here. If you move to a custom domain behind Cloudflare, Netlify or similar, add those headers there.
