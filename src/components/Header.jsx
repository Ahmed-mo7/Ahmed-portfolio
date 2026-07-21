function Header({ theme, toggleTheme }) {
  return (
    <header className="hero">
      <nav className="nav">
        <a href="#home" className="brand">
          Ahmed Mohamed Lotfy Abdelmaksoud Abdellah
        </a>
        <div className="nav-actions">
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
        </div>
      </nav>

      <section id="home" className="hero-content">
        <p className="eyebrow">Frontend Developer • UI/UX Enthusiast</p>
        <h1>Building modern web experiences with clean design and strong user focus.</h1>
        <p className="hero-description">
          I create responsive elegant, and user-friendly websites for startups,
          brands and personal projects
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View Projects
          </a>
          <a className="btn btn-secondary" href="#contact">
            Get in Touch
          </a>
        </div>
      </section>
    </header>
  )
}

export default Header
