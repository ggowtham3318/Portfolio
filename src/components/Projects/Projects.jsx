import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import './Projects.css'

const Projects = ({ projectsInView, ref: projectsRef }) => {
  const projects = [
    {
      title: 'Chatbot for Airline Ticketing System',
      description: 'Developed a full-stack chatbot-based airline ticket booking system using React.js, Flask, and NLP. Integrated real-time flight data using external APIs for dynamic search and booking functionality. Implemented secure user authentication and booking workflows.',
      tech: ['React.js', 'Flask', 'MySQL', 'NLP', 'REST APIs'],
      github: 'https://github.com/ggowtham3318',
      demo: '#'
    },
    {
      title: 'Auction System (Ongoing)',
      description: 'Developing a real-time auction platform with live bidding using WebSocket technology. Implementing bid tracking, team allocation, and dynamic pricing features. Designing scalable backend using Spring Boot and REST APIs.',
      tech: ['Spring Boot', 'WebSocket', 'React.js', 'MySQL', 'TypeScript'],
      github: 'https://github.com/ggowtham3318',
      demo: '#'
    },
    {
      title: 'Emotion Detection System',
      description: 'Built an emotion detection system using machine learning and computer vision. Implemented facial recognition and sentiment analysis algorithms. Created a user-friendly interface for real-time emotion detection and reporting.',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React.js'],
      github: 'https://github.com/ggowtham3318',
      demo: '#'
    }
  ]

  return (
    <motion.section
      ref={projectsRef}
      initial={{ opacity: 0 }}
      animate={projectsInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="py-5"
      id="projects"
    >
      <div className="container">
        <motion.div
          initial={{ y: 50 }}
          animate={projectsInView ? { y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold gradient-text mb-3 section-title">Projects</h2>
          <p className="lead text-muted">Showcasing my technical expertise and problem-solving abilities</p>
        </motion.div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={projectsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="col-lg-4 col-md-6"
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="card h-100 project-card"
              >
                <div className="card-img-top">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="project-image"
                    />
                  ) : (
                    <div className="d-flex align-items-center justify-content-center h-100">
                      <FaGithub className="display-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="card-body">
                  <h3 className="card-title h4 fw-bold mb-3">
                    {project.title}
                  </h3>
                  <p className="card-text text-muted mb-3">
                    {project.description}
                  </p>
                  <div className="mb-3">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="d-flex gap-3">
                    <motion.a
                      href={project.github}
                      className="text-muted text-decoration-none"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub className="me-1" /> GitHub
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      className="text-muted text-decoration-none"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Projects
