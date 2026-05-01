import { FiGithub, FiExternalLink } from 'react-icons/fi'
import './Projects.css'

const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A stunning personal portfolio built with React and Vite. Features glassmorphism design, typing animations, smooth scroll, and responsive layout.',
    tags: ['React', 'Vite', 'CSS3', 'Render'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
    emoji: '🚀',
  },
  {
    title: 'Full Stack Web App',
    description:
      'A feature-rich web application with user authentication, REST API integration, and real-time updates using React and Node.js backend.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #06b6d4, #22c55e)',
    emoji: '🌐',
  },
  {
    title: 'Spring Boot REST API',
    description:
      'A scalable RESTful API built with Spring Boot and MySQL. Includes JWT authentication, CRUD operations, and Swagger documentation.',
    tags: ['Spring Boot', 'Java', 'MySQL', 'JWT'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    emoji: '⚙️',
  },
  {
    title: 'Algorithm Visualizer',
    description:
      'An interactive tool to visualize sorting and pathfinding algorithms. Built to help learners understand DSA concepts intuitively.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'DSA'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #a855f7, #f59e0b)',
    emoji: '📊',
  },
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution with product listings, cart management, payment integration, and an admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #ec4899, #7c3aed)',
    emoji: '🛒',
  },
  {
    title: 'Chat Application',
    description:
      'Real-time messaging app with Socket.io, user presence indicators, message history, and emoji support.',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yesh9',
    live: '#',
    gradient: 'linear-gradient(135deg, #06b6d4, #7c3aed)',
    emoji: '💬',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Things I've built with passion and precision</p>

        <div className="projects__grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card glass-card">
              <div className="project-card__banner" style={{ background: project.gradient }}>
                <span className="project-card__emoji">{project.emoji}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tags">
                  {project.tags.map(t => (
                    <span key={t} className="project-card__tag">{t}</span>
                  ))}
                </div>

                <div className="project-card__links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                    id={`project-github-${idx}`}
                    aria-label="GitHub"
                  >
                    <FiGithub size={16} /> Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link project-card__link--live"
                    id={`project-live-${idx}`}
                    aria-label="Live Demo"
                  >
                    <FiExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
