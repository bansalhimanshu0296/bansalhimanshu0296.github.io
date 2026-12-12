import { ArrowUpRightIcon } from '@heroicons/react/20/solid'
import { projects } from '../../lib/content'

export default function Projects() {
  const featured = projects.filter((p) => p.group === 'featured')
  const coursework = projects.filter((p) => p.group === 'coursework')
  return (
    <section id="projects" className="section">
      <div className="container-page">
        <p className="eyebrow">Projects</p>
        <h2 className="h2">Things I&apos;ve built on my own time</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {featured.map((p) => (
            <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg dark:hover:border-zinc-700">
              <div className="aspect-[16/10] overflow-hidden bg-zinc-100 p-5 sm:p-6 dark:bg-zinc-800">
                <img src={p.image} alt="" className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="flex items-center gap-1 font-semibold text-zinc-900 dark:text-zinc-50">
                  {p.title}
                  <ArrowUpRightIcon className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-500" />
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => <span key={t} className="chip !py-0.5">{t}</span>)}
                </div>
              </div>
            </a>
          ))}
        </div>

        <h3 className="mt-14 font-semibold text-zinc-900 dark:text-zinc-50">Graduate coursework</h3>
        <p className="text-sm text-zinc-500">AI and machine learning assignments from my MS at Indiana University, written in Python.</p>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {coursework.map((p) => (
            <li key={p.title} className="border-b border-zinc-200 dark:border-zinc-800">
              <a href={p.link} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block text-sm font-medium text-zinc-900 group-hover:text-accent-600 dark:text-zinc-100 dark:group-hover:text-accent-400">{p.title}</span>
                  <span className="block text-xs leading-relaxed text-zinc-500">{p.summary}</span>
                </span>
                <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 group-hover:text-accent-500" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
