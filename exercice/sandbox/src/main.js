import { createApp } from 'vue'
import './mock/api' // active l'API mockée (intercepte les appels réseau vers api.shop.dev)
import App from './App.vue'

createApp(App).mount('#app')
