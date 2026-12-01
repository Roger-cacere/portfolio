import { useState } from 'react'
import { Moon, Sun, Menu, X, Languages } from 'lucide-react'
import useTheme from '../hooks/useTheme'
import useLanguage from '../hooks/useLanguage'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()

  const navLinks = [
    { label: t.nav.home, href: '#inicio' },
    { label: t.nav.about, href: '#sobre-mi' },
    { label: t.nav.skills, href: '#tecnologias' },
    { label: t.nav.projects, href: '#proyectos' },
    { label: t.nav.contact, href: '#contacto' }
  ]

  return (
    <header className="navbar">
      <div className="container nav-content">
        <a
          href="#inicio"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          RC<span>.dev</span>
        </a>

        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label={
            language === 'es'
              ? 'Navegación principal'
              : 'Main navigation'
          }
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-button language-button"
            onClick={toggleLanguage}
            aria-label={
              language === 'es'
                ? 'Switch to English'
                : 'Cambiar a español'
            }
          >
            <Languages size={18} />
            <span>{language.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? t.nav.lightTheme
                : t.nav.darkTheme
            }
          >
            {theme === 'dark'
              ? <Sun size={20} />
              : <Moon size={20} />}
          </button>

          <button
            type="button"
            className="icon-button mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? t.nav.closeMenu : t.nav.openMenu
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen
              ? <X size={24} />
              : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar