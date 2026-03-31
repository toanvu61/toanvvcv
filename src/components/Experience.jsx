import { useEffect, useState } from 'react'
import '../styles/Experience.css'

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    }, { threshold: 0.1 })

    const element = document.getElementById('experience')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      id: 1,
      title: 'Medical Examination Management System',
      period: '11/2023 – Present',
      role: 'Project Manager, Team Leader',
      company: 'NTQ Solution',
      description: 'Corporate medical examination management system for scheduling appointments and managing examination information.',
      details: [
        'Leading a team of 12 developers',
        'Scheduling appointments and managing examination information',
        'Technologies: ASP.NET, WinForms, Entity Framework',
        'Cloud Services: AWS S3, EC2, RDS',
        'Database: PostgreSQL',
        'Responsibilities: Coding, Unit Testing, Deployment, Environment Setup, Maintenance'
      ]
    },
    {
      id: 2,
      title: 'Stock Information Processing System',
      period: '02/2023 – 10/2023',
      role: 'Developer',
      company: 'NTQ Solution',
      description: 'Securities information processing system for managing stock data and supporting data import/export between different systems.',
      details: [
        'Team size: 100 developers',
        'Developed securities information processing system',
        'Managed stock data and data import/export functionality',
        'Technologies: ASP.NET API, Entity Framework, Google Protocol Buffers',
        'Database: Oracle',
        'Responsibilities: Coding, Unit Testing'
      ]
    },
    {
      id: 3,
      title: 'Patient Information Display System',
      period: '10/2022 – 01/2023',
      role: 'Team Leader',
      company: 'CMC Global',
      description: 'System to display patient examination order and medical information to examiners. Allows doctors to call patients in order of their turn.',
      details: [
        'Team size: 12 developers',
        'Designed and developed patient information display system',
        'Implemented patient queue management functionality',
        'Technologies: ASP.NET, Entity Framework, MQTT',
        'Database: Oracle',
        'Responsibilities: Design, Coding, Unit Testing, Environment Setup, Deployment'
      ]
    },
    {
      id: 4,
      title: 'Hospital Management System',
      period: '02/2022 – 09/2022',
      role: 'Team Leader',
      company: 'CMC Global',
      description: 'Hospital management system that allows doctors to record and manage patient medical examination and treatment information.',
      details: [
        'Team size: 12 developers',
        'Led development of hospital management system',
        'Implemented patient record management features',
        'Technologies: WinForms, Entity Framework',
        'Database: Oracle',
        'Responsibilities: Coding, Unit Testing, Deployment'
      ]
    },
    {
      id: 5,
      title: 'Accounting System',
      period: '07/2021 – 01/2022',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Accounting processing system for military operations, ensuring secure and stable financial data management.',
      details: [
        'Team size: 20 developers',
        'Developed accounting processing system',
        'Ensured secure and stable financial data management',
        'Technologies: WPF, Entity Framework',
        'Database: SQL Server',
        'Responsibilities: Coding, Unit Testing'
      ]
    },
    {
      id: 6,
      title: 'Processing Order System',
      period: '03/2021 – 06/2021',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Implemented the order processing module integrated with the main Order System to handle business workflow automation.',
      details: [
        'Team size: 10 developers',
        'Implemented order processing module',
        'Integrated with main Order System',
        'Handled business workflow automation',
        'Technologies: WebForms, ADO.NET',
        'Database: Oracle',
        'Responsibilities: Coding, Unit Testing, Deployment'
      ]
    },
    {
      id: 7,
      title: 'Order System',
      period: '10/2020 – 02/2021',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Developed a sales order management system to handle order processing and tracking.',
      details: [
        'Team size: 12 developers',
        'Developed sales order management system',
        'Implemented order processing and tracking features',
        'Technologies: WebForms, ADO.NET',
        'Database: Oracle',
        'Responsibilities: Coding, Unit Testing, Deployment'
      ]
    },
    {
      id: 8,
      title: 'Laser Control',
      period: '07/2020',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Developed a laser electronic circuit control system with desktop interface. Used on circuit board marking machines in factories.',
      details: [
        'Team size: 4 developers',
        'Developed laser electronic circuit control system',
        'Created desktop interface for circuit control',
        'Used on circuit board marking machines',
        'Technologies: WPF',
        'Database: SQL Server',
        'Responsibilities: Coding'
      ]
    },
    {
      id: 9,
      title: 'Hospital System',
      period: '08/2020 – 09/2020',
      role: 'Team Leader',
      company: 'Rikkeisoft',
      description: 'Led the development of a hospital professional interface system for managing medical workflows.',
      details: [
        'Team size: 3 developers',
        'Led development of hospital interface system',
        'Managed medical workflow features',
        'Technologies: WinForms, Entity Framework',
        'Database: SQL Server',
        'Responsibilities: Coding'
      ]
    },
    {
      id: 10,
      title: 'Register Information System',
      period: '02/2020 – 06/2020',
      role: 'Team Leader',
      company: 'Rikkeisoft',
      description: 'Led a team to develop a registration information management system for storing and managing required registration forms.',
      details: [
        'Team size: 14 developers',
        'Led development of registration management system',
        'Implemented dynamic course registration forms',
        'Tracked user registration activity',
        'Technologies: .NET Core, JavaScript',
        'Database: MySQL',
        'Responsibilities: System Design, Coding, Deployment, Environment Setup'
      ]
    },
    {
      id: 11,
      title: 'Report System',
      period: '04/2019 – 01/2020',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Built an information reporting system running on Linux platform. Created dynamic report templates based on settings.',
      details: [
        'Team size: 5 developers',
        'Built information reporting system for Linux',
        'Created dynamic report templates',
        'Implemented send/receive functionality between departments',
        'Technologies: Qt C++',
        'Database: PostgreSQL',
        'Responsibilities: Coding, Unit Testing'
      ]
    },
    {
      id: 12,
      title: 'Asset Manager System',
      period: '11/2017 – 03/2019',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Developed an enterprise asset management system for managing software licenses and hardware devices, including request, approval, and allocation workflows.',
      details: [
        'Team size: 12 developers',
        'Developed enterprise asset management system',
        'Implemented request, approval, and allocation workflows',
        'Automated email notifications and database backups',
        'Technologies: ASP.NET, Entity Framework',
        'Database: SQL Server',
        'Responsibilities: Coding, Unit Testing, Design, Technical Specification, Deployment, Maintenance'
      ]
    },
    {
      id: 13,
      title: 'Sekisho System',
      period: '08/2017 – 10/2017',
      role: 'Developer',
      company: 'Rikkeisoft',
      description: 'Developed an internal employee management system for the company. Responsible for implementing core features and performing unit testing.',
      details: [
        'Team size: 8 developers',
        'Developed internal employee management system',
        'Implemented core features',
        'Performed unit testing',
        'Technologies: WinForms, ADO.NET',
        'Database: SQL Server',
        'Responsibilities: Coding, Unit Testing'
      ]
    }
  ]

  return (
    <section id="experience" className={`experience ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div 
              key={exp.id} 
              className={`timeline-item ${expandedId === exp.id ? 'expanded' : ''}`}
              style={{ animationDelay: isVisible ? `${idx * 0.1}s` : '0s' }}
            >
              <div className="timeline-marker"></div>
              
              <div 
                className="timeline-content"
                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
              >
                <div className="exp-header">
                  <h3>{exp.title}</h3>
                  <span className="exp-period">{exp.period}</span>
                </div>
                
                <div className="exp-meta">
                  <span className="exp-role">{exp.role}</span>
                  <span className="exp-company">{exp.company}</span>
                </div>

                <p className="exp-description">{exp.description}</p>

                {expandedId === exp.id && (
                  <ul className="exp-details">
                    {exp.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                )}

                <button className="expand-btn">
                  {expandedId === exp.id ? 'Hide Details' : 'View Details'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
