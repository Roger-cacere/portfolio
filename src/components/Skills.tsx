import {
  SiC,
  SiCplusplus,
  SiCss,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHaskell,
  SiHtml5,
  SiJavascript,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
  SiVercel,
  SiVite,
  SiMongodb,
  SiNextdotjs,
} from 'react-icons/si'
import { BrainCircuit, Code2, CreditCard, Database, Server } from 'lucide-react'
import useLanguage from '../hooks/useLanguage'

function Skills() {
  const { language, t } = useLanguage()
  const en = language === 'en'

  const skillGroups = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'JavaScript', icon: SiJavascript, color: '#D4A800' },
        { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', icon: SiCss, color: '#8B5CF6' },
      ],
    },
    {
      title: en ? 'Backend and databases' : 'Backend y bases de datos',
      skills: [
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#4C86BA' },
        { name: 'SQLAlchemy', icon: Database, color: '#EF5350' },
        { name: 'MongoDB', icon: SiMongodb, color: '#13AA52' },
        { name: 'Mongoose', icon: Database, color: '#E05C5C' },
      ],
    },
    {
      title: en ? 'Tools and deployment' : 'Herramientas y despliegue',
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
        { name: 'Vite', icon: SiVite, color: '#8B5CF6' },
        { name: 'Vercel', icon: SiVercel, color: 'currentColor' },
        { name: 'Render', icon: Server, color: 'var(--primary)' },
        { name: 'Mercado Pago', icon: CreditCard, color: '#009EE3' },
      ],
    },
    {
      title: en ? 'Academic foundations' : 'Formación',
      skills: [
        { name: 'C', icon: SiC, color: '#7186A2' },
        { name: 'C++', icon: SiCplusplus, color: '#3976AD' },
        { name: 'Haskell', icon: SiHaskell, color: '#8B5CF6' },
        { name: 'Prolog', icon: Code2, color: '#EF4444' },
        { name: t.skills.oop, icon: BrainCircuit, color: 'var(--primary)' },
        { name: t.skills.functional, icon: BrainCircuit, color: 'var(--primary)' },
        { name: t.skills.logic, icon: BrainCircuit, color: 'var(--primary)' },
      ],
    },
  ]

  return (
    <section id="tecnologias" className="section container">
      <p className="section-label">{t.skills.label}</p>
      <h2 className="section-title">{t.skills.title}</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="skill-card">
            <h3>{group.title}</h3>

            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-tag">
                  <skill.icon size={18} color={skill.color} aria-hidden="true" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills