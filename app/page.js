import Nav from './components/Nav'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import About from './components/About'
import CaseStudies from './components/CaseStudies'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <About />
        <CaseStudies />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  )
}
