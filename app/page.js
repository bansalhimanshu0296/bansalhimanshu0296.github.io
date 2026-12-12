import Sidebar from './components/Sidebar'
import Highlights from './components/Highlights'
import About from './components/About'
import CaseStudies from './components/CaseStudies'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'

// Split layout: the sidebar stays fixed on large screens while the right column scrolls.
export default function Home() {
  return (
    <div className="mx-auto max-w-screen-2xl lg:flex">
      <Sidebar />
      <main className="lg:w-[58%] lg:flex-1 lg:py-12 [&_.container-page]:max-w-3xl [&_.container-page]:lg:px-10">
        <Highlights />
        <About />
        <CaseStudies />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
