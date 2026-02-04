import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change base to your repo name when deploying
export default defineConfig({
  plugins: [react()],
  base: '/'
})
