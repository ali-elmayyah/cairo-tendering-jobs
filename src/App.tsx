import { useEffect, useState } from 'react'
import { checkedOn, groups, jobs, type Job } from './jobs'

const storageKey = 'applied-jobs'
const day = 86_400_000

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

const daysLeft = (iso: string) => Math.ceil((new Date(`${iso}T23:59:59`).getTime() - Date.now()) / day)

function loadApplied(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [])
  } catch {
    return new Set()
  }
}

function Transformer() {
  return (
    <svg viewBox="0 0 44 76" className="block h-[76px] w-11" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="14" cy="24" r="12.5" />
        <circle cx="14" cy="42" r="12.5" />
      </g>
      <path d="M14 0v11.5M14 54.5V76" stroke="currentColor" strokeWidth="4" />
    </svg>
  )
}

function Breaker({ closed }: { closed: boolean }) {
  return (
    <svg
      viewBox="0 0 64 24"
      className={`absolute left-0 top-[22px] h-6 w-16 overflow-visible max-sm:left-[3.5px] max-sm:w-12 ${closed ? 'is-closed text-live' : 'text-ink'}`}
      aria-hidden="true"
    >
      <path d="M14 12h12M48 12h16" stroke="currentColor" strokeWidth="3" />
      <line className="blade" x1="26" y1="12" x2="48" y2="12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="14" cy="12" r="5" fill="var(--color-ink)" />
      <circle cx="48" cy="12" r="3" fill="currentColor" />
    </svg>
  )
}

function Closing({ iso }: { iso: string }) {
  const left = daysLeft(iso)
  if (left < 0) return <span className="font-semibold">Closed {formatDate(iso)}</span>
  if (left <= 30)
    return <span className="rounded-sm bg-warning px-1.5 py-0.5 font-semibold text-ink">Closes {formatDate(iso)}</span>
  return <span>Closes {formatDate(iso)}</span>
}

function JobRow({ job, applied, onToggle }: { job: Job; applied: boolean; onToggle: () => void }) {
  return (
    <li className="relative pb-5 pl-12 sm:pl-16">
      <Breaker closed={applied} />
      <article className={`border-l-4 bg-plate px-4 py-5 sm:px-6 ${applied ? 'border-live' : 'border-ink'}`}>
        <h3 className="text-2xl font-bold leading-tight">{job.title}</h3>
        <p className="mt-1 text-lg">
          {job.employer}, {job.place}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base text-ink-soft">
          <span>{job.posted ? `Posted ${formatDate(job.posted)}` : 'No posting date'}</span>
          {job.closes && <Closing iso={job.closes} />}
        </p>
        <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          <div>
            <dt className="font-bold">Why it fits</dt>
            <dd>{job.fit}</dd>
          </div>
          <div>
            <dt className="font-bold">Be ready for</dt>
            <dd>{job.gap}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open the job page: ${job.title}, ${job.employer}`}
            className="inline-flex min-h-12 items-center bg-ink px-4 sm:px-5 font-semibold text-plate hover:bg-[#244159]"
          >
            Open job
          </a>
          <button
            type="button"
            aria-pressed={applied}
            aria-label={`Applied to ${job.title}, ${job.employer}`}
            onClick={onToggle}
            className={`min-h-12 cursor-pointer border-2 px-4 sm:px-5 font-semibold ${
              applied ? 'border-live bg-live text-plate' : 'border-ink hover:bg-enclosure'
            }`}
          >
            {applied ? 'Applied' : 'Mark as applied'}
          </button>
        </div>
      </article>
    </li>
  )
}

export default function App() {
  const [applied, setApplied] = useState(loadApplied)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...applied]))
    } catch {
      // Private browsing can block storage. The page still works for this visit.
    }
  }, [applied])

  const toggle = (id: string) =>
    setApplied((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })

  const count = jobs.filter((job) => applied.has(job.id)).length

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-8 lg:grid lg:grid-cols-[20rem_1fr] lg:gap-14 lg:pt-16">
      <header className="lg:sticky lg:top-16 lg:self-start">
        <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
          {jobs.length} jobs worth applying to
        </h1>
        <p className="mt-5 max-w-[34ch] text-xl leading-snug">
          Project, proposal and tendering roles in Greater Cairo, plus remote work you can do from Egypt.
        </p>
        <p className="mt-5 text-xl font-bold" aria-live="polite">
          {count === 0 ? 'None applied to yet' : `${count} of ${jobs.length} applied to`}
        </p>
        <p className="mt-1 max-w-[38ch] text-base text-ink-soft">
          Mark a job as applied and its switch closes. Your marks stay in this browser only.
        </p>
      </header>

      <main className="mt-8 lg:mt-0">
        <Transformer />
        <div className="relative before:absolute before:bottom-0 before:left-[11px] before:top-0 before:w-1.5 before:bg-ink">
          {groups.map((group) => {
            const list = jobs.filter((job) => job.group === group.id)
            if (list.length === 0) return null
            return (
              <section key={group.id} aria-labelledby={group.id} className="pt-6">
                <div className="pb-5 pl-12 sm:pl-16">
                  <h2 id={group.id} className="text-3xl font-extrabold leading-tight">
                    {group.name}
                  </h2>
                  <p className="text-ink-soft">{group.note}</p>
                </div>
                <ul>
                  {list.map((job) => (
                    <JobRow key={job.id} job={job} applied={applied.has(job.id)} onToggle={() => toggle(job.id)} />
                  ))}
                </ul>
              </section>
            )
          })}
        </div>

        <section aria-labelledby="before" className="mt-10 max-w-[62ch] pl-12 sm:pl-16">
          <h2 id="before" className="text-3xl font-extrabold leading-tight">
            Before you apply
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">
            <li>If a job asks for 2 years and you are a few months short, apply anyway.</li>
            <li>For tendering jobs, move your tenders and proposals to the first page of your CV.</li>
            <li>Never pay a fee to apply, interview or be hired.</li>
          </ul>
          <p className="mt-6 text-base text-ink-soft">
            Job pages checked on {formatDate(checkedOn)} 2026. A job can close at any time, so read the page before you
            apply.
          </p>
        </section>
      </main>
    </div>
  )
}
