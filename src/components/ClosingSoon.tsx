import { closingDay, daysLeft } from '../dates'
import type { Job } from '../jobs'

const sentence = (text: string) => text[0].toUpperCase() + text.slice(1)

export function ClosingSoon({ list, onOpen }: { list: Job[]; onOpen: (id: string) => void }) {
  if (list.length === 0) return null

  return (
    <section aria-labelledby="closing" className="mx-auto max-w-6xl pt-6 sm:pt-8">
      <h2 id="closing" className="px-5 text-2xl font-extrabold sm:px-8">
        Closing soon
      </h2>
      <ul className="no-bar mt-3 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:scroll-px-8 sm:px-8">
        {list.map((job) => {
          const left = daysLeft(job) ?? 0
          return (
            <li key={job.id} className="w-[13.5rem] flex-none snap-start">
              <button
                type="button"
                onClick={() => onOpen(job.id)}
                className="press flex h-full w-full flex-col rounded-2xl bg-tint p-4 text-left hover:bg-tint-strong"
              >
                <span className={`text-2xl font-extrabold leading-none ${left <= 3 ? 'text-urgent' : ''}`}>
                  {sentence(closingDay(job) ?? '')}
                </span>
                <span className="mt-3 text-lg font-bold leading-tight">{job.title}</span>
                <span className="mt-1 text-base text-ink-soft">{job.employer}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
