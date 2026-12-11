import { defineMiddleware } from 'astro:middleware'
import { defaultLang, isLocale } from './i18n'

// The default locale from src/config.ts is served at `/`. Pages are still
// rendered from the /<locale> route, so unprefixed requests are rewritten
// there without changing the address.
export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url
  if (pathname.includes('.')) return next()

  // 去掉 Astro base 前缀后再判断语言段，避免 /blog/ 被当成语言而反复重写
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const relative =
    base && pathname.startsWith(`${base}/`)
      ? pathname.slice(base.length) || '/'
      : pathname

  const segment = relative.split('/').filter(Boolean)[0]
  if (segment && isLocale(segment)) return next()
  const target =
    relative === '/'
      ? `${base}/${defaultLang}/`
      : `${base}/${defaultLang}${relative}`
  return context.rewrite(target)
})
