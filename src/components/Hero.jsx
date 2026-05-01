import { useEffect, useState } from 'react'
import { FiGithub, FiLinkedin, FiDownload, FiArrowDown } from 'react-icons/fi'
import { SiCodechef } from 'react-icons/si'
import './Hero.css'

const ROLES = [
  'Full Stack Developer',
  'React Enthusiast',
  'Problem Solver',
  'Open Source Contributor',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = ROLES[roleIndex]
    let timeout

    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="hero__particles">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="particle" style={{ '--i': i }} />
        ))}
      </div>

      <div className="container hero__content">
        <div className="hero__badge animate-fade-up">
          <span className="hero__badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero__name animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Hi, I'm <span className="hero__name-highlight">Yesh</span>
        </h1>

        <div className="hero__role animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <span className="hero__role-text">{displayed}</span>
          <span className="hero__cursor">|</span>
        </div>

        <p className="hero__bio animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Passionate developer crafting elegant, high-performance web experiences.
          I love turning complex problems into simple, beautiful solutions.
        </p>

        <div className="hero__actions animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <a href="#projects" className="btn btn-primary">
            View My Work <FiArrowDown />
          </a>
          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>
        </div>

        <div className="hero__socials animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="https://github.com/Yeshwanth-45"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="GitHub"
            id="hero-github-link"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/yeshwanth-pendyala-682121313/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="LinkedIn"
            id="hero-linkedin-link"
          >
            <FiLinkedin size={20} />
          </a>
          <a
            href="https://www.codechef.com/users/yesh_912"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="CodeChef"
            id="hero-codechef-link"
          >
            <SiCodechef size={20} />
          </a>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>
    </section>
  )
}
