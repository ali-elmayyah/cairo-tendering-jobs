import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ClosingSoon } from './components/ClosingSoon'
import { Controls, matches, noFilters, type Filters, type View } from './components/Controls'
import { Header } from './components/Header'
import { JobRow } from './components/JobRow'
import { JobSheet } from './components/JobSheet'
import { daysLeft, formatDate, isClosed } from './dates'
import { checkedOn, groups, jobs, type Job } from './jobs'
import { useApplied } from './useApplied'
import { useOpenJob } from './useOpenJob'

/** Slides the rows to their new places where the browser can do it. */
function moveRows(update: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update()
  document.startViewTransition(() => flushSync(update))
}

const byClosing = (a: Job, b: Job) => (daysLeft(a) ?? 0) - (daysLeft(b) ?? 0)

export default function App() {
  const { applied, setApplied } = useApplied()
  const { openId, open, close } = useOpenJob()
  const [view, setView] = useState<View>('todo')
  const [filters, setFilters] = useState<Filters>(noFilters)
  // A row that was just ticked stays for a moment, so the tick can be seen before it leaves.
  const [leaving, setLeaving] = useState<string>()
  const [undo, setUndo] = useState<Job>()
  const listTop = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => moveRows(() => setLeaving(undefined)), 450)
    return () => clearTimeout(timer)
  }, [leaving])

  useEffect(() => {
    if (!undo) return
    const timer = setTimeout(() => setUndo(undefined), 7000)
    return () => clearTimeout(timer)
  }, [undo])

  const isApplied = (job: Job) => job.id in applied
  const todo = jobs.filter((job) => !isApplied(job) && !isClosed(job))
  const done = jobs.filter(isApplied)
  const closingSoon = todo.filter((job) => (daysLeft(job) ?? 99) <= 14).sort(byClosing)

  const inTodo = (job: Job) => !isApplied(job) || job.id === leaving
  const visible = jobs.filter((job) => (view === 'todo' ? inTodo(job) : isApplied(job)) && matches(job, filters))
  const sections =
    view === 'applied'
      ? [{ id: 'applied', name: '', note: '', list: visible }]
      : [
          ...groups.map((group) => ({ ...group, list: visible.filter((job) => job.group === group.id && !isClosed(job)) })),
          { id: 'closed', name: 'Closed', note: 'The closing date has passed.', list: visible.filter(isClosed) },
        ]

  const tickRow = (job: Job, on: boolean) => {
    if (on) {
      setApplied(job.id, true)
      setLeaving(job.id)
      setUndo(job)
    } else {
      moveRows(() => setApplied(job.id, false))
      setUndo(undefined)
    }
  }

  /** Changes what is listed and brings its first row back into view. */
  const show = (change: () => void) => {
    flushSync(change)
    const top = listTop.current?.getBoundingClientRect().top ?? 0
    if (top < 0) listTop.current?.scrollIntoView()
  }

  return (
    <>
      <Header applied={applied} />
      <main>
        <ClosingSoon list={closingSoon} onOpen={open} />

        <div ref={listTop} />
        <Controls
          view={view}
          counts={{ todo: todo.length, applied: done.length }}
          filters={filters}
          onView={(next) => show(() => setView(next))}
          onFilters={(next) => show(() => setFilters(next))}
        />

        <div className="mx-auto min-h-[70vh] max-w-6xl px-5 pb-12 sm:px-8">
          <h2 className="sr-only">{view === 'todo' ? 'Jobs to do' : 'Jobs you applied to'}</h2>
          {sections.map(
            (section) =>
              section.list.length > 0 && (
                <section key={section.id} aria-label={section.name || undefined} className="pt-7 first-of-type:pt-6">
                  {section.name && (
                    <>
                      <h2 className="text-3xl font-extrabold leading-tight tracking-tight">{section.name}</h2>
                      <p className="text-ink-soft">{section.note}</p>
                    </>
                  )}
                  <ul className="mt-2 lg:grid lg:grid-cols-2 lg:gap-x-12">
                    {section.list.map((job) => (
                      <JobRow
                        key={job.id}
                        job={job}
                        appliedOn={applied[job.id]}
                        onTick={(on) => tickRow(job, on)}
                        onOpen={() => open(job.id)}
                      />
                    ))}
                  </ul>
                </section>
              ),
          )}

          {visible.length === 0 && (
            <div className="py-14 text-center">
              {view === 'applied' && done.length === 0 ? (
                <p className="mx-auto max-w-[26ch] text-xl">Jobs you tick will show up here, with the day you applied.</p>
              ) : (
                <>
                  <p className="text-xl">No jobs match these filters.</p>
                  <button type="button" onClick={() => show(() => setFilters(noFilters))} className="primary press mt-5 px-7">
                    Clear filters
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="bg-tint">
        <div className="mx-auto max-w-6xl px-5 pb-28 pt-10 sm:px-8">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight">Before you apply</h2>
          <ul className="mt-4 max-w-[60ch] list-disc space-y-2.5 pl-5">
            <li>A few months short of the experience they ask for? Apply anyway.</li>
            <li>For tendering jobs, put your tenders and proposals on the first page of your CV.</li>
            <li>Never pay a fee to apply, interview or be hired.</li>
          </ul>
          <p className="mt-7 text-2xl font-bold">
            Good luck, Menna! <span aria-hidden="true">🍀</span>
          </p>
          <p className="mt-7 max-w-[60ch] text-base text-ink-soft">
            Jobs last checked on {formatDate(checkedOn)}. A job can close at any time, so read its page first. Your ticks
            are saved only in this browser.
          </p>
        </div>
      </footer>

      <JobSheet
        job={jobs.find((job) => job.id === openId)}
        appliedOn={openId === undefined ? undefined : applied[openId]}
        onTick={setApplied}
        onConfirm={(id) => {
          setApplied(id, true)
          setUndo(jobs.find((job) => job.id === id))
          close()
        }}
        onClose={close}
      />

      <div role="status" className={`toast ${undo ? 'toast-on' : ''}`}>
        {undo && (
          <>
            <span className="min-w-0 flex-1 truncate">Applied: {undo.title}</span>
            <button type="button" onClick={() => tickRow(undo, false)} className="min-h-12 flex-none px-3 font-bold text-toast-link">
              Undo
            </button>
          </>
        )}
      </div>
    </>
  )
}
