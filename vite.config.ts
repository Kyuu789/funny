import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages 子路径部署：站点地址 https://kyuu789.github.io/funny/
 * base 必须与仓库名一致，否则静态资源 404。
 * 想换仓库名时改这里，或用 BASE_PATH 环境变量覆盖（CI 里可直接注入）。
 */
const base = process.env.BASE_PATH ?? '/funny/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
