import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import LanguageProvider from './context/LanguageContext'
import useLanguage from './hooks/useLanguage'
import { profile } from './data/profile'
import './App.css'

const currentYear = new Date().getFullYear()

function AppContent() {
  const { t } = useLanguage()

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © {currentYear} {profile.name}. {t.footer}
        </p>
      </footer>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App