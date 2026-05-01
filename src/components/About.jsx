import { FiCode, FiCoffee, FiZap } from 'react-icons/fi'
import './About.css'

const stats = [
  { value: '10+', label: 'Projects Built' },
  { value: '3+', label: 'Years Learning' },
  { value: '500+', label: 'Problems Solved' },
  { value: '5★', label: 'CodeChef Rating' },
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A little bit about who I am and what drives me</p>

        <div className="about__grid">
          {/* Avatar */}
          <div className="about__avatar-wrap">
            <div className="about__avatar-ring" />
            <div className="about__avatar">
              <div className="about__avatar-inner">
                <span className="about__avatar-emoji">👨‍💻</span>
              </div>
            </div>
            <div className="about__orbit">
              <span className="about__orbit-icon about__orbit-icon--1"><FiCode size={18}/></span>
              <span className="about__orbit-icon about__orbit-icon--2"><FiCoffee size={18}/></span>
              <span className="about__orbit-icon about__orbit-icon--3"><FiZap size={18}/></span>
            </div>
          </div>

          {/* Text */}
          <div className="about__text">
            <h3 className="about__heading">
              Turning ideas into <span className="about__heading-accent">digital reality</span>
            </h3>
            <p className="about__para">
              I'm a passionate software developer pursuing my degree in Full Stack Application Development.
              I enjoy building full-stack web applications that are not only functional but also 
              visually stunning and user-friendly.
            </p>
            <p className="about__para">
              When I'm not coding, you'll find me solving algorithmic puzzles on CodeChef,
              contributing to open-source projects, or exploring the latest trends in
              web technologies and UI/UX design.
            </p>
            <p className="about__para">
              I believe in writing clean, maintainable code and continuously leveling up
              my craft. Every project is an opportunity to learn something new and 
              push boundaries.
            </p>
            <div className="about__traits">
              {['Problem Solver', 'Fast Learner', 'Team Player', 'Detail Oriented'].map(t => (
                <span key={t} className="about__trait">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="about__stats">
          {stats.map(({ value, label }) => (
            <div key={label} className="about__stat glass-card">
              <span className="about__stat-value">{value}</span>
              <span className="about__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
