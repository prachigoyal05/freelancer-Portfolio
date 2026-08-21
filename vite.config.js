import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite's dev server serves public/ files by exact path but — unlike a real
// static host or `vite preview` — doesn't resolve a bare directory URL to
// the index.html inside it. This makes /showcase/<project>/ behave the same
// in `npm run dev` as it will in production, where the full embedded
// PolymerConnect/Swimming Institute builds live.
function showcaseDirectoryIndex() {
  return {
    name: 'showcase-directory-index',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url && /^\/showcase\/[^/]+\/?$/.test(url)) {
          req.url = (url.endsWith('/') ? url : `${url}/`) + 'index.html'
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // No client-side router in this app — disabling the SPA history fallback
  // lets nested static sites under public/showcase/** resolve their own
  // index.html directly instead of being swallowed by this app's shell.
  appType: 'mpa',
  plugins: [react(), tailwindcss(), showcaseDirectoryIndex()],
})
