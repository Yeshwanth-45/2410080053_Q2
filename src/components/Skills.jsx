import {
  SiReact, SiJavascript, SiHtml5, SiNodedotjs,
  SiPython, SiMysql, SiGit, SiGithub, SiSpringboot,
  SiMongodb, SiDocker, SiVite
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'
import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    color: '#06b6d4',
    skills: [
      { name: 'React', icon: SiReact, level: 85 },
      { name: 'JavaScript', icon: SiJavascript, level: 88 },
      { name: 'HTML5', icon: SiHtml5, level: 95 },
      { name: 'CSS3', icon: FaCss3Alt, level: 90 },
      { name: 'Vite', icon: SiVite, level: 80 },
    ],
  },
  {
    category: 'Backend',
    color: '#7c3aed',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 78 },
      { name: 'Spring Boot', icon: SiSpringboot, level: 70 },
      { name: 'Python', icon: SiPython, level: 82 },
      { name: 'MongoDB', icon: SiMongodb, level: 75 },
      { name: 'MySQL', icon: SiMysql, level: 80 },
    ],
  },
  {
    category: 'Tools & DevOps',
    color: '#f59e0b',
    skills: [
      { name: 'Git', icon: SiGit, level: 88 },
      { name: 'GitHub', icon: SiGithub, level: 90 },
      { name: 'Docker', icon: SiDocker, level: 60 },
      { name: 'Tailwind', icon: SiTailwindcss, level: 75 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-subtitle">The tools and technologies I work with</p>

        <div className="skills__groups">
          {skillGroups.map(({ category, color, skills }) => (
            <div key={category} className="skills__group glass-card">
              <h3 className="skills__group-title" style={{ color }}>
                {category}
              </h3>
              <div className="skills__list">
                {skills.map(({ name, icon: Icon, level }) => (
                  <div key={name} className="skill-item">
                    <div className="skill-item__header">
                      <div className="skill-item__icon" style={{ '--skill-color': color }}>
                        <Icon size={20} />
                      </div>
                      <span className="skill-item__name">{name}</span>
                      <span className="skill-item__level">{level}%</span>
                    </div>
                    <div className="skill-item__bar-bg">
                      <div
                        className="skill-item__bar-fill"
                        style={{ '--width': `${level}%`, '--color': color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
