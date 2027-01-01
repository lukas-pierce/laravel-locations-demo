import type { NuxtUIOptions } from '@nuxt/ui/vite'

export default {
  colorMode: false,
  icon: { clientBundle: { scan: true } },
  ui: {
    colors: {
      primary: 'blue',
    },
  },
  autoImport: {
    imports: ['vue', 'vue-router'],
  },
} satisfies NuxtUIOptions
