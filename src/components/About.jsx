import { useEffect, useState } from 'react'
import '../styles/About.css'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    }, { threshold: 0.1 })

    const element = document.getElementById('about')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={`about ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a professional .NET developer with over 8 years of experience in software development. 
              I have strong capabilities in working independently, in teams, and under pressure.
            </p>
            <p>
              I am particularly skilled in learning new technologies and ready to join projects whenever requested.
            </p>
            <p>
              My core responsibilities include: clarifying requirements, providing solutions & technologies, 
              creating technical & functional specification documents, implementing features, reviewing & formatting code, 
              performing unit tests & fixing bugs.
            </p>
          </div>

          <div className="about-info">
            <div className="info-card">
              <h3>Personal Information</h3>
              <ul>
                <li><strong>Birthday:</strong> 30/07/1995</li>
                <li><strong>Phone:</strong> 035 746 1096</li>
                <li><strong>Email:</strong> toanvu61@gmail.com</li>
                <li><strong>Address:</strong> Cự Đà, Cự Khê, Thanh Oai, Hà Nội</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Hobbies</h3>
              <ul>
                <li>Play game</li>
                <li>Listen to music</li>
                <li>Watch movie</li>
                <li>Take photo</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
