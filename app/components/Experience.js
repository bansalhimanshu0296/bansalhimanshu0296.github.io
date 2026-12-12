'use client'
import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { experience, formatMonth } from '../../lib/content'

const VISIBLE = 4

function Role({ job, first }) {
  const [open, setOpen] = useState(false)
  const points = open ? job.points : job.points.slice(0, VISIBLE)
  const hidden = job.points.length - VISIBLE
  return (
    <li className="relative pl-8 sm:pl-10">
      <span className={`absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 ${first ? 'border-accent-500 bg-accent-500' : 'border-zinc-300 bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-950'}`} />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
          {job.jobTitle} <span className="font-normal text-zinc-500 dark:text-zinc-400">· {job.organization}</span>
        </h3>
        <p className="shrink-0 font-mono text-xs text-zinc-500">{formatMonth(job.start)} – {formatMonth(job.end)}</p>
      </div>
      <p className="mt-0.5 text-xs text-zinc-500">{job.location}</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        {points.map((pt) => <li key={pt} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />{pt}</li>)}
      </ul>
      {hidden > 0 && (
        <button onClick={() => setOpen(!open)} className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent-700 hover:text-accent-600 dark:text-accent-400 dark:hover:text-accent-300">
          {open ? 'Show less' : `Show ${hidden} more`}
          <ChevronDownIcon className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {job.technologies.map((t) => <span key={t} className="chip !py-0.5">{t}</span>)}
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <p className="eyebrow">Experience</p>
        <h2 className="h2">Where I&apos;ve worked</h2>
        <ol className="relative mt-10 space-y-10 before:absolute before:left-[5px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
          {experience.map((job, i) => <Role key={`${job.organization}-${job.jobTitle}`} job={job} first={i === 0} />)}
        </ol>
      </div>
    </section>
  )
}
