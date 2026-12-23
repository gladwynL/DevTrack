function format(iso: string, options: Intl.DateTimeFormatOptions): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleString(undefined, options)
}

export function formatDateTime(iso: string): string {
  return format(iso, { dateStyle: 'medium', timeStyle: 'short' })
}

export function formatDate(iso: string): string {
  return format(iso, { dateStyle: 'medium' })
}
