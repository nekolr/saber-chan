import zhCN from './zh-CN'
import enUS from './en-US'
import { createI18n } from 'vue-i18n'
import { lStorage } from '@/utils/cache'

const LOCALE_KEY = 'locale'

const messages = {
  'zh-CN': {
    '_lang': '简体中文',
    ...zhCN
  },
  'en-US': {
    '_lang': 'English',
    ...enUS
  }
}

function detectLocale() {
  const saved = lStorage.get(LOCALE_KEY)
  if (saved && messages[saved]) {
    return saved
  }
  const browserLang = (navigator.language || '').toLowerCase()
  return browserLang.startsWith('en') ? 'en-US' : 'zh-CN'
}

const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'zh-CN',
  messages
})

export function setLocale(locale) {
  if (!messages[locale]) {
    return
  }
  i18n.global.locale.value = locale
  lStorage.set(LOCALE_KEY, locale)
}

export default i18n
