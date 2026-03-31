import { useEffect, useState } from 'react'
import '../styles/Skills.css'

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    }, { threshold: 0.1 })

    const element = document.getElementById('skills')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'C#', level: 95 },
        { name: 'ASP.NET Core', level: 90 },
        { name: '.NET Framework', level: 90 },
        { name: 'Entity Framework', level: 90 }
      ]
    },
    {
      title: 'Desktop',
      skills: [
        { name: 'WPF', level: 85 },
        { name: 'WinForms', level: 85 },
        { name: 'C++', level: 80 },
        { name: 'Qt C++', level: 75 }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'ReactJS', level: 70 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 85 },
        { name: 'Bootstrap', level: 80 }
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'SQL Server', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'Oracle', level: 85 }
      ]
    }
  ]

  return (
    <section id="skills" className={`skills ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2 className="section-title">Skills</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3>{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transition: `width 1s ease-out ${idx * 0.1 + i * 0.05}s`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
