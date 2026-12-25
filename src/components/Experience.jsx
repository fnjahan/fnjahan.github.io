import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      type: 'work',
      title: 'Automation Developer Intern',
      company: 'Electra Health',
      period: 'October 2025 – December 2026',
      responsibilities: [
        'Shipped a JavaScript browser automation tool to digitize and streamline insurance claims billing for a live clinic',
        'Automated the processing of approximately 300 insurance claims per week, saving staff approximately 10 hours of manual billing weekly',
        'Implemented duplicate-claim prevention and human-in-the-loop controls to keep billing errors out of submissions',
      ],
      color: 'var(--lofi-peach)',
    },
    {
      type: 'work',
      title: 'AI and Robotics Mentor',
      company: 'K2I Academy, Lassonde School of Engineering',
      period: 'May 2026 – August 2026',
      responsibilities: [
        'Delivered technical workshops in computational thinking, robotics, 3D modeling, and applied AI to 100+ students',
        'Designed and led 20 hands-on projects applying sensors and AI to address faculty-assigned space research questions',
        'Guided a 6-student cohort through prototyping and benchmarking, culminating in a final research capstone',
      ],
      color: 'var(--lofi-pink)',
    },
    {
      type: 'work',
      title: 'Research and Innovation Co-op',
      company: 'Peel Regional Police',
      period: 'January 2026 – April 2026',
      responsibilities: [
        'Built and deployed custom AI Agents and automations to optimize complex policing and technical workflows',
        'Evaluated AI use cases and developed adoption pathways for intelligent agentic systems across departments',
        'Supported development of governance, compliance, and ethics policies for accountable AI integration',
      ],
      color: 'var(--lofi-purple)',
    },
    {
      type: 'work',
      title: 'Website Developer Intern',
      company: 'Neurodiversity Change Foundation',
      period: 'October 2025 – December 2025',
      responsibilities: [
        'Launched a fully responsive Squarespace website, ensuring cross-device compatibility and accessibility compliance',
        'Improved site usability by restructuring navigation, layout, and visual hierarchy using UI/UX best practices',
        'Collaborated with stakeholders to gather and translate organizational goals into functional web features',
      ],
      color: 'var(--lofi-mint)',
    },
  ]

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <div className="title-decoration"></div>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item" style={{ '--exp-color': exp.color }}>
              <div className="experience-icon">
                <FaBriefcase />
              </div>
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-title">{exp.title}</h3>
                  <span className="experience-type">{exp.type === 'work' ? 'Work' : 'Volunteer'}</span>
                </div>
                <div className="experience-company">{exp.company}</div>
                <div className="experience-meta">
                  <span className="experience-period">
                    <FaCalendarAlt /> {exp.period}
                  </span>
                </div>
                {exp.description && (
                  <p className="experience-description">{exp.description}</p>
                )}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <ul className="experience-responsibilities">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex}>{resp}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
