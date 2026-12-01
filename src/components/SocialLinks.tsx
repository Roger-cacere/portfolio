import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import useLanguage from '../hooks/useLanguage'

const socialLinks = [
  {
    name: 'GitHub',
    url: profile.github,
    icon: FaGithub
  },
  {
    name: 'LinkedIn',
    url: profile.linkedin,
    icon: FaLinkedin
  }
]

function SocialLinks() {
  const { t } = useLanguage()

  return (
    <div className="social-links">
      {socialLinks.map(link => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label={`${link.name} (${t.newTab})`}
        >
          <link.icon size={21} />
          <span>{link.name}</span>
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  )
}

export default SocialLinks