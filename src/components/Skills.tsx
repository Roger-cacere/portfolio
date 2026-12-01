import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiHaskell,
  SiReact,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiGit,
  SiGithub
} from 'react-icons/si'

import {
  Code2,
  Terminal,
  Boxes,
  Workflow,
  BrainCircuit
} from 'lucide-react'

import useLanguage from '../hooks/useLanguage'

function Skills() {
  const { t } = useLanguage()

  const skillGroups = [
    {
      title: t.skills.languages,
      skills: [
        { name: 'C', icon: SiC, color: '#A8B9CC' },
        { name: 'C++', icon: SiCplusplus, color: '#00599C' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
        { name: 'Haskell', icon: SiHaskell, color: '#8B5CF6' },
        { name: 'Prolog', icon: Code2, color: '#EF4444' }
      ]
    },
    {
      title: t.skills.web,
      skills: [
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS3', icon: SiCss, color: '#663399' },
        { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' }
      ]
    },
    {
      title: t.skills.tools,
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
        { name: 'VS Code', icon: Code2, color: '#007ACC' },
        { name: 'Terminal', icon: Terminal, color: '#22C55E' }
      ]
    },
    {
      title: t.skills.paradigms,
      skills: [
        {
          name: t.skills.oop,
          icon: Boxes,
          color: '#60A5FA'
        },
        {
          name: t.skills.functional,
          icon: Workflow,
          color: '#A78BFA'
        },
        {
          name: t.skills.logic,
          icon: BrainCircuit,
          color: '#F59E0B'
        }
      ]
    }
  ]

  return (
    <section id="tecnologias" className="section container">
      <p className="section-label">{t.skills.label}</p>

      <h2 className="section-title">{t.skills.title}</h2>

      <div className="skills-grid">
        {skillGroups.map(group => (
          <article key={group.title} className="skill-card">
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map(skill => (
                <span key={skill.name} className="skill-tag">
                  <skill.icon
                    size={20}
                    style={{ color: skill.color }}
                  />

                  {skill.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills