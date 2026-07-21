function About({ profilePhoto }) {
  return (
    <section id="about" className="section about-section">
      <div className="section-title">
        <p className="eyebrow">About Me</p>
        <h2>React Front-end developer with strong UI/UX touch.</h2>
      </div>
      <div className="about-card about-grid">
        <div className="about-copy">
          <p>
            I build modern React interfaces with a focus on usability, clean
            interactions, and responsive design. Every page I craft includes
            thoughtful visual hierarchy, smooth transitions, and a user-first
            experience.
          </p>
        </div>
        <img
          className="about-image"
          src={profilePhoto}
          alt="Ahmed Mohamed Lotfy"
        />
      </div>
    </section>
  )
}

export default About
