import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import useLanguage from '../hooks/useLanguage'
import SocialLinks from './SocialLinks'

function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contacto" className="section container">
      <p className="section-label">{t.contact.label}</p>

      <div className="contact-card">
        <div className="contact-icon">
          <Mail size={30} />
        </div>

        <h2>{t.contact.title}</h2>

        <p>{t.contact.description}</p>

        <a
          href={`mailto:${profile.email}`}
          className="btn btn-primary"
        >
          <Mail size={19} />
          {t.contact.email}
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="contact-email"
        >
          {profile.email}
        </a>

        <SocialLinks />
      </div>
    </section>
  )
}

export default Contact