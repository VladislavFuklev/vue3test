import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { createVuetify } from 'vuetify'

const LIGHT_THEME_NAME = 'editorLight'

export const vuetify = createVuetify({
  theme: {
    defaultTheme: LIGHT_THEME_NAME,
    themes: {
      [LIGHT_THEME_NAME]: {
        dark: false,
        colors: {
          primary: '#1867C0',
          secondary: '#424242',
          surface: '#FFFFFF',
          background: '#F5F6F8',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      variant: 'flat',
    },
    VCard: {
      rounded: 'lg',
    },
  },
})
