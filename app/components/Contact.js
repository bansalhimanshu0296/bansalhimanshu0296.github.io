import { EnvelopeIcon, PhoneIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { profile, socials } from '../../lib/content'
import { socialIcon } from './Icons'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />
          <p className="eyebrow">Contact</p>
          <h2 className="h2 max-w-xl">Have a role or a project in mind? Let&apos;s talk.</h2>
          <p className="mt-4 max-w-xl">The quickest way to reach me is email. I usually reply within a day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary"><EnvelopeIcon className="h-4 w-4" /> {profile.email}</a>
            <a href={`tel:${profile.phoneNumber.replace(/[^+\d]/g, '')}`} className="btn-ghost"><PhoneIcon className="h-4 w-4" /> {profile.phoneNumber}</a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost"><ArrowDownTrayIcon className="h-4 w-4" /> Resume</a>
          </div>
        </div>
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 pb-10 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <div className="flex gap-2">
            {socials.map((s) => {
              const Icon = socialIcon[s.title]
              return <a key={s.title} href={s.url} target="_blank" rel="noreferrer" aria-label={s.title} className="rounded-full p-2 hover:text-zinc-900 dark:hover:text-zinc-50">{Icon ? <Icon className="h-4 w-4" /> : s.title}</a>
            })}
          </div>
        </footer>
      </div>
    </section>
  )
}
