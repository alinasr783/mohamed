import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'ef6b133a-8c38-42ca-a5a7-cd76e2000382-00-2x0chfi1bn7vk.picard.replit.dev'
    ],
  },
})
