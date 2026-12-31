const formatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** Formats an ISO date or datetime string (e.g. "2026-01-14" or full ISO). */
export function useFormatDate() {
  return (iso: string) => {
    if (!iso) return '—'
    const d = new Date(iso)
    return isNaN(d.getTime()) ? iso : formatter.format(d)
  }
}
