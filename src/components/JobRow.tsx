import { closingDay, daysLeft, formatDate, isClosed, yearsText } from '../dates'
import type { Job } from '../jobs'
import { Tick } from './Tick'

type Props = {
  job: Job
  /** The day it was ticked, an empty string if the day is not known, or undefined if not applied. */
  appliedOn?: string
  onTick: (on: boolean) => void
  onOpen: () => void
}

function Closing({ job }: { job: Job }) {
  const left = daysLeft(job)
  if (left === undefined) return null
  if (isClosed(job)) return <span>Closed {formatDate(job.closes!)}</span>
  return (
    <span className={left <= 3 ? 'font-bold text-urgent' : left <= 14 ? 'font-bold text-ink' : ''}>
      Closes {closingDay(job)}
    </span>
  )
}

export function JobRow({ job, appliedOn, onTick, onOpen }: Props) {
  const applied = appliedOn !== undefined
  const years = yearsText(job.years)

  return (
    <li className="row" style={{ viewTransitionName: `job-${job.id}` }}>
      <Tick checked={applied} onChange={onTick} label={`Applied to ${job.title}, ${job.employer}`} className="z-10" />
      <div className="min-w-0 flex-1 py-4">
        <h3 className="text-[1.375rem] font-bold leading-[1.15]">
          <button type="button" onClick={onOpen} className="cover text-left">
            {job.title}
          </button>
        </h3>
        <p className="mt-1 leading-snug">
          {job.employer}
          <span className="block text-ink-soft">{job.place}</span>
        </p>
        <p className="mt-1.5 flex flex-wrap gap-x-4 text-base text-ink-soft">
          {applied ? (
            <span className="font-bold text-leaf">{appliedOn ? `Applied ${formatDate(appliedOn)}` : 'Applied'}</span>
          ) : (
            <>
              <span>{years ?? 'Years not stated'}</span>
              <Closing job={job} />
            </>
          )}
        </p>
      </div>
      <svg viewBox="0 0 12 20" aria-hidden="true" className="h-4 flex-none text-ink-soft">
        <path d="m2 2 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </li>
  )
}
