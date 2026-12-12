'use client'
import { useState, useSyncExternalStore } from 'react'
import { profile, socials, experience, caseStudies, projects, skills, education, highlights, formatMonth } from '../../lib/content'

const subscribeTheme = (cb) => {
  const o = new MutationObserver(cb)
  o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false)
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }
  return <button onClick={toggle} className="hover:text-zinc-900 dark:hover:text-zinc-50">{dark ? 'Light' : 'Dark'}</button>
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="mt-20">
      <h2 className="flex items-center gap-4 font-serif text-2xl italic text-zinc-900 dark:text-zinc-50">
        {title}
        <span className="h-px flex-1 bg-zinc-300 dark:bg-zinc-700" />
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Job({ job }) {
  const [open, setOpen] = useState(false)
  const shown = open ? job.points : job.points.slice(0, 2)
  return (
    <article className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8">
      <p className="pt-1 font-mono text-xs text-zinc-500">{formatMonth(job.start)} – {formatMonth(job.end)}</p>
      <div>
        <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">{job.organization}</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{job.jobTitle} · {job.location}</p>
        <ul className="mt-3 space-y-2 leading-relaxed">
          {shown.map((p) => <li key={p}>{p}</li>)}
        </ul>
        {job.points.length > 2 && (
          <button onClick={() => setOpen(!open)} className="mt-2 text-sm text-accent-700 underline decoration-accent-300 underline-offset-4 hover:decoration-accent-600 dark:text-accent-300">
            {open ? 'Less' : `${job.points.length - 2} more`}
          </button>
        )}
        <p className="mt-3 font-mono text-xs text-zinc-500">{job.technologies.join(' · ')}</p>
      </div>
    </article>
  )
}

export default function Editorial() {
  const levels = ['Core', 'Proficient', 'Familiar']
  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-10 text-[17px] text-zinc-700 dark:text-zinc-300">
      <nav className="flex flex-wrap justify-between gap-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
        <div className="flex flex-wrap gap-5">
          <a href="#work" className="hover:text-zinc-900 dark:hover:text-zinc-50">Work</a>
          <a href="#experience" className="hover:text-zinc-900 dark:hover:text-zinc-50">Experience</a>
          <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-50">Projects</a>
          <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-50">Contact</a>
        </div>
        <ThemeToggle />
      </nav>

      <header className="mt-20 text-center">
        <img src={profile.heroImage} alt={profile.name} className="mx-auto h-24 w-24 rounded-full object-cover grayscale-[30%]" />
        <h1 className="mt-6 font-serif text-6xl tracking-tight text-zinc-900 dark:text-zinc-50">{profile.name}</h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">{profile.role} · {profile.location.split(', ').slice(0, 2).join(', ')}</p>
        <div className="mt-5 flex justify-center gap-5 text-sm">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="text-accent-700 underline decoration-accent-300 underline-offset-4 dark:text-accent-300">Resume</a>
          {socials.map((s) => <a key={s.title} href={s.url} target="_blank" rel="noreferrer" className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:decoration-zinc-600">{s.title}</a>)}
          <a href={`mailto:${profile.email}`} className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-600 dark:decoration-zinc-600">Email</a>
        </div>
      </header>

      <p className="mt-16 font-serif text-3xl leading-snug text-zinc-900 dark:text-zinc-50">{profile.headline}</p>
      <div className="mt-6 space-y-4 leading-relaxed">
        {profile.about.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-y-6 border-y border-zinc-300 py-8 sm:grid-cols-3 dark:border-zinc-700">
        {highlights.map((h) => (
          <div key={h.label} className="pr-4">
            <dt className="font-serif text-3xl text-zinc-900 dark:text-zinc-50">{h.value}</dt>
            <dd className="mt-1 text-xs leading-snug text-zinc-500">{h.label}</dd>
          </div>
        ))}
      </dl>

      <Section id="work" title="Selected work">
        <div className="space-y-14">
          {caseStudies.map((c, i) => (
            <article key={c.slug}>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">No. {i + 1} · {c.kicker}</p>
              <h3 className="mt-2 font-serif text-2xl leading-snug text-zinc-900 dark:text-zinc-50">{c.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{c.client} · {c.role}</p>
              <p className="mt-4 leading-relaxed">{c.problem}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-zinc-400">
                {c.did.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="mt-5 border-l-2 border-accent-500 pl-4 font-serif text-lg italic text-zinc-900 dark:text-zinc-50">
                {c.results.map((r) => `${r.value} ${r.label}`).join('; ')}.
              </p>
              <p className="mt-3 font-mono text-xs text-zinc-500">{c.stack.join(' · ')}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-12">
          {experience.map((job) => <Job key={`${job.organization}-${job.jobTitle}`} job={job} />)}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="space-y-4">
          {levels.map((l) => (
            <div key={l} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <dt className="font-mono text-xs uppercase tracking-widest text-zinc-500 sm:pt-1">{l}</dt>
              <dd className="leading-relaxed">{skills.filter((s) => s.level === l).map((s) => s.title).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {projects.map((p) => (
            <li key={p.title} className="py-4">
              <a href={p.link} target="_blank" rel="noreferrer" className="group block">
                <span className="font-serif text-lg text-zinc-900 group-hover:text-accent-700 dark:text-zinc-50 dark:group-hover:text-accent-300">{p.title} ↗</span>
                {p.group === 'coursework' && <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">Coursework</span>}
                <span className="mt-1 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <div className="space-y-6">
          {education.map((e) => (
            <div key={e.organization} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className="pt-1 font-mono text-xs text-zinc-500">{formatMonth(e.start)} – {formatMonth(e.end)}</p>
              <div>
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">{e.organization}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{e.level}, {e.major} · CGPA {e.cgpa}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <p className="font-serif text-3xl leading-snug text-zinc-900 dark:text-zinc-50">
          Have a role or a project in mind?{' '}
          <a href={`mailto:${profile.email}`} className="italic text-accent-700 underline decoration-accent-300 underline-offset-8 dark:text-accent-300">Write to me.</a>
        </p>
        <p className="mt-4 text-sm text-zinc-500">{profile.email} · {profile.phoneNumber}</p>
      </Section>

      <footer className="mt-24 text-center font-mono text-xs text-zinc-400">© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  )
}
