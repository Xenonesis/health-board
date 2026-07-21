import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'
import enMessages from '../../messages/en.json'
import hiMessages from '../../messages/hi.json'

type Messages = typeof enMessages

const messagesMap: Record<string, Messages> = {
  en: enMessages as Messages,
  hi: hiMessages as Messages,
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale
  }
  return {
    locale,
    messages: messagesMap[locale] ?? messagesMap['en']!,
  }
})
