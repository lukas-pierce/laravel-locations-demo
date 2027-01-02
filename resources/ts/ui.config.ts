import type { NuxtUIOptions } from '@nuxt/ui/vite'

export default {
  colorMode: false,
  icon: { clientBundle: { scan: true } },
  ui: {
    colors: {
      primary: 'sky',
      neutral: 'mist',
    },
    modal: {
      slots: {
        overlay: 'z-10',
        content: 'z-10',
      },
      variants: {
        overlay: {
          true: {
            overlay: 'bg-black/40'
          }
        }
      }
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
      'resources/ts/stores/*.ts',
      'resources/ts/utils/*.ts',
      'resources/ts/composables/*.ts',
    ],
  },
} satisfies NuxtUIOptions
