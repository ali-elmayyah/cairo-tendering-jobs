import { useEffect, useState } from 'react'

export type Status = 'applied' | 'interview' | 'offer' | 'skipped'
type Marks = Record<string, Status>

export const statuses: { id: Status; name: string; emoji: string; on: string; card: string }[] = [
  { id: 'applied', name: 'Applied', emoji: '✅', on: 'bg-leaf text-white', card: 'bg-leaf-light' },
  { id: 'interview', name: 'Interview', emoji: '💬', on: 'bg-violet text-white', card: 'bg-violet-light' },
  { id: 'offer', name: 'Got an offer', emoji: '🎉', on: 'bg-sun text-ink', card: 'bg-sunlight' },
  { id: 'skipped', name: 'Not for me', emoji: '🙅‍♀️', on: 'bg-ink-soft text-white', card: 'bg-white/60' },
]

const storageKey = 'job-marks'
const oldKey = 'applied-jobs'

function load(): Marks {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved && typeof saved === 'object') {
      const known = Object.entries(saved).filter(([, value]) => statuses.some((status) => status.id === value))
      return Object.fromEntries(known) as Marks
    }
    // The first version of the page only stored a list of applied jobs.
    const old: unknown = JSON.parse(localStorage.getItem(oldKey) ?? '[]')
    return Array.isArray(old) ? Object.fromEntries(old.map((id) => [String(id), 'applied' as const])) : {}
  } catch {
    return {}
  }
}

export function useMarks() {
  const [marks, setMarks] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(marks))
    } catch {
      // Private browsing can block storage. The page still works for this visit.
    }
  }, [marks])

  /** Choosing the current status again clears it. */
  const mark = (id: string, status: Status) =>
    setMarks(({ [id]: current, ...rest }) => (current === status ? rest : { ...rest, [id]: status }))

  return { marks, mark }
}
