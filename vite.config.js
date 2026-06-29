import { defineConfig } from 'vite'

export default defineConfig({
  base: '/website-kj/',
  build: {
    outDir: 'docs',
    rollupOptions: {
      input: 'index.html'
    }
  }
})
