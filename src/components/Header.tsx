import { jobs } from '../jobs'

export function Header({ applied }: { applied: Record<string, string> }) {
  const count = jobs.filter((job) => job.id in applied).length

  return (
    <header className="bg-head text-head-ink">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-[calc(2.25rem+env(safe-area-inset-top))] sm:px-8 sm:pb-9 sm:pt-14">
        <h1 className="text-[clamp(3rem,15vw,5.5rem)] font-extrabold leading-[0.9] tracking-tight">
          Hello Menna{' '}
          <span aria-hidden="true" className="wave">
            👋
          </span>
        </h1>
        <p className="mt-3 text-xl leading-snug">Tap a job to read about it. Tick it once you apply.</p>

        <p className="mt-6 text-lg font-bold tabular-nums" aria-live="polite">
          {count === 0 ? `${jobs.length} jobs to go through` : `${count} of ${jobs.length} applied`}
        </p>
        <div aria-hidden="true" className="mt-2 flex gap-[3px] sm:gap-1">
          {jobs.map((job, index) => (
            <span key={job.id} className={`cell ${index < count ? 'cell-on' : ''}`} />
          ))}
        </div>
      </div>
    </header>
  )
}
