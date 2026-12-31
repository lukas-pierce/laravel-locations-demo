import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '~/pages/HomePage.vue'
import SecondPage from '~/pages/SecondPage.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/second', name: 'second', component: SecondPage },
  ],
})
