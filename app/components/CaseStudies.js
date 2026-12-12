import { ArrowRightIcon } from '@heroicons/react/20/solid'
import { caseStudies, iconFor, iconClass } from '../../lib/content'

export default function CaseStudies() {
  return (
    <section id="work" className="section">
      <div className="container-page">
        <p className="eyebrow">Selected work</p>
        <h2 className="h2">Two systems I designed end to end</h2>
        <div className="mt-10 space-y-8">
          {caseStudies.map((c) => (
            <article key={c.slug} className="card overflow-hidden">
              <div className="border-b border-zinc-200 p-6 sm:p-8 dark:border-zinc-800">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">{c.kicker}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50">{c.title}</h3>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Client: {c.client} · My role: {c.role}</p>
                <p className="mt-5 max-w-3xl leading-relaxed">{c.problem}</p>
                <div className="mt-6 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                  {c.flow.map((step, i) => (
                    <span key={step} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                      <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200">{step}</span>
                      {i < c.flow.length - 1 && <ArrowRightIcon className="ml-4 h-4 w-4 rotate-90 text-accent-500 sm:ml-0 sm:rotate-0" />}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-zinc-500">{c.flowNote}</p>
              </div>
              <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_14rem]">
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">What I did</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                    {c.did.map((d) => <li key={d} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />{d}</li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.stack.map((t) => (
                      <span key={t} className="chip">{iconFor(t) && <img src={iconFor(t)} alt="" className={`h-3.5 w-3.5 object-contain ${iconClass(t)}`} />}{t}</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {c.results.map((r) => (
                    <div key={r.label} className="rounded-xl bg-accent-50 p-4 dark:bg-accent-400/10">
                      <p className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{r.value}</p>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
