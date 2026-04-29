import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { initSeedData } from './utils/seedData.js'
import './styles/global.css'

initSeedData()

createApp(App).use(router).mount('#app')
