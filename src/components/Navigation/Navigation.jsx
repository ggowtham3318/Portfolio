import { motion } from 'framer-motion'
import './Navigation.css'

const Navigation = ({ activeSection, isMenuOpen, setIsMenuOpen, navItems, isDarkTheme, toggleTheme }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="navbar navbar-expand-lg navbar-custom fixed-top"
    >
      <div className="container">
        <motion.a
          className="navbar-brand gradient-text"
          href="#home"
          whileHover={{ scale: 1.05 }}
        >
          Portfolio
        </motion.a>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <motion.a
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  href={`#${item.id}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.a>
              </li>
            ))}
            <li className="nav-item">
              <motion.button
                className="btn btn-outline-secondary theme-toggle-btn ms-2"
                onClick={toggleTheme}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle theme"
              >
                {isDarkTheme ? (
                  <i className="bi bi-sun-fill"></i>
                ) : (
                  <i className="bi bi-moon-fill"></i>
                )}
              </motion.button>
            </li>
          </ul>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation
