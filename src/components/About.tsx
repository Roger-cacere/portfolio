import useLanguage from '../hooks/useLanguage'

function About() {
  const { t } = useLanguage()

  return (
    <section id="sobre-mi" className="section container">
      <p className="section-label">{t.about.label}</p>

      <h2 className="section-title">{t.about.title}</h2>

      <div className="about-card">
        <p>{t.about.paragraph1}</p>
        <p>{t.about.paragraph2}</p>
        <p>{t.about.paragraph3}</p>

        <div className="about-details">
          <div>
            <h3>UTN FRBA</h3>
            <span>{t.about.education}</span>
          </div>

          <div>
            <h3>Buenos Aires</h3>
            <span>Argentina</span>
          </div>

          <div>
            <h3>IT Trainee / Junior</h3>
            <span>{t.about.objective}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About