import { motion } from 'framer-motion'
import './About.css'

const About = ({ aboutInView, ref: aboutRef }) => {
  return (
    <section id="about" ref={aboutRef} className="section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-5"
            >
              <h2 className="display-5 fw-bold mb-4 gradient-text">About Me</h2>
              <div className="w-25 mx-auto border-top border-3 border-primary"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="contact-form"
            >
              <p className="fs-5 text-secondary mb-4">
                I'm a passionate Full Stack Developer with expertise in creating modern, responsive web applications. 
                I love turning complex problems into simple, beautiful, and intuitive solutions.
              </p>
              <p className="fs-5 text-secondary">
                With a strong foundation in both frontend and backend technologies, I bring ideas to life through 
                clean code, thoughtful design, and continuous learning. I'm always excited to take on new challenges 
                and work on innovative projects that make a difference.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
