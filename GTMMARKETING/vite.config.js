import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Listen on all network interfaces
    port: 5173,
    strictPort: true,
    open: false,
    cors: true,
    allowedHosts: [
      'localhost',
      '.ngrok-free.app', // Allow all ngrok subdomains
      '073c5d0bc6f5.ngrok-free.app', // Your specific ngrok URL
      '.loca.lt', // Allow all localtunnel subdomains
      '6a2bf71f28f9.ngrok-free.app ' // Your specific localtunnel URL
    ],
    hmr: {
      protocol: 'ws',
      host: 'localhost',
      port: 5173,
    },
  }
})
