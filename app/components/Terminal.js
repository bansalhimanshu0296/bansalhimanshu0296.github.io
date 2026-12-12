'use client'
import { useEffect, useState } from 'react'
import { profile, socials, experience, caseStudies, projects, skills, education, highlights, formatMonth } from '../../lib/content'

// Always-dark terminal look. Colors are fixed here rather than following the light/dark toggle.
const PROMPT = 'himanshu@portfolio'

function Prompt({ cmd, id }) {
  return (
    <p id={id} className="scroll-mt-20 pt-10 first:pt-0">
      <span className="text-emerald-400">{PROMPT}</span>
      <span className="text-zinc-500">:</span>
      <span className="text-sky-400">~</span>
      <span className="text-zinc-500">$ </span>
      <span className="text-zinc-100">{cmd}</span>
    </p>
  )
}

// Types the first command out once, then shows the cursor blinking.
function Typed({ text }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (n >= text.length) return
    const t = setTimeout(() => setN(n + 1), 55)
    return () => clearTimeout(t)
  }, [n, text])
  return (
    <span className="text-zinc-100">
      {text.slice(0, n)}
      <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-zinc-300" />
    </span>
  )
}

const Key = ({ children }) => <span className="text-sky-300">{children}</span>
const Str = ({ children }) => <span className="text-amber-200">&quot;{children}&quot;</span>
const Dim = ({ children }) => <span className="text-zinc-500">{children}</span>

function Job({ job }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="mt-5">
      <p className="whitespace-pre-wrap">
        <span className="text-zinc-500">{formatMonth(job.start).padEnd(8)} – {formatMonth(job.end).padEnd(8)}</span>{'  '}
        <span className="font-semibold text-zinc-50">{job.organization}</span>
      </p>
      <p className="pl-0 sm:pl-[21ch]"><span className="text-accent-300">{job.jobTitle}</span> <Dim>· {job.location}</Dim></p>
      <ul className="mt-1 sm:pl-[21ch]">
        {(open ? job.points : job.points.slice(0, 2)).map((p) => <li key={p} className="flex gap-2"><Dim>›</Dim><span>{p}</span></li>)}
      </ul>
      {job.points.length > 2 && (
        <button onClick={() => setOpen(!open)} className="mt-1 text-emerald-400 hover:underline sm:ml-[21ch]">
          {open ? '[-] less' : `[+] ${job.points.length - 2} more`}
        </button>
      )}
    </li>
  )
}

export default function Terminal() {
  const cmds = [
    ['about', 'cat about.md'],
    ['work', 'ls work/'],
    ['experience', 'cat experience.log'],
    ['skills', 'cat stack.json'],
    ['projects', 'ls projects/'],
    ['contact', './contact.sh'],
  ]
  const levels = ['Core', 'Proficient', 'Familiar']

  return (
    <div className="min-h-screen bg-[#07080b] px-3 py-6 font-mono text-[13px] leading-relaxed text-zinc-300 sm:px-6 sm:py-10 sm:text-sm">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-zinc-800 bg-[#0d0f14] shadow-2xl shadow-accent-900/20">
        {/* Window chrome + command bar (acts as navigation) */}
        <div className="sticky top-0 z-10 border-b border-zinc-800 bg-[#11131a]/95 backdrop-blur">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate text-xs text-zinc-500">{PROMPT}: ~ — zsh</span>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="ml-auto rounded border border-accent-500/50 px-2 py-0.5 text-xs text-accent-300 hover:bg-accent-500/10">resume.pdf</a>
          </div>
          <nav className="flex gap-4 overflow-x-auto px-4 pb-2 text-xs text-zinc-500">
            {cmds.map(([id]) => <a key={id} href={`#${id}`} className="shrink-0 hover:text-emerald-400">./{id}</a>)}
          </nav>
        </div>

        <div className="p-5 sm:p-8">
          {/* whoami */}
          <p>
            <span className="text-emerald-400">{PROMPT}</span><span className="text-zinc-500">:</span><span className="text-sky-400">~</span><span className="text-zinc-500">$ </span>
            <Typed text="whoami" />
          </p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
            <img src={profile.heroImage} alt={profile.name} className="h-24 w-24 rounded-lg object-cover grayscale-[20%] ring-1 ring-zinc-700" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">{profile.name}</h1>
              <p className="text-accent-300">{profile.role}</p>
              <p className="mt-1 text-zinc-400">{profile.headline}</p>
              <p className="mt-1 text-zinc-500"># {profile.location}</p>
            </div>
          </div>

          <Prompt id="about" cmd="cat about.md" />
          <div className="mt-2 max-w-3xl space-y-3 font-sans text-[15px] leading-relaxed text-zinc-300">
            {profile.about.slice(0, 3).map((p) => <p key={p}>{p}</p>)}
          </div>

          <Prompt cmd="cat stats.txt" />
          <div className="mt-2 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {highlights.map((h) => (
              <p key={h.label}><span className="inline-block min-w-[11ch] font-semibold text-emerald-300">{h.value}</span><Dim>{h.label}</Dim></p>
            ))}
          </div>

          <Prompt id="work" cmd="ls work/ && cat work/*/README.md" />
          <p className="mt-2"><span className="text-sky-400">{caseStudies.map((c) => `${c.slug}/`).join('  ')}</span></p>
          {caseStudies.map((c) => (
            <div key={c.slug} className="mt-5 rounded-lg border border-zinc-800 p-4 sm:p-5">
              <p className="text-zinc-500"># {c.kicker}</p>
              <p className="mt-1 text-base font-semibold text-zinc-50"># {c.title}</p>
              <p className="mt-2 font-sans text-[15px] leading-relaxed">{c.problem}</p>
              <p className="mt-3 text-emerald-400">{c.flow.join('  →  ')}</p>
              <ul className="mt-3">
                {c.did.map((d) => <li key={d} className="flex gap-2"><Dim>-</Dim><span>{d}</span></li>)}
              </ul>
              <p className="mt-3">
                {c.results.map((r) => <span key={r.label} className="mr-5 inline-block"><span className="text-emerald-300">✓ {r.value}</span> <Dim>{r.label}</Dim></span>)}
              </p>
              <p className="mt-2 text-zinc-500">stack: {c.stack.join(', ')}</p>
            </div>
          ))}

          <Prompt id="experience" cmd="cat experience.log" />
          <ul>{experience.map((j) => <Job key={`${j.organization}-${j.jobTitle}`} job={j} />)}</ul>

          <Prompt id="skills" cmd="cat stack.json" />
          <pre className="mt-2 whitespace-pre-wrap">
            {'{\n'}
            {levels.map((l, i) => (
              <span key={l}>
                {'  '}<Key>&quot;{l.toLowerCase()}&quot;</Key>: [
                {skills.filter((s) => s.level === l).map((s, j, arr) => <span key={s.title}><Str>{s.title}</Str>{j < arr.length - 1 ? ', ' : ''}</span>)}
                ]{i < levels.length - 1 ? ',' : ''}{'\n'}
              </span>
            ))}
            {'}'}
          </pre>

          <Prompt id="projects" cmd="ls -l projects/" />
          <ul className="mt-2">
            {projects.map((p) => (
              <li key={p.title} className="grid gap-x-4 py-1 sm:grid-cols-[14rem_1fr]">
                <a href={p.link} target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">{p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/</a>
                <span className="text-zinc-400">{p.summary}{p.group === 'coursework' && <Dim> [coursework]</Dim>}</span>
              </li>
            ))}
          </ul>

          <Prompt cmd="cat education.txt" />
          {education.map((e) => (
            <p key={e.organization} className="mt-1 whitespace-pre-wrap"><Dim>{formatMonth(e.end)}</Dim>  <span className="text-zinc-50">{e.level}, {e.major}</span> <Dim>— {e.organization} (CGPA {e.cgpa})</Dim></p>
          ))}

          <Prompt id="contact" cmd="./contact.sh" />
          <div className="mt-2 space-y-1 whitespace-pre-wrap">
            <p><Dim>email   </Dim><a href={`mailto:${profile.email}`} className="text-accent-300 hover:underline">{profile.email}</a></p>
            <p><Dim>phone   </Dim><a href={`tel:${profile.phoneNumber.replace(/[^+\d]/g, '')}`} className="text-accent-300 hover:underline">{profile.phoneNumber}</a></p>
            {socials.map((s) => <p key={s.title}><Dim>{s.title.toLowerCase().padEnd(8)}</Dim><a href={s.url} target="_blank" rel="noreferrer" className="text-accent-300 hover:underline">{s.url.replace('https://', '')}</a></p>)}
            <p><Dim>resume  </Dim><a href={profile.resume} target="_blank" rel="noreferrer" className="text-accent-300 hover:underline">{profile.resume.slice(1)}</a></p>
          </div>

          <p className="mt-10">
            <span className="text-emerald-400">{PROMPT}</span><span className="text-zinc-500">:</span><span className="text-sky-400">~</span><span className="text-zinc-500">$ </span>
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-zinc-300" />
          </p>
        </div>
      </div>
    </div>
  )
}
