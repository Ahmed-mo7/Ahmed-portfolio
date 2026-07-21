function Contact({ formData, handleChange, handleSubmit, handleWhatsAppClick, phoneNumber, status }) {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-title">
        <p className="eyebrow">Contact</p>
        <h2>Let’s build something impressive together.</h2>
      </div>
      <div className="contact-card contact-form-card">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project"
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
        <div className="contact-details">
          <div>
            <p>Email: ahmedlo1012003@gmail.com</p>
            <p>Location: Cairo, Egypt</p>
            <p className="contact-phone">
              Phone:{'0201022859630'} 
              <button type="button" className="whatsapp-link" onClick={handleWhatsAppClick}>
                <span className="whatsapp-icon" aria-hidden="true">💬</span>
                {phoneNumber}
              </button>
            </p>
          </div>
          {status && <p className="status-message">{status}</p>}
        </div>
      </div>
    </section>
  )
}

export default Contact
