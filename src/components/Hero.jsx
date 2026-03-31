import { useEffect, useState } from 'react'
import '../styles/Hero.css'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className={`hero-text ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-title">Vu Van Toan</h1>
          <p className="hero-subtitle">Senior .NET Developer</p>
          <p className="hero-description">
            With over 8 years of experience in software development, I specialize in .NET, C++, and modern web technologies.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Contact Me</a>
            <a href="#experience" className="btn btn-secondary">View Experience</a>
          </div>
        </div>
        <div className={`hero-image ${isVisible ? 'slide-in' : ''}`}>
          <div className="avatar-circle">
            <div className="avatar-placeholder">VT</div>
          </div>
        </div>
      </div>
    </section>
  )
}
