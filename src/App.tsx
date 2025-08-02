import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  // Smooth scroll function for CTA buttons
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      })
    }
  }

  // Add scroll progress indicator
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      const progressBar = document.querySelector('.scroll-indicator') as HTMLElement
      if (progressBar) {
        progressBar.style.transform = `scaleX(${scrollPercent / 100})`
      }
    }

    window.addEventListener('scroll', updateScrollProgress)
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [])

  return (
    <>
      {/* Scroll progress indicator */}
      <div className="scroll-indicator"></div>
      
      {/* Hero Section */}
      <div className="content-section" id="hero">
        <div>
          <a href="https://vitejs.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Hello Hero Craft</h1>
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>
        
        {/* CTA Buttons with smooth scroll */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button 
            className="cta-button"
            onClick={() => scrollToSection('features')}
          >
            Explore Features
          </button>
          <button 
            className="cta-button"
            onClick={() => scrollToSection('about')}
          >
            Learn More
          </button>
          <button 
            className="cta-button"
            onClick={() => scrollToSection('contact')}
          >
            Get Started
          </button>
        </div>
        
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </div>

      {/* Features Section */}
      <div className="content-section" id="features">
        <h2>Features</h2>
        <div className="card">
          <h3>🚀 Fast Development</h3>
          <p>
            Built with Vite for lightning-fast development experience with hot module replacement.
          </p>
        </div>
        <div className="card">
          <h3>⚛️ React + TypeScript</h3>
          <p>
            Modern React with TypeScript for type-safe development and better developer experience.
          </p>
        </div>
        <div className="card">
          <h3>🎨 Beautiful UI</h3>
          <p>
            Responsive design with smooth animations and modern styling practices.
          </p>
        </div>
        <button 
          className="cta-button"
          onClick={() => scrollToSection('about')}
        >
          Continue Reading
        </button>
      </div>

      {/* About Section */}
      <div className="content-section" id="about">
        <h2>About This Project</h2>
        <div className="card">
          <p>
            This is a demonstration of improved centering and smooth scroll functionality.
            The layout is fully responsive and includes modern web development best practices.
          </p>
          <p>
            Key improvements include:
          </p>
          <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '1rem auto' }}>
            <li>Better vertical and horizontal centering</li>
            <li>Smooth scroll behavior for CTA buttons</li>
            <li>Responsive design for all screen sizes</li>
            <li>Accessibility improvements</li>
            <li>Dark mode support</li>
            <li>Scroll progress indicator</li>
          </ul>
        </div>
        <button 
          className="cta-button"
          onClick={() => scrollToSection('contact')}
        >
          Get In Touch
        </button>
      </div>

      {/* Contact Section */}
      <div className="content-section" id="contact">
        <h2>Get Started</h2>
        <div className="card">
          <p>
            Ready to begin your journey? Click the button below to get started with your project.
          </p>
          <button 
            className="cta-button"
            onClick={() => {
              // Example of smooth scroll back to top
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              })
            }}
          >
            Back to Top
          </button>
        </div>
        <p className="read-the-docs">
          This demonstrates smooth scrolling CTA buttons with improved centering.
        </p>
      </div>
    </>
  )
}

export default App