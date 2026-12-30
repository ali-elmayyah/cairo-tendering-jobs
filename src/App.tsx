import { checkedOn, groups, jobs, type Job } from './jobs'
import { statuses, useMarks, type Status } from './status'

const day = 86_400_000

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

const daysLeft = (iso: string) => Math.ceil((new Date(`${iso}T23:59:59`).getTime() - Date.now()) / day)

function Emoji({ children }: { children: string }) {
  return <span aria-hidden="true">{children}</span>
}

function Closing({ iso }: { iso: string }) {
  const left = daysLeft(iso)
  if (left < 0) return <span className="font-semibold text-ink">Closed {formatDate(iso)}</span>
  if (left <= 30)
    return (
      <span className="rounded-full bg-sunlight px-2.5 py-0.5 font-semibold text-ink">
        <Emoji>⏰</Emoji> Closes {formatDate(iso)}
      </span>
    )
  return <span>Closes {formatDate(iso)}</span>
}

function JobCard({ job, status, onMark }: { job: Job; status?: Status; onMark: (status: Status) => void }) {
  const current = statuses.find((option) => option.id === status)
  const labelId = `${job.id}-mark`

  return (
    <li className={`flex flex-col rounded-3xl p-5 sm:p-6 ${current?.card ?? 'bg-white'}`}>
      <h3 className="text-[1.625rem] font-bold leading-[1.1]">{job.title}</h3>
      <p className="mt-2 text-lg font-medium">{job.employer}</p>
      <p className="text-ink-soft">
        <Emoji>📍</Emoji> {job.place}
      </p>

      {status !== 'skipped' && (
        <>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base text-ink-soft">
            <span>{job.posted ? `Posted ${formatDate(job.posted)}` : 'No posting date'}</span>
            {job.closes && <Closing iso={job.closes} />}
          </p>
          <dl className="mt-4 space-y-3">
            <div>
              <dt className="font-bold">
                <Emoji>💚</Emoji> Why it fits you
              </dt>
              <dd>{job.fit}</dd>
            </div>
            <div>
              <dt className="font-bold">
                <Emoji>💪</Emoji> Be ready for
              </dt>
              <dd>{job.gap}</dd>
            </div>
          </dl>
        </>
      )}

      <div className="mt-auto pt-5">
        {status !== 'skipped' && (
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open job: ${job.title}, ${job.employer}`}
            className="flex min-h-13 items-center justify-center rounded-2xl bg-night px-4 text-lg font-semibold text-white hover:bg-[#24457f]"
          >
            Open job
          </a>
        )}
        <p id={labelId} className="mt-4 font-bold">
          Mark as
        </p>
        <div role="group" aria-labelledby={labelId} className="mt-2 grid grid-cols-2 gap-2">
          {statuses.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === status}
              onClick={() => onMark(option.id)}
              className={`min-h-12 cursor-pointer rounded-2xl px-2 font-semibold ${
                option.id === status ? option.on : 'bg-day text-ink hover:bg-[#dbe6f8]'
              }`}
            >
              <Emoji>{option.emoji}</Emoji> {option.name}
            </button>
          ))}
        </div>
      </div>
    </li>
  )
}

export default function App() {
  const { marks, mark } = useMarks()
  const totals = statuses
    .map((status) => ({ ...status, count: jobs.filter((job) => marks[job.id] === status.id).length }))
    .filter((status) => status.count > 0)
  const shown = groups
    .map((group) => ({ ...group, list: jobs.filter((job) => job.group === group.id) }))
    .filter((group) => group.list.length > 0)

  return (
    <>
      <header className="bg-night text-white">
        <div className="mx-auto max-w-5xl px-5 pb-9 pt-12 sm:px-8 sm:pb-12 sm:pt-16">
          <h1 className="text-[3.5rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            Hello Menna <Emoji>👋</Emoji>
          </h1>
          <p className="mt-4 max-w-[30ch] text-[1.375rem] leading-snug">
            Here are {jobs.length} jobs that fit you. The best ones are at the top.
          </p>
          <div aria-live="polite" className="mt-5">
            {totals.length === 0 ? (
              <p className="text-lg">Mark each job as you go, so you know where you stand.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {totals.map((status) => (
                  <li key={status.id} className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-ink">
                    <Emoji>{status.emoji}</Emoji> {status.name}: {status.count}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      <nav aria-label="Job groups" className="sticky top-0 z-10 bg-day">
        <ul className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-8">
          {shown.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5 text-base font-semibold sm:px-4 sm:text-lg hover:bg-[#dbe6f8]"
              >
                <Emoji>{group.emoji}</Emoji> {group.name}
                <span className="hidden font-normal text-ink-soft sm:inline">{group.list.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        {shown.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="pt-7">
            <h2 id={`${group.id}-title`} className="px-1 text-4xl font-extrabold leading-tight tracking-tight">
              {group.name} <Emoji>{group.emoji}</Emoji>
            </h2>
            <p className="px-1 text-ink-soft">{group.note}</p>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {group.list.map((job) => (
                <JobCard key={job.id} job={job} status={marks[job.id]} onMark={(status) => mark(job.id, status)} />
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="tips" className="mt-12 rounded-3xl bg-night px-6 py-8 text-white sm:px-8">
          <h2 id="tips" className="text-3xl font-extrabold leading-tight">
            Before you apply <Emoji>💡</Emoji>
          </h2>
          <ul className="mt-4 max-w-[62ch] space-y-3">
            <li>A few months short of the experience they ask for? Apply anyway.</li>
            <li>For tendering jobs, put your tenders and proposals on the first page of your CV.</li>
            <li>Never pay a fee to apply, interview or be hired.</li>
          </ul>
          <p className="mt-7 text-2xl font-bold">
            Good luck, Menna! <Emoji>🍀</Emoji>
          </p>
        </section>

        <p className="mt-6 max-w-[62ch] px-1 text-base text-ink-soft">
          Job pages checked on {formatDate(checkedOn)} 2026. A job can close at any time, so read the page first. Your
          marks are saved only in this browser.
        </p>
      </main>
    </>
  )
}
