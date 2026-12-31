import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'
import uiConfig from './resources/ts/ui.config.ts'

export default defineConfig({
  plugins: [
    laravel({
      input: [
        'resources/css/main.css',
        'resources/ts/app.ts',
      ],
      refresh: true,
    }),
    vue(),
    ui(uiConfig),
  ],
  server: {
    watch: {
      ignored: ['**/storage/framework/views/**'],
    },
  },
  resolve: {
    alias: {
      '~': '/resources/ts',
    },
  },
})
