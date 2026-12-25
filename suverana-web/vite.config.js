import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { demos } from './tools/demos.js'

export default defineConfig({
  plugins: [react(), tailwindcss(), demos()],
})
