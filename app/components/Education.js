import { education, formatMonth } from '../../lib/content'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-page">
        <p className="eyebrow">Education</p>
        <h2 className="h2">Degrees</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {education.map((e) => (
            <div key={e.organization} className="card flex gap-4 p-5">
              <img src={e.logo} alt="" className="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-1" />
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{e.level}, {e.major}</h3>
                <p className="text-sm">{e.organization}</p>
                <p className="mt-1 font-mono text-xs text-zinc-500">{formatMonth(e.start)} – {formatMonth(e.end)} · {e.city}, {e.country} · CGPA {e.cgpa}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
