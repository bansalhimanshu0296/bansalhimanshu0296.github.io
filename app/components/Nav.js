'use client'
import { useState, useSyncExternalStore } from 'react'

// Read the theme class and scroll position as external stores, so the
// header stays in sync without setting state inside an effect.
const subscribeTheme = (cb) => {
  const o = new MutationObserver(cb)
  o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => o.disconnect()
}
const isDark = () => document.documentElement.classList.contains('dark')
const subscribeScroll = (cb) => {
  window.addEventListener('scroll', cb, { passive: true })
  return () => window.removeEventListener('scroll', cb)
}
const isScrolled = () => window.scrollY > 8
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { profile } from '../../lib/content'

const links = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false)
  const scrolled = useSyncExternalStore(subscribeScroll, isScrolled, () => false)
  const [open, setOpen] = useState(false)

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
  }

  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled ? 'border-b border-zinc-200/80 bg-zinc-50/80 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/80' : 'border-b border-transparent'}`}>
      <nav className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          himanshu<span className="text-accent-500">.</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="rounded-full p-2 text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
            {dark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary hidden !px-4 !py-2 sm:inline-flex">
            <ArrowDownTrayIcon className="h-4 w-4" /> Resume
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="rounded-full p-2 text-zinc-600 md:hidden dark:text-zinc-400">
            {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-page flex flex-col gap-1 pb-4 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800">{label}</a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-lg px-2 py-2 text-sm font-medium text-accent-600 dark:text-accent-400">Download resume</a>
        </div>
      )}
    </header>
  )
}
