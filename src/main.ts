import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { getStoredLocale, setStoredLocale } from '@/data/localeFr'
import './style.css'

setStoredLocale(getStoredLocale())

createApp(App).use(router).mount('#app')
