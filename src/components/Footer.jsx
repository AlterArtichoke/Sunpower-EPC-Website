import { Link } from 'react-router-dom'
import { FaLocationDot, FaEnvelope, FaPhone, FaInstagram, FaFacebookF, FaLinkedinIn, FaChevronRight, FaArrowUp } from 'react-icons/fa6'
import { company, products } from '../data/site.jsx'

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src="/images/brand/logo-white.png" alt="Sun Power Solar" className="footer__logo" />
          <ul className="footer__contact">
            <li>
              <FaLocationDot />
              <a href={company.mapLink} target="_blank" rel="noreferrer">{company.address}</a>
            </li>
            <li>
              <FaEnvelope />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            {company.phones.map((p) => (
              <li key={p.tel}>
                <FaPhone />
                <a href={`tel:${p.tel}`}>{p.label}</a>
              </li>
            ))}
          </ul>
          <div className="social">
            <a href={company.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>

        <div>
          <h4 className="footer__title">Quick Links</h4>
          <ul className="footer__links">
            <li><FaChevronRight /><Link to="/">Home</Link></li>
            <li><FaChevronRight /><Link to="/about-us">About Us</Link></li>
            <li><FaChevronRight /><Link to="/projects">Projects</Link></li>
            <li><FaChevronRight /><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__title">Solutions</h4>
          <ul className="footer__links">
            {products.map((p) => (
              <li key={p.slug}><FaChevronRight /><Link to={`/${p.slug}`}>{p.title}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">SUN POWER</div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} {company.name} All rights reserved.</span>
          <button type="button" className="footer__top" onClick={toTop}>
            Back to top <FaArrowUp aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
