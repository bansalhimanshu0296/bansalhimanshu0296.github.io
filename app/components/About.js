import { profile } from '../../lib/content'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-page grid gap-12 xl:grid-cols-[1fr_16rem]">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="h2">A little background</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed">
            {profile.about.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
        <aside className="card h-fit p-6">
          <img src={profile.profilePic} alt="" className="mb-5 aspect-[4/3] w-full rounded-xl object-cover" />
          <p className="eyebrow">Now</p>
          <ul className="mt-4 space-y-3 text-sm">
            {profile.now.map((item) => (
              <li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
