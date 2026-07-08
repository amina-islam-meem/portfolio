import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Education from './components/Education'
import CPJourney from './components/CPJourney'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
//import ScrollToTopButton from './components/ScrollToTopButton'
//import BackgroundEffects from './components/BackgroundEffects'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <CPJourney />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-slate-800/50 py-6 text-center text-slate-400">
        &copy; {new Date().getFullYear()} Amina Islam Meem. All rights reserved.
      </footer>

      
      {/* Additional Content */}
      <div className="pt-20 text-white text-center">
        
      </div>
    </main>
  )
}