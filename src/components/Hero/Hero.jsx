import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import './Hero.css'

const Hero = ({ heroInView, ref: heroRef }) => {
  return (
    <section id="home" ref={heroRef} className="hero-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h1 className="display-3 fw-bold mb-4 hero-title">
                <span className="gradient-text">Hi, I'm Gowtham</span>
                <br />
                <span className="text-dark">Full Stack Developer</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lead text-muted mb-3"
            >
              Full-Stack Developer skilled in Java, React.js, and MySQL with hands-on experience in building scalable web applications and real-time systems.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-secondary mb-5"
            >
              Strong foundation in Data Structures, REST API development, and Agile methodologies. Passionate about developing efficient, user-centric solutions and continuously improving technical skills.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="d-flex flex-column flex-sm-row gap-3 justify-content-center mb-5"
            >
              <motion.a
                href="#projects"
                className="btn btn-primary-custom"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="btn btn-outline-custom"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="d-flex justify-content-center gap-4"
            >
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaGithub size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaLinkedin size={24} />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaTwitter size={24} />
              </motion.a>
              <motion.a
                href="mailto:contact@example.com"
                className="social-link"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                <FaEnvelope size={24} />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <i className="bi bi-chevron-double-down text-muted fs-4"></i>
      </motion.div>
    </section>
  )
}

export default Hero
