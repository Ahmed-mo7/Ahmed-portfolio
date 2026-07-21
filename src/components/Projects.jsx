function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="section-title">
        <p className="eyebrow">Featured Projects</p>
        <h2>Selected web projects I have built and improved.</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img className="project-image" src={project.image} alt={project.title} />
            <div className="project-badge">{project.type}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              Open Project →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
