import { createApp } from 'vue'

import App from '@app/App.vue'
import { pinia } from '@app/providers/pinia'
import { vuetify } from '@app/providers/vuetify'

createApp(App).use(pinia).use(vuetify).mount('#app')
