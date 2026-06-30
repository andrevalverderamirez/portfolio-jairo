import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { resources } from './resources'

const storedLanguage = localStorage.getItem('portfolio-language')
const browserLanguage = navigator.language.startsWith('en') ? 'en' : 'es'

void i18n.use(initReactI18next).init({
  resources,
  lng: storedLanguage ?? browserLanguage,
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (language) => {
  localStorage.setItem('portfolio-language', language)
  document.documentElement.lang = language
})

document.documentElement.lang = i18n.language

export default i18n
