import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { closingDay, daysLeft, formatDate, isClosed, yearsText } from '../dates'
import type { Job } from '../jobs'
import { Tick } from './Tick'

const visitedKey = 'visited-job'

const visited = {
  get: () => {
    try {
      return sessionStorage.getItem(visitedKey)
    } catch {
      return null
    }
  },
  set: (id: string | null) => {
    try {
      if (id) sessionStorage.setItem(visitedKey, id)
      else sessionStorage.removeItem(visitedKey)
    } catch {
      // Without storage the page only skips the "Did you apply?" question.
    }
  },
}

/** True once the person comes back to this page after opening the job. */
function useCameBack(jobId: string | undefined, applied: boolean) {
  const [cameBack, setCameBack] = useState(false)

  useEffect(() => {
    const check = () =>
      setCameBack(document.visibilityState === 'visible' && jobId !== undefined && !applied && visited.get() === jobId)
    check()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [jobId, applied])

  const settle = () => {
    visited.set(null)
    setCameBack(false)
  }
  return { cameBack, settle }
}

/** Pull the top of the sheet down to close it. Only used where the sheet sits at the bottom of the screen. */
function usePullDown(onClose: () => void) {
  const start = useRef<{ y: number; time: number } | null>(null)
  const sheetOf = (event: PointerEvent) => event.currentTarget.closest('dialog')!

  const end = (event: PointerEvent, allowClose: boolean) => {
    if (!start.current) return
    const moved = event.clientY - start.current.y
    const speed = moved / Math.max(1, event.timeStamp - start.current.time)
    start.current = null
    const sheet = sheetOf(event)
    sheet.style.removeProperty('transition')
    sheet.style.removeProperty('translate')
    if (allowClose && (moved > 120 || (moved > 30 && speed > 0.5))) onClose()
  }

  return {
    onPointerDown: (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || matchMedia('(min-width: 48rem)').matches) return
      if ((event.target as Element).closest('button')) return
      start.current = { y: event.clientY, time: event.timeStamp }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: PointerEvent) => {
      if (!start.current) return
      const sheet = sheetOf(event)
      sheet.style.transition = 'none'
      sheet.style.translate = `0 ${Math.max(0, event.clientY - start.current.y)}px`
    },
    onPointerUp: (event: PointerEvent) => end(event, true),
    onPointerCancel: (event: PointerEvent) => end(event, false),
  }
}

type Props = {
  job?: Job
  appliedOn?: string
  onTick: (id: string, on: boolean) => void
  /** The person said they applied after coming back from the job page. */
  onConfirm: (id: string) => void
  onClose: () => void
}

export function JobSheet({ job: openJob, appliedOn, onTick, onConfirm, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  // Keeps the last job on screen while the sheet slides away.
  const [job, setJob] = useState(openJob)
  if (openJob && openJob !== job) setJob(openJob)

  const isOpen = openJob !== undefined
  const applied = appliedOn !== undefined
  const { cameBack, settle } = useCameBack(openJob?.id, applied)
  const pull = usePullDown(onClose)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (isOpen && !element.open) {
      element.showModal()
      element.querySelector('.sheet-body')?.scrollTo(0, 0)
    }
    if (!isOpen && element.open) element.close()
  }, [isOpen])

  const left = job && daysLeft(job)
  const facts = job && [
    { name: 'Experience', value: yearsText(job.years) ?? 'Not stated' },
    { name: 'Posted', value: job.posted ? formatDate(job.posted) : 'Not stated' },
    {
      name: isClosed(job) ? 'Closed' : 'Closes',
      value: isClosed(job) ? formatDate(job.closes!) : (closingDay(job) ?? 'Not stated'),
      urgent: left !== undefined && left >= 0 && left <= 3,
    },
  ]

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      className="sheet"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {job && facts && (
        <div className="flex max-h-[inherit] flex-col md:h-full">
          <div {...pull} className="relative flex-none touch-none px-5 pb-4 pt-7 sm:px-7">
            <span aria-hidden="true" className="absolute left-1/2 top-2.5 h-1.5 w-11 -translate-x-1/2 rounded-full bg-line md:hidden" />
            <div className="flex items-start gap-3">
              <h2 id="sheet-title" className="flex-1 text-[1.875rem] font-extrabold leading-[1.05] tracking-tight">
                {job.title}
              </h2>
              <button type="button" onClick={onClose} aria-label="Close" className="press -mr-1 -mt-1 grid size-11 flex-none place-items-center rounded-full bg-tint hover:bg-tint-strong">
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
                  <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-lg font-bold leading-snug">{job.employer}</p>
            <p className="text-lg leading-snug text-ink-soft">{job.place}</p>
          </div>

          <div className="sheet-body min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7">
            <dl className="flex gap-6 border-y border-line py-3.5">
              {facts.map((fact) => (
                <div key={fact.name}>
                  <dt className="text-base text-ink-soft">{fact.name}</dt>
                  <dd className={`font-bold first-letter:uppercase ${fact.urgent ? 'text-urgent' : ''}`}>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-5 text-xl font-bold">Why it fits you</h3>
            <p className="mt-1">{job.fit}</p>
            <h3 className="mt-5 text-xl font-bold">Be ready for</h3>
            <p className="mt-1">{job.gap}</p>
          </div>

          <div className="flex-none border-t border-line px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-7">
            {cameBack ? (
              <div role="group" aria-labelledby="came-back">
                <p id="came-back" className="text-xl font-bold">
                  Did you apply?
                </p>
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      settle()
                      onConfirm(job.id)
                    }}
                    className="primary press flex-1"
                  >
                    Yes, I applied
                  </button>
                  <button type="button" onClick={settle} className="press min-h-13 flex-1 rounded-2xl bg-tint text-lg font-bold hover:bg-tint-strong">
                    Not yet
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <a href={job.url} target="_blank" rel="noreferrer" onClick={() => !applied && visited.set(job.id)} className="primary press flex-[1.4]">
                  Open job page
                </a>
                <label className="flex min-h-13 flex-1 cursor-pointer select-none items-center justify-center text-lg font-bold">
                  <Tick checked={applied} onChange={(on) => onTick(job.id, on)} label={`Applied to ${job.title}`} />
                  Applied
                </label>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
