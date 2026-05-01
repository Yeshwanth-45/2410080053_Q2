import { FiGithub, FiLinkedin, FiHeart } from 'react-icons/fi'
import { SiCodechef } from 'react-icons/si'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-bracket">&lt;</span>YR<span className="footer__logo-bracket">/&gt;</span>
          </a>
          <p className="footer__tagline">Building the web, one component at a time.</p>
        </div>

        <div className="footer__socials">
          <a
            href="https://github.com/Yeshwanth-45"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="GitHub"
            id="footer-github"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/yeshwanth-pendyala-682121313/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="LinkedIn"
            id="footer-linkedin"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="https://www.codechef.com/users/yesh_912"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="CodeChef"
            id="footer-codechef"
          >
            <SiCodechef size={18} />
          </a>
        </div>

        <p className="footer__copy">
          Made with <FiHeart size={12} style={{ color: '#ef4444', display: 'inline' }} /> by{' '}
          <span className="footer__name">Yesh R</span> © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
