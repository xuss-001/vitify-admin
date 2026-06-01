const utcOffset = new Date().getTimezoneOffset() * 60000

function localeISOString(d?: Date | string | number): string {
  return new Date((d ? new Date(d) : new Date()).getTime() - utcOffset)
    .toISOString()
    .slice(0, -1)
}

export function localeISODateString(d?: Date | string | number): string {
  return localeISOString(d).slice(0, 10)
}

/**
 * @param t1 - minuend
 * @param t2 - subtrahend
 * @return t1 - t2
 */
export function deltaTime(t1: string | Date, t2: string | Date) {
  return new Date(t1).getTime() - new Date(t2).getTime()
}

const localeMap: Record<string, string> = { zh: 'zh-CN', en: 'en-US' }

export function formatTime(time: string | Date, locale = 'zh') {
  return new Date(time).toLocaleString(localeMap[locale] || locale, { hour12: false })
}
