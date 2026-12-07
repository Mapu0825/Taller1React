import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const base = '/Taller1React/'

export default defineConfig({
  base,

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon.svg',
        'icons.svg'
      ],

      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg}']
      },

      manifest: {
        name: 'Mi primera PWA',
        short_name: 'MyAppPWA',
        description: 'La más fantástica app PWA del mundo',

        scope: base,
        start_url: base,
        display: 'standalone',
        theme_color: '#ffffff',
        background_color: '#ffffff',

        icons: [
          {
            src: `${base}favicon.svg`,
            sizes: 'any',
            type: 'image/svg+xml'
          },
          {
            src: `${base}pwa-512x512.png`,
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
