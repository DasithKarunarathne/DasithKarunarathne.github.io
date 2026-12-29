import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The strict Content Security Policy is added only to production builds.
// The dev server needs inline scripts/styles and a websocket, which the policy would block.
const csp = `default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'`
const cspPlugin = {
  name: 'csp',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`),
}

// base './' makes the build work on GitHub Pages under any repo name
// (user.github.io/<repo>/) and on a custom domain.
export default defineConfig({
  plugins: [react(), cspPlugin],
  base: './',
})
