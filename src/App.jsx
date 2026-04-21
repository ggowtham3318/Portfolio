import { useState, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import './App.css'

// Import all components
import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Education from './components/Education/Education'
import Certifications from './components/Certifications/Certifications'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(false)

  // Intersection Observer hooks for scroll animations
  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.1 })
  const { ref: aboutRef, inView: aboutInView } = useInView({ threshold: 0.1 })
  const { ref: skillsRef, inView: skillsInView } = useInView({ threshold: 0.1 })
  const { ref: projectsRef, inView: projectsInView } = useInView({ threshold: 0.1 })
  const { ref: experienceRef, inView: experienceInView } = useInView({ threshold: 0.1 })
  const { ref: educationRef, inView: educationInView } = useInView({ threshold: 0.1 })
  const { ref: certificationsRef, inView: certificationsInView } = useInView({ threshold: 0.1 })
  const { ref: contactRef, inView: contactInView } = useInView({ threshold: 0.1 })

  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ]

  // Theme toggle function
  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme)
    document.body.classList.toggle('dark-theme', !isDarkTheme)
  }

  // Apply theme on mount
  useEffect(() => {
    if (isDarkTheme) {
      document.body.classList.add('dark-theme')
    } else {
      document.body.classList.remove('dark-theme')
    }
  }, [isDarkTheme])

  // Scroll handler for active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div>
      {/* Navigation Component */}
      <Navigation 
        activeSection={activeSection} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        navItems={navItems} 
        isDarkTheme={isDarkTheme}
        toggleTheme={toggleTheme}
      />

      {/* Hero Section Component */}
      <Hero heroInView={heroInView} ref={heroRef} />

      {/* About Section Component */}
      <About aboutInView={aboutInView} ref={aboutRef} />

      {/* Skills Section Component */}
      <Skills skillsInView={skillsInView} ref={skillsRef} />

      {/* Projects Section Component */}
      <Projects projectsInView={projectsInView} ref={projectsRef} />

      {/* Experience Section Component */}
      <Experience experienceInView={experienceInView} ref={experienceRef} />

      {/* Education Section Component */}
      <Education educationInView={educationInView} ref={educationRef} />

      {/* Certifications Section Component */}
      <Certifications certificationsInView={certificationsInView} ref={certificationsRef} />

      {/* Contact Section Component */}
      <Contact contactInView={contactInView} ref={contactRef} />

      {/* Footer Component */}
      <Footer />
    </div>
  )
}

export default App
