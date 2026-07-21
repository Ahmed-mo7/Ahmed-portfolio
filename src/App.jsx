import { useEffect, useState } from 'react'
import profilePhoto from './assets/WhatsApp Image 2026-07-19 at 4.23.47 AM.jpeg'
import './App.css'
import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import projects from './data/projects.js'

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const storedTheme = window.localStorage.getItem('theme')

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  const phoneNumber = '201022859630'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const buildWhatsAppLink = (message) => `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  const handleWhatsAppClick = () => {
    window.open(buildWhatsAppLink('Hi Mr Ahmed'), '_blank', 'noopener,noreferrer')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields before sending.')
      return
    }

    const fullMessage = `Hello Mr Ahmed, my name is ${formData.name}. Email: ${formData.email}. Message: ${formData.message}`
    window.open(buildWhatsAppLink(fullMessage), '_blank', 'noopener,noreferrer')
    setStatus('Your message has been sent on WhatsApp. I will reply soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="page-shell">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <About profilePhoto={profilePhoto} />
        <Experience />
        <Projects projects={projects} />
        <Contact
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          handleWhatsAppClick={handleWhatsAppClick}
          phoneNumber={phoneNumber}
          status={status}
        />
      </main>
    </div>
  )
}

export default App
