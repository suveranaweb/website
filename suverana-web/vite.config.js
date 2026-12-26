import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { demos } from './tools/demos.js'
import { seo } from './tools/seo.js'

export default defineConfig({
  build: { rolldownOptions: { input: ['index.html', 'politika-zasebnosti/index.html', 'pogoji-uporabe/index.html'] } },
  plugins: [react(), tailwindcss(), seo(), demos()],
})
