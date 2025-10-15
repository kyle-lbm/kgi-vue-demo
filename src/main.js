import { createApp } from 'vue'
import App from './App.vue'
import { useEmitter } from './components/useEmitter'

const emitter = useEmitter()
const app = createApp(App)
app.config.globalProperties.emitter = emitter
app.mount('#app')
