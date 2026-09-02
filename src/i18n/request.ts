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
  if (!locale || !(routing.locales as readonly string[]).includes(locale)) {
    locale = routing.defaultLocale
  }
  return {
    locale,
    messages: messagesMap[locale] ?? messagesMap['en']!,
  }
})
