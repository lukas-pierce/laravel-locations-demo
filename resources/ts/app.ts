import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ui from '@nuxt/ui/vue-plugin'
import App from '~/App.vue'
import api from '~/plugins/api'
import router from '~/router'

const pinia = createPinia()

createApp(App)
  .use(api)
  .use(router)
  .use(ui)
  .use(pinia)
  .mount('#app')
