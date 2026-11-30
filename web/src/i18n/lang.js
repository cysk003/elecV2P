// 简单的 i18n 测试
// 待优化

import { reactive } from 'vue'

import en from './locales/en.json'
import zh from './locales/zh.json'

function getLang() {
  let lang = ''
  if (location.search) {
    lang = new URLSearchParams(location.search).get('lang')
  }
  return lang || localStorage.getItem('lang') || navigator.language
}

// 使用 reactive 包裹，保证 setLang() 修改 locale 后，
// 模板中 $t()/$ta() 的渲染结果及依赖 langset 的 computed 能自动更新
const langset = reactive({
  locale: getLang().startsWith('zh') ? 'zh-CN' : 'en',
  fallbackLocale: 'en',
})

const messages = {
  en, "zh-CN": zh,
}

// a11y: 同步 <html lang>，保证读屏软件按正确语言发音（支持中英文切换）
function syncLang(){
  if (typeof document !== 'undefined') {
    document.documentElement.lang = langset.locale
  }
}

syncLang()

function t(key) {
  const message = messages[langset.locale] || messages[langset.fallbackLocale]
  return message[key] || key
}

function ta(...keys) {
  const message = messages[langset.locale] || messages[langset.fallbackLocale]
  const jgap = message.join_gap
  return keys.map(key=>message[key] || key).join(jgap)
}

function setLang(lang = ''){
  if (lang.startsWith('zh')) {
    lang = 'zh-CN'
  } else {
    lang = 'en'
  }
  langset.locale = lang
  syncLang()
  console.debug('locale lang set to', lang)
  localStorage.setItem('lang', lang)
  return lang
}

export { langset, t, ta, setLang, syncLang }