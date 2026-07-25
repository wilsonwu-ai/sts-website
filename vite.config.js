import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The same codebase ships to two places:
//   - GitHub Pages under /sts-website/ (the client approval build)  -> VITE_DEPLOY=ghpages
//   - stsorder.com at the domain root (production)                  -> default
// Nothing else in the app needs to know which; router basename reads the same value.
const base = process.env.VITE_DEPLOY === 'ghpages' ? '/sts-website/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  define: {
    __BASE_PATH__: JSON.stringify(base),
  },
  build: {
    outDir: 'dist',
    // A 370-SKU catalog plus the fitment table is the bulk of the payload; split it out so the
    // homepage does not pay for the catalog on first paint.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/data/')) return 'catalog-data'
          if (id.includes('node_modules/react-router')) return 'router'
          if (id.includes('node_modules')) return 'vendor'
        },
      },
    },
  },
})
