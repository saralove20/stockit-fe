export function formatDate(value) {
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
    fromDate: formatDate(from),
    toDate: formatDate(to),
  }
}
