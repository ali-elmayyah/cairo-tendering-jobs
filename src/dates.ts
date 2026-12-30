import type { Job } from './jobs'

const day = 86_400_000

const midnight = (iso: string) => new Date(`${iso}T00:00:00`).getTime()

export function today() {
  const now = new Date()
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-')
}

export const formatDate = (iso: string) =>
  new Date(midnight(iso)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

/** Whole days until the closing date. 0 is today, negative is closed, undefined is no date given. */
export const daysLeft = (job: Job) =>
  job.closes === undefined ? undefined : Math.round((midnight(job.closes) - midnight(today())) / day)

export const isClosed = (job: Job) => (daysLeft(job) ?? 0) < 0

export function closingDay(job: Job) {
  const left = daysLeft(job)
  if (left === undefined || !job.closes) return undefined
  if (left === 0) return 'today'
  if (left === 1) return 'tomorrow'
  return formatDate(job.closes)
}

export function yearsText(years: Job['years']) {
  if (!years) return undefined
  const [from, to] = years
  if (to === undefined) return `${from}+ years`
  return `${from} to ${to} ${to === 1 ? 'year' : 'years'}`
}
