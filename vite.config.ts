import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

const isVercel = Boolean(process.env.VERCEL)

// https://vite.dev/config/
export default defineConfig({
  plugins: isVercel ? [react()] : [react(), viteSingleFile()],
  base: isVercel ? '/' : './',
  assetsInclude: ['**/*.mpeg', '**/*.mp3', '**/*.wav', '**/*.ogg'],
  build: {
    assetsInlineLimit: isVercel ? 4096 : 25000000,
  },
})
