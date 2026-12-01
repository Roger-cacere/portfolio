import { ArrowRight, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import useLanguage from '../hooks/useLanguage'
import SocialLinks from './SocialLinks'

function Hero() {
  const { t } = useLanguage()

  return (
    <section id="inicio" className="hero container">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          {t.hero.available}
        </div>

        <p className="hero-intro">{t.hero.greeting}</p>

        <h1>{profile.name}<span>.</span></h1>

        <h2>{profile.role}</h2>

        <p className="hero-description">
          {t.hero.description}
        </p>

        <div className="hero-buttons">
          <a href="#proyectos" className="btn btn-primary">
            {t.hero.projects} <ArrowRight size={18} />
          </a>

          <a href="#contacto" className="btn btn-outline">
            <Mail size={18} /> {t.hero.contact}
          </a>
        </div>

        <SocialLinks />
      </div>

      <div className="code-window">
        <div className="window-header">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="file-name">developer.ts</span>
        </div>

        <pre>
          <code>
            <span className="syntax-keyword">const </span>
            <span className="syntax-variable">developer</span>
            {' = {\n'}
            {'  name: '}
            <span className="syntax-string">
              "{profile.name}"
            </span>
            {',\n  role: '}
            <span className="syntax-string">
              "{profile.role}"
            </span>
            {',\n  university: '}
            <span className="syntax-string">"UTN FRBA"</span>
            {',\n  location: '}
            <span className="syntax-string">"Argentina"</span>
            {',\n  interests: [\n    '}
            <span className="syntax-string">
              "Software Development"
            </span>
            {',\n    '}
            <span className="syntax-string">
              "Problem Solving"
            </span>
            {',\n    '}
            <span className="syntax-string">"Technology"</span>
            {'\n  ],\n  available: '}
            <span className="syntax-boolean">true</span>
            {'\n};'}
          </code>
        </pre>
      </div>
    </section>
  )
}

export default Hero