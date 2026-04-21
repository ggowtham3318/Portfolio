import { motion } from 'framer-motion'
import './Contact.css'

const Contact = ({ contactInView, ref: contactRef }) => {
  return (
    <section id="contact" ref={contactRef} className="section-padding bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={contactInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-5"
        >
          <h2 className="display-5 fw-bold mb-4 gradient-text">Get In Touch</h2>
          <div className="w-25 mx-auto border-top border-3 border-primary"></div>
        </motion.div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={contactInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="contact-form"
            >
              <div className="contact-info">
                <div className="row g-4 mb-4">
                  <div className="col-12">
                    <h4 className="h5 fw-bold mb-3">Get in Touch</h4>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-envelope-fill text-primary me-3 fs-5"></i>
                      <a href="mailto:ggowtham3318@gmail.com" className="text-decoration-none text-secondary">
                        ggowtham3318@gmail.com
                      </a>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-telephone-fill text-primary me-3 fs-5"></i>
                      <a href="tel:+919845969792" className="text-decoration-none text-secondary">
                        +91 98459 69792
                      </a>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-geo-alt-fill text-primary me-3 fs-5"></i>
                      <span className="text-secondary">Coimbatore, Tamil Nadu</span>
                    </div>
                  </div>
                </div>
                
                <div className="row g-3">
                  <div className="col-12">
                    <h4 className="h5 fw-bold mb-3">Connect With Me</h4>
                    <div className="d-flex gap-3 mb-4">
                      <a href="https://www.linkedin.com/in/gowthamg3318/" target="_blank" rel="noopener noreferrer" className="social-link">
                        <i className="bi bi-linkedin fs-5"></i>
                      </a>
                      <a href="https://github.com/ggowtham3318" target="_blank" rel="noopener noreferrer" className="social-link">
                        <i className="bi bi-github fs-5"></i>
                      </a>
                      <a href="https://leetcode.com/u/Gowthamg9845/" target="_blank" rel="noopener noreferrer" className="social-link">
                        <i className="bi bi-code-slash fs-5"></i>
                      </a>
                    </div>
                  </div>
                </div>
                
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Your Name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        rows="5"
                        placeholder="Your message here..."
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <motion.button
                        type="submit"
                        className="btn btn-primary-custom w-100"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Send Message
                      </motion.button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
