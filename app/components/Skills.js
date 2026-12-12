import { skills, iconFor, iconClass } from '../../lib/content'

const LEVELS = [
  ['Core', 'What I use every day'],
  ['Proficient', 'Used in production work'],
  ['Familiar', 'Used in projects and earlier roles'],
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <p className="eyebrow">Skills</p>
        <h2 className="h2">Tools I work with</h2>
        <div className="mt-10 space-y-8">
          {LEVELS.map(([level, note]) => (
            <div key={level} className="grid gap-4 md:grid-cols-[12rem_1fr]">
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{level}</h3>
                <p className="text-xs text-zinc-500">{note}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.filter((s) => s.level === level).map((s) => (
                  <span key={s.title} className={`chip ${level === 'Core' ? '!px-3 !py-1.5 !text-sm' : ''}`}>
                    {iconFor(s.title) && <img src={iconFor(s.title)} alt="" className={`${level === 'Core' ? 'h-5 w-5' : 'h-4 w-4'} object-contain ${iconClass(s.title)}`} />}
                    {s.title}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
