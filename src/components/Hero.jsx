import { useEffect, useState } from 'react'
import '../styles/Hero.css'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [techIndex, setTechIndex] = useState(0)

  const technologies = [
    { name: 'C#', icon: '⚙️' },
    { name: 'ASP.NET', icon: '🌐' },
    { name: 'React', icon: '⚛️' },
    { name: 'SQL Server', icon: '🗄️' },
    { name: 'AWS', icon: '☁️' },
    { name: 'WPF', icon: '🖥️' }
  ]

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTechIndex((prev) => (prev + 1) % technologies.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className={`hero-text ${isVisible ? 'fade-in' : ''}`}>
          <h1 className="hero-title">Vu Van Toan</h1>
          <p className="hero-subtitle">Senior .NET Developer</p>
          
          <div className="tech-showcase">
            <p className="tech-label">Specialized in</p>
            <div className="tech-carousel">
              {technologies.map((tech, idx) => (
                <div
                  key={idx}
                  className={`tech-item ${idx === techIndex ? 'active' : ''}`}
                >
                  <span className="tech-icon">{tech.icon}</span>
                  <span className="tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="hero-description">
            With over 8 years of experience in software development, I specialize in building robust enterprise applications using modern technologies.
          </p>
          
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#experience" className="btn btn-secondary">View Work</a>
          </div>
        </div>

        <div className={`hero-visual ${isVisible ? 'slide-in' : ''}`}>
          <div className="gradient-box">
            <div className="code-snippet">
              <div className="code-line">
                <span className="code-keyword">public class</span>
                <span className="code-class">Developer</span>
              </div>
              <div className="code-line">
                <span className="code-keyword">private</span>
                <span className="code-type">string</span>
                <span className="code-var">[] skills</span>
              </div>
              <div className="code-line">
                <span className="code-keyword">public void</span>
                <span className="code-method">BuildAwesome</span>()
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
