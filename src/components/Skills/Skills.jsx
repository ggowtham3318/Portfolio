import { motion } from 'framer-motion'
import { FaCode, FaPalette, FaDatabase, FaCloud, FaShieldAlt } from 'react-icons/fa'
import './Skills.css'

const Skills = ({ skillsInView, ref: skillsRef }) => {
  const skills = [
    { icon: FaCode, name: 'Java', level: 85 },
    { icon: FaCode, name: 'JavaScript', level: 90 },
    { icon: FaCode, name: 'TypeScript', level: 80 },
    { icon: FaPalette, name: 'React.js', level: 85 },
    { icon: FaPalette, name: 'HTML5 & CSS3', level: 90 },
    { icon: FaPalette, name: 'Bootstrap', level: 85 },
    { icon: FaDatabase, name: 'Spring Boot', level: 80 },
    { icon: FaDatabase, name: 'REST APIs', level: 85 },
    { icon: FaDatabase, name: 'MySQL', level: 80 },
    { icon: FaDatabase, name: 'MongoDB', level: 75 },
    { icon: FaCloud, name: 'Git & GitHub', level: 85 },
    { icon: FaCloud, name: 'VS Code', level: 90 },
    { icon: FaCloud, name: 'Postman', level: 80 },
    { icon: FaCloud, name: 'Jira', level: 75 },
    { icon: FaShieldAlt, name: 'Data Structures & Algorithms', level: 80 },
    { icon: FaShieldAlt, name: 'OOP Concepts', level: 85 },
    { icon: FaShieldAlt, name: 'JWT Authentication', level: 75 },
    { icon: FaShieldAlt, name: 'Agile Methodologies', level: 80 },
    { icon: FaShieldAlt, name: 'Deep Learning', level: 70 },
    { icon: FaShieldAlt, name: 'OpenCV', level: 75 },
    { icon: FaShieldAlt, name: 'Generative AI', level: 70 }
  ]

  return (
    <section id="skills" ref={skillsRef} className="section-padding bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={skillsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4 gradient-text">Skills & Expertise</h2>
          <div className="w-25 mx-auto border-top border-3 border-primary"></div>
        </motion.div>

        <div className="row g-4">
          {skills.map((skill, index) => (
            <div className="col-md-6 col-lg-4" key={skill.name}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={skillsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="skill-card hover-lift"
              >
                <div className="d-flex align-items-center mb-3">
                  <skill.icon className="text-primary fs-3 me-3" />
                  <h3 className="fs-5 fw-semibold mb-0">{skill.name}</h3>
                </div>
                <div className="progress">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={skillsInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <span className="text-muted small">{skill.level}%</span>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
