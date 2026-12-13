import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        // ponytail: index.html is now the static kit page (served as plain files, no build);
        // vite only builds the old landing until it is retired
        lama: resolve(__dirname, 'landing-lama.html')
      }
    }
  }
})
