import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Pinned (not Vite's auto-increment-on-conflict default): Google Sign-In's
  // OAuth redirect must land back on an origin registered in Supabase's
  // Authentication -> URL Configuration -> Redirect URLs allow-list. A
  // different port per developer machine means a different origin per
  // machine, each needing its own allow-list entry -- confirmed live as the
  // cause of Google Sync failing on one teammate's machine while working on
  // another's. One fixed port means one allow-list entry covers everyone.
  // strictPort fails loudly if 5173 is already taken instead of silently
  // moving to another port and silently breaking Google Sign-In again.
  server: {
    port: 5173,
    strictPort: true,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Pawsitive Makati City',
        short_name: 'Pawsitive',
        description: 'Expert pet care services in Makati City',
        theme_color: '#0b3c3f',
        background_color: '#e8e8e8',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
