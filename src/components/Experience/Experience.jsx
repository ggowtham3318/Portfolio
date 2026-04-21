import { motion } from 'framer-motion'
import './Experience.css'

const Experience = ({ experienceInView, ref: experienceRef }) => {
  const experiences = [
    {
      title: 'Product Development Intern',
      company: 'DevOpsLabs, Coimbatore',
      period: 'Oct 2025 - Apr 2026',
      description: [
        'Developed reusable React.js components improving UI efficiency and maintainability.',
        'Implemented Role-Based Access Control (RBAC) for secure user access management.',
        'Collaborated in Agile sprints, contributing to feature development and bug fixes.',
        'Used Git/GitHub for version control and team collaboration.'
      ]
    },
    {
      title: 'Machine Learning Intern',
      company: 'Renovus Automation Technology, Bangalore',
      period: 'Jul 2024 - Aug 2024',
      description: [
        'Built deep learning-based visual inspection systems for defect detection.',
        'Applied OpenCV for real-time image processing and analysis.',
        'Assisted in training and optimizing ML models for improved accuracy.'
      ]
    }
  ]

  return (
    <section id="experience" ref={experienceRef} className="section-padding bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={experienceInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4 gradient-text">Work Experience</h2>
          <div className="w-25 mx-auto border-top border-3 border-primary"></div>
        </motion.div>

        <div className="row g-4">
          {experiences.map((experience, index) => (
            <div className="col-12" key={experience.title}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={experienceInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="contact-form"
              >
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start mb-3">
                  <div>
                    <h3 className="h4 fw-bold mb-2">{experience.title}</h3>
                    <h4 className="h6 text-primary mb-2">{experience.company}</h4>
                  </div>
                  <span className="badge bg-primary text-white">{experience.period}</span>
                </div>
                <ul className="list-unstyled">
                  {experience.description.map((desc, idx) => (
                    <li key={idx} className="mb-2">
                      <i className="bi bi-check-circle-fill text-primary me-2"></i>
                      {desc}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
