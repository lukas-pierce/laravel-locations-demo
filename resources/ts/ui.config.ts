import type { NuxtUIOptions } from '@nuxt/ui/vite'

export default {
  colorMode: false,
  icon: { clientBundle: { scan: true } },
  ui: {
    colors: {
      primary: 'blue',
    },
  },
  components: {
    dirs: ['resources/ts/components'],
    deep: true,
    directoryAsNamespace: true,
    collapseSamePrefixes: true,
  },
  autoImport: {
    imports: [
      'vue',
      'vue-router',
      'pinia',
      '@vueuse/core',
      { '~/plugins/api': ['useApi'] },
    ],
    dirs: [
      'resources/ts/stores/**/*.ts',
      'resources/ts/utils/**/*.ts',
    ],
  },
} satisfies NuxtUIOptions
