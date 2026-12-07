import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaPhone, FaChevronDown, FaBars, FaXmark } from 'react-icons/fa6'
import { products, company } from '../data/site.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const productActive = products.some((p) => pathname === `/${p.slug}`)
  const progressRef = useRef(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      // Scroll progress line under the header
      const max = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current?.style.setProperty('--sp', max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="Sun Power home">
          <img src="/images/brand/logo-white.png" alt="Sun Power Solar" />
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <div className="nav__dropdown">
            <button type="button" className={`nav__dropbtn ${productActive ? 'active' : ''}`}>
              Solutions <FaChevronDown aria-hidden />
            </button>
            <div className="nav__menu">
              {products.map((p) => (
                <NavLink key={p.slug} to={`/${p.slug}`}>{p.title}</NavLink>
              ))}
            </div>
          </div>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about-us">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <a href={`tel:${company.phones[0].tel}`} className="btn btn--sm nav__mobile-cta">
            <FaPhone /> Call Us
          </a>
        </nav>

        <Link to="/contact" className="btn btn--sm header__cta">
          <FaPhone aria-hidden /> Discuss your project
        </Link>
        <button
          type="button"
          className="header__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>
      <span className="header__progress" ref={progressRef} aria-hidden="true" />
    </header>
  )
}
