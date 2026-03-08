import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/my-custom-card.ts',
      name: 'My Custom Card',
      fileName: 'my-custom-card',
      formats: ['es'],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    cors: true,
  },
})