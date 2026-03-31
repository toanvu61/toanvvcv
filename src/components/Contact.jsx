import { useEffect, useState } from 'react'
import '../styles/Contact.css'

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    }, { threshold: 0.1 })

    const element = document.getElementById('contact')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    { icon: '📞', label: 'Phone', value: '035 746 1096' },
    { icon: '📧', label: 'Email', value: 'toanvu61@gmail.com' },
    { icon: '📍', label: 'Address', value: 'Cự Đà, Cự Khê, Thanh Oai, Hà Nội' }
  ]

  return (
    <section id="contact" className={`contact ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2 className="section-title">Contact</h2>

        <div className="contact-content">
          <div className="contact-info-cards">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="contact-card">
                <div className="contact-icon">{info.icon}</div>
                <h3>{info.label}</h3>
                <p>{info.value}</p>
              </div>
            ))}
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Enter your message"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been sent successfully.
              </div>
            )}
          </form>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 Vu Van Toan. All rights reserved.</p>
      </footer>
    </section>
  )
}
