'use client'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { SunIcon, MoonIcon, ArrowDownTrayIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { profile, socials } from '../../lib/content'
import { socialIcon } from './Icons'

const links = [
  ['About', 'about'],
  ['Selected work', 'work'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

const subscribeTheme = (cb) => {
  const o = new MutationObserver(cb)
  o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')

export default function Sidebar() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false)
  const [active, setActive] = useState('about')

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }

  return (
    <aside className="flex flex-col justify-between px-6 pt-12 pb-10 sm:px-10 lg:sticky lg:top-0 lg:h-screen lg:w-[42%] lg:max-w-xl lg:py-20 lg:pl-16 xl:pl-24">
      <div>
        <div className="flex items-start justify-between">
          <img src={profile.heroImage} alt={profile.name} className="h-20 w-20 rounded-full object-cover ring-4 ring-accent-500/20" />
          <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
            {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">{profile.name}</h1>
        <p className="mt-2 text-lg font-medium text-zinc-800 dark:text-zinc-200">{profile.role}</p>
        <p className="mt-4 max-w-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.headline}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-zinc-500"><MapPinIcon className="h-4 w-4" />{profile.location}</p>

        <nav className="mt-14 hidden lg:block" aria-label="Sections">
          <ul className="space-y-1">
            {links.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="group flex items-center gap-4 py-2">
                  <span className={`h-px transition-all ${active === id ? 'w-16 bg-accent-500' : 'w-8 bg-zinc-400 group-hover:w-16 group-hover:bg-zinc-600 dark:bg-zinc-600 dark:group-hover:bg-zinc-300'}`} />
                  <span className={`font-mono text-xs uppercase tracking-widest transition ${active === id ? 'text-zinc-900 dark:text-zinc-50' : 'text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-50'}`}>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary"><ArrowDownTrayIcon className="h-4 w-4" /> Resume</a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full p-2.5 text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"><EnvelopeIcon className="h-5 w-5" /></a>
        {socials.map((s) => {
          const Icon = socialIcon[s.title]
          return <a key={s.title} href={s.url} target="_blank" rel="noreferrer" aria-label={s.title} className="rounded-full p-2.5 text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">{Icon && <Icon className="h-5 w-5" />}</a>
        })}
      </div>
    </aside>
  )
}
