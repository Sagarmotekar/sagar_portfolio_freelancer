import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechStrip from './components/TechStrip'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import MoreProjects from './components/MoreProjects'
import Process from './components/Process'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="bg-zinc-950 text-white">

      <Navbar />

      <main>
        <Hero />
        <TechStrip />
        <About/>
        <Services />
        <Projects />
        <MoreProjects />
        <Process/>
        <Experience/>
        <Contact />
<Footer />
      </main>

    </div>
  )
}

export default App