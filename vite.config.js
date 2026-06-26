import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        blogdetail: resolve(__dirname, 'blogdetail.html'),
        bloglisting: resolve(__dirname, 'bloglisting.html'),
        scholarships: resolve(__dirname, 'scholarships.html'),
        scholarshipdetail: resolve(__dirname, 'scholarshipdetail.html'),
      },
    },
  },
})
