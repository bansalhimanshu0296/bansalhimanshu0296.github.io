import { highlights } from '../../lib/content'

export default function Highlights() {
  return (
    <section aria-label="Highlights" className="container-page pb-20">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 2xl:grid-cols-3">
        {highlights.map((h, i) => (
          <div key={h.label} className={`card p-5 sm:p-6 ${i === 1 ? 'bg-gradient-to-br from-accent-50 to-white dark:from-accent-400/10 dark:to-zinc-900/60' : ''}`}>
            <p className={`font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 ${i === 1 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>{h.value}</p>
            <p className="mt-2 text-sm leading-snug text-zinc-600 dark:text-zinc-400">{h.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
