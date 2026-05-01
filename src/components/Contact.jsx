import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { SiCodechef } from 'react-icons/si'
import './Contact.css'

const socialLinks = [
  {
    id: 'contact-github',
    icon: FiGithub,
    label: 'GitHub',
    handle: '@Yeshwanth-45',
    href: 'https://github.com/Yeshwanth-45',
    color: '#f1f5f9',
    bg: 'rgba(241,245,249,0.06)',
    border: 'rgba(241,245,249,0.12)',
    desc: 'Check out my open source work',
  },
  {
    id: 'contact-linkedin',
    icon: FiLinkedin,
    label: 'LinkedIn',
    handle: 'Yeshwanth Pendyala',
    href: 'https://www.linkedin.com/in/yeshwanth-pendyala-682121313/',
    color: '#0a66c2',
    bg: 'rgba(10,102,194,0.08)',
    border: 'rgba(10,102,194,0.25)',
    desc: 'Connect with me professionally',
  },
  {
    id: 'contact-codechef',
    icon: SiCodechef,
    label: 'CodeChef',
    handle: 'yesh_912',
    href: 'https://www.codechef.com/users/yesh_912',
    color: '#5b4638',
    bg: 'rgba(91,70,56,0.1)',
    border: 'rgba(91,70,56,0.3)',
    desc: 'View my competitive programming',
  },
  {
    id: 'contact-email',
    icon: FiMail,
    label: 'Email',
    handle: 'yesh9@example.com',
    href: 'mailto:yesh9@example.com',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.25)',
    desc: 'Drop me a message anytime',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          I'm open to new opportunities, collaborations, and interesting conversations
        </p>

        <div className="contact__wrapper">
          <div className="contact__info">
            <h3 className="contact__heading">Let's work together!</h3>
            <p className="contact__para">
              Whether you have a project in mind, want to collaborate, or just want to say hi —
              my inbox is always open. I'll get back to you as soon as possible!
            </p>
            <div className="contact__location">
              <FiMapPin size={16} />
              <span>India 🇮🇳</span>
            </div>
          </div>

          <div className="contact__socials">
            {socialLinks.map(({ id, icon: Icon, label, handle, href, color, bg, border, desc }) => (
              <a
                key={id}
                id={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card glass-card"
                style={{ '--s-color': color, '--s-bg': bg, '--s-border': border }}
              >
                <div className="social-card__icon">
                  <Icon size={26} />
                </div>
                <div className="social-card__content">
                  <span className="social-card__label">{label}</span>
                  <span className="social-card__handle">{handle}</span>
                  <span className="social-card__desc">{desc}</span>
                </div>
                <div className="social-card__arrow">→</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
