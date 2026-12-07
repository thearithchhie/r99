const formatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export function useFormatDate() {
  return (iso: string) => formatter.format(new Date(`${iso}T00:00:00Z`))
}
