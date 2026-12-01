import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { ExternalLink, Code2 } from 'lucide-react'
import { projects } from '../data/project'
import useLanguage from '../hooks/useLanguage'

function Projects() {
  const { language, t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    {
      id: 'all',
      label: t.projects.all
    },
    ...Array.from(
      new Map(
        projects.map(project => [
          project.category.es,
          {
            id: project.category.es,
            label: project.category[language]
          }
        ])
      ).values()
    )
  ]

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter(
          project => project.category.es === activeCategory
        )

  return (
    <section id="proyectos" className="section container">
      <p className="section-label">{t.projects.label}</p>

      <h2 className="section-title">{t.projects.title}</h2>

      {projects.length === 0 ? (
        <div className="projects-empty">
          <Code2 size={45} />

          <h3>{t.projects.emptyTitle}</h3>

          <p>{t.projects.emptyDescription}</p>
        </div>
      ) : (
        <>
          <div className="project-filters">
            {categories.map(category => (
              <button
                type="button"
                key={category.id}
                className={`filter-button ${
                  activeCategory === category.id ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map(project => (
              <article key={project.id} className="project-card">
                <div className="project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title[language]}
                      loading="lazy"
                    />
                  ) : (
                    <Code2 size={65} />
                  )}
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category[language]}
                  </span>

                  <h3>{project.title[language]}</h3>
                  <p>{project.description[language]}</p>

                  <div className="project-technologies">
                    {project.technologies.map(technology => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {(project.github || project.demo) && (
                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaGithub size={18} />
                          {t.projects.sourceCode}
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <ExternalLink size={18} />
                          {t.projects.demo}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Projects