import { motion } from 'framer-motion'
import './Certifications.css'

const Certifications = ({ certificationsInView, ref: certificationsRef }) => {
  const certifications = [
    'Oracle Certified - Java Foundations',
    'OCI Certified - Generative AI Foundations',
    'OCI Certified - AI Foundations',
    'Salesforce AI - Agentforce Champion',
    'Generative AI & Deep Learning - HCL GUVI',
    'Deloitte Australia - Data Analytics Job Simulation',
    'JavaScript Essential Training - LinkedIn Learning',
    'Python Programming Certification - PrepInsta'
  ]

  return (
    <section id="certifications" ref={certificationsRef} className="section-padding bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={certificationsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4 gradient-text">Certifications</h2>
          <div className="w-25 mx-auto border-top border-3 border-primary"></div>
        </motion.div>

        <div className="row g-3">
          {certifications.map((cert, index) => (
            <div className="col-md-6 col-lg-4" key={cert}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={certificationsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-card text-center"
              >
                <i className="bi bi-patch-check-fill text-primary fs-3 mb-3"></i>
                <h5 className="fw-semibold">{cert}</h5>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
