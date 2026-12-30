import type { ReactNode } from 'react'
import { kinds, type Job, type Kind } from '../jobs'

export type View = 'todo' | 'applied'
export type Filters = { kind?: Kind; years: boolean; remote: boolean }

export const noFilters: Filters = { years: false, remote: false }

/** "Fits your years" means the job starts at one year or less. Jobs that state no years are left out. */
export const matches = (job: Job, filters: Filters) =>
  (!filters.kind || job.kind === filters.kind) &&
  (!filters.years || (job.years !== undefined && job.years[0] <= 1)) &&
  (!filters.remote || job.group === 'remote')

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className="chip press">
      {on && (
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
          <path d="m3 8.500 3.500 3.500L13 4.500" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {children}
    </button>
  )
}

type Props = {
  view: View
  counts: Record<View, number>
  filters: Filters
  onView: (view: View) => void
  onFilters: (filters: Filters) => void
}

const views: { id: View; name: string }[] = [
  { id: 'todo', name: 'To do' },
  { id: 'applied', name: 'Applied' },
]

export function Controls({ view, counts, filters, onView, onFilters }: Props) {
  const active = filters.kind !== undefined || filters.years || filters.remote

  return (
    <div className="bar sticky top-0 z-20 mt-6 border-b border-line bg-page pt-[env(safe-area-inset-top)]">
      <div className="mx-auto max-w-6xl lg:flex lg:items-center lg:gap-6 lg:px-8">
        <div role="group" aria-label="Which jobs to show" className="flex gap-6 px-5 sm:px-8 lg:flex-none lg:px-0">
          {views.map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => onView(id)} className="view">
              {name} <span className="font-medium tabular-nums">{counts[id]}</span>
            </button>
          ))}
        </div>
        <div
          role="group"
          aria-label="Filter jobs"
          className="no-bar flex gap-2 overflow-x-auto px-5 pb-3 pt-1 sm:px-8 lg:px-1 lg:py-3"
        >
          {active && (
            <button
              type="button"
              onClick={() => onFilters(noFilters)}
              className="press min-h-11 flex-none px-1 pr-2 text-base font-bold text-link underline underline-offset-4"
            >
              Clear
            </button>
          )}
          <Chip on={filters.years} onClick={() => onFilters({ ...filters, years: !filters.years })}>
            Fits your years
          </Chip>
          <Chip on={filters.remote} onClick={() => onFilters({ ...filters, remote: !filters.remote })}>
            Remote
          </Chip>
          {kinds.map(({ id, name }) => (
            <Chip
              key={id}
              on={filters.kind === id}
              onClick={() => onFilters({ ...filters, kind: filters.kind === id ? undefined : id })}
            >
              {name}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  )
}
