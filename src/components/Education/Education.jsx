import { motion } from 'framer-motion'
import './Education.css'

const Education = ({ educationInView, ref: educationRef }) => {
  const education = {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'Dr. Mahalingam College of Engineering and Technology, Anna University',
    period: '2022 - 2026',
    cgpa: '7.4 / 10'
  }

  return (
    <section id="education" ref={educationRef} className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4 gradient-text">Education</h2>
          <div className="w-25 mx-auto border-top border-3 border-primary"></div>
        </motion.div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={educationInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="contact-form text-center"
            >
              <h3 className="h4 fw-bold mb-3">{education.degree}</h3>
              <h4 className="h6 text-primary mb-2">{education.institution}</h4>
              <div className="d-flex justify-content-center gap-4 mb-3">
                <span className="badge bg-secondary text-white">
                  <i className="bi bi-calendar3 me-1"></i> {education.period}
                </span>
                <span className="badge bg-success text-white">
                  <i className="bi bi-award me-1"></i> CGPA: {education.cgpa}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
