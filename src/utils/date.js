export function formatDateTime(iso) {
  if (!iso) return '-'
  const date = new Date(iso)
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function formatDate(iso) {
  if (!iso) return '-'
  const date = new Date(iso)
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// 날짜 입력값(YYYY-MM-DD). 값이 없거나 잘못되면 빈 문자열을 돌려준다.
// 서버 시각은 UTC 문자열이므로 날짜를 비교할 때 잘라 쓰지 말고 이 함수로 바꾼다.
export function toDateInputValue(value) {
  if (!value) return ''
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getDefaultDateRange(days = 30) {
  const to = new Date()
  const from = new Date(to)
  from.setDate(from.getDate() - days)
  return {
    fromDate: toDateInputValue(from),
    toDate: toDateInputValue(to),
  }
}
