import { MapPinIcon, ArrowDownTrayIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { profile, socials } from '../../lib/content'
import { socialIcon } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="container-page pt-14 pb-16 sm:pt-24 sm:pb-20">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            {profile.currently.title} at {profile.currently.organization}
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Hi, I&apos;m {profile.name}.<br />
            <span className="text-zinc-500 dark:text-zinc-400">{profile.headline}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{profile.intro}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <MapPinIcon className="h-4 w-4" /> {profile.location}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary"><ArrowDownTrayIcon className="h-4 w-4" /> Resume</a>
            <a href="#contact" className="btn-ghost"><EnvelopeIcon className="h-4 w-4" /> Get in touch</a>
            <span className="flex items-center">
            {socials.map((s) => {
              const Icon = socialIcon[s.title]
              return (
                <a key={s.title} href={s.url} target="_blank" rel="noreferrer" aria-label={s.title} className="rounded-full p-2.5 text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50">
                  {Icon ? <Icon className="h-5 w-5" /> : s.title}
                </a>
              )
            })}
            </span>
          </div>
        </div>
        <div className="relative shrink-0 self-start md:self-auto">
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent-400/40 to-transparent blur-2xl" />
          <img src={profile.heroImage} alt={profile.name} className="relative h-36 w-36 rounded-full border-4 border-white object-cover shadow-xl sm:h-52 sm:w-52 dark:border-zinc-900" />
        </div>
      </div>
    </section>
  )
}
