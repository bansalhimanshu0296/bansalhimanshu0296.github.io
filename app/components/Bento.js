'use client'
import { useState, useSyncExternalStore } from 'react'
import { SunIcon, MoonIcon, ArrowDownTrayIcon, EnvelopeIcon, MapPinIcon, ArrowUpRightIcon, PhoneIcon } from '@heroicons/react/24/outline'
import { profile, socials, experience, caseStudies, projects, skills, education, highlights, formatMonth, iconFor, iconClass } from '../../lib/content'
import { socialIcon } from './Icons'

const subscribeTheme = (cb) => {
  const o = new MutationObserver(cb)
  o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')

// One tile in the grid. `className` sets its column/row span.
function Tile({ className = '', children, accent = false }) {
  return (
    <div className={`rounded-3xl border p-6 ${accent ? 'border-accent-500/30 bg-accent-600 text-white dark:bg-accent-600/90' : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900'} ${className}`}>
      {children}
    </div>
  )
}
const Label = ({ children, light }) => <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${light ? 'text-white/70' : 'text-zinc-500'}`}>{children}</p>

function CaseTile({ c, className }) {
  const [open, setOpen] = useState(false)
  return (
    <Tile className={className}>
      <Label>{c.kicker}</Label>
      <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-50">{c.title}</h3>
      <p className="mt-3 text-sm leading-relaxed">{c.problem}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {c.results.map((r) => (
          <div key={r.label} className="rounded-2xl bg-zinc-100 px-4 py-3 dark:bg-zinc-800">
            <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{r.value}</p>
            <p className="text-xs text-zinc-500">{r.label}</p>
          </div>
        ))}
      </div>
      {open && (
        <ul className="mt-5 space-y-2 text-sm leading-relaxed">
          {c.did.map((d) => <li key={d} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500" />{d}</li>)}
        </ul>
      )}
      <button onClick={() => setOpen(!open)} className="mt-5 text-sm font-medium text-accent-600 hover:text-accent-500 dark:text-accent-400">
        {open ? 'Show less' : 'What I did →'}
      </button>
    </Tile>
  )
}

export default function Bento() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false)
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }
  const core = skills.filter((s) => s.level === 'Core')
  const proficient = skills.filter((s) => s.level === 'Proficient')
  const featured = projects.filter((p) => p.group === 'featured')
  const stats = highlights.slice(1, 5)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Photo */}
        <Tile className="relative overflow-hidden !p-0 sm:row-span-2">
          <img src={profile.heroImage} alt={profile.name} className="h-full min-h-[18rem] w-full object-cover" />
          <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="absolute right-3 top-3 rounded-full bg-white/80 p-2 text-zinc-800 backdrop-blur hover:bg-white dark:bg-zinc-900/80 dark:text-zinc-100">
            {dark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </button>
        </Tile>

        {/* Intro */}
        <Tile className="flex flex-col justify-between sm:row-span-2 lg:col-span-2">
          <div>
            <Label>{profile.role}</Label>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
              Hi, I&apos;m {profile.name}. <span className="text-zinc-500 dark:text-zinc-400">{profile.headline}</span>
            </h1>
            <p className="mt-4 leading-relaxed">{profile.intro}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary"><ArrowDownTrayIcon className="h-4 w-4" /> Resume</a>
            <a href={`mailto:${profile.email}`} className="btn-ghost"><EnvelopeIcon className="h-4 w-4" /> Email me</a>
            {socials.map((s) => {
              const Icon = socialIcon[s.title]
              return <a key={s.title} href={s.url} target="_blank" rel="noreferrer" aria-label={s.title} className="rounded-full p-2.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">{Icon && <Icon className="h-5 w-5" />}</a>
            })}
          </div>
        </Tile>

        {/* Headline stat */}
        <Tile accent className="flex flex-col justify-end sm:row-span-2">
          <Label light>Biggest system</Label>
          <p className="mt-auto pt-10 text-5xl font-semibold tracking-tight">{highlights[1].value}</p>
          <p className="mt-2 text-sm text-white/80">{highlights[1].label}</p>
        </Tile>

        {/* Now */}
        <Tile className="sm:row-span-2">
          <Label>Now</Label>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            {profile.now.map((n) => <li key={n} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />{n}</li>)}
          </ul>
          <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-zinc-500"><MapPinIcon className="h-4 w-4" />{profile.location}</p>
        </Tile>

        {/* Case study 1 */}
        <CaseTile c={caseStudies[0]} className="sm:row-span-2 lg:col-span-2" />

        {/* Small stats */}
        {stats.slice(1, 3).map((h) => (
          <Tile key={h.label}>
            <p className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{h.value}</p>
            <p className="mt-1 text-sm text-zinc-500">{h.label}</p>
          </Tile>
        ))}

        {/* Case study 2 */}
        <CaseTile c={caseStudies[1]} className="lg:col-span-2" />

        {/* Stack */}
        <Tile className="lg:col-span-2">
          <Label>Stack</Label>
          <div className="mt-4 flex flex-wrap gap-2">
            {core.map((s) => (
              <span key={s.title} className="chip !px-3 !py-1.5 !text-sm">{iconFor(s.title) && <img src={iconFor(s.title)} alt="" className={`h-5 w-5 object-contain ${iconClass(s.title)}`} />}{s.title}</span>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-500">Also: {proficient.map((s) => s.title).join(', ')}.</p>
        </Tile>

        {/* Experience */}
        <Tile className="sm:col-span-2 lg:row-span-2">
          <Label>Experience</Label>
          <ol className="mt-4 space-y-4">
            {experience.map((j) => (
              <li key={`${j.organization}-${j.jobTitle}`} className="flex items-start gap-3">
                <img src={j.logo} alt="" className="mt-0.5 h-9 w-9 shrink-0 rounded-full bg-white object-contain" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">{j.organization}</p>
                    <p className="font-mono text-[11px] text-zinc-500">{formatMonth(j.start)} – {formatMonth(j.end)}</p>
                  </div>
                  <p className="text-sm text-zinc-500">{j.jobTitle}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-medium text-accent-600 hover:text-accent-500 dark:text-accent-400">Full details in my resume →</a>
        </Tile>

        {/* Featured projects */}
        {featured.slice(0, 4).map((p) => (
          <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="group block rounded-3xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <div className="aspect-[16/10] rounded-2xl bg-zinc-100 p-3 dark:bg-zinc-800">
              <img src={p.image} alt="" className="h-full w-full object-contain" />
            </div>
            <p className="mt-3 flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-50">{p.title}<ArrowUpRightIcon className="h-4 w-4 text-zinc-400 group-hover:text-accent-500" /></p>
            <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{p.summary}</p>
          </a>
        ))}

        {/* Education */}
        <Tile className="sm:col-span-2">
          <Label>Education</Label>
          <div className="mt-4 space-y-3">
            {education.map((e) => (
              <div key={e.organization} className="flex items-center gap-3">
                <img src={e.logo} alt="" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{e.level}, {e.major}</p>
                  <p className="text-xs text-zinc-500">{e.organization} · {formatMonth(e.end)}</p>
                </div>
              </div>
            ))}
          </div>
        </Tile>

        {/* Contact */}
        <Tile accent className="sm:col-span-2">
          <Label light>Contact</Label>
          <p className="mt-3 text-2xl font-semibold leading-snug">Have a role or a project in mind? Let&apos;s talk.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-accent-700 hover:bg-zinc-100"><EnvelopeIcon className="h-4 w-4" />{profile.email}</a>
            <a href={`tel:${profile.phoneNumber.replace(/[^+\d]/g, '')}`} className="btn border border-white/40 text-white hover:border-white"><PhoneIcon className="h-4 w-4" />{profile.phoneNumber}</a>
          </div>
        </Tile>
      </div>

      <p className="mt-8 text-center font-mono text-xs text-zinc-400">© {new Date().getFullYear()} {profile.name} · {highlights[0].value} {highlights[0].label}</p>
    </div>
  )
}
