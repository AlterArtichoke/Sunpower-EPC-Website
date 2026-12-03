import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronRight } from 'react-icons/fa6'
import { TbSolarElectricity, TbHelmet, TbPigMoney, TbUsersGroup } from 'react-icons/tb'
import { competencies, stats } from '../data/site.jsx'

export function Tag({ children, light }) {
  return <span className={`tag ${light ? 'tag--solid' : ''}`}>{children}</span>
}

export function PageBanner({ title, crumb, image = '/images/backgrounds/Projects-Background-Banner.jpg' }) {
  return (
    <section className="banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="container banner__inner">
        <h1>{title}</h1>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <FaChevronRight aria-hidden />
          <span>{crumb || title}</span>
        </nav>
      </div>
    </section>
  )
}

const competencyIcons = {
  engineering: TbSolarElectricity,
  designing: TbHelmet,
  finance: TbPigMoney,
  approvals: TbUsersGroup,
}

export function Competencies() {
  return (
    <section className="competencies">
      <div className="competencies__panel">
        <Tag light>Why Competencies</Tag>
        <h2>Empowering A Sustainable Future With Expertise You Can Trust</h2>
        <p className="competencies__lead">
          Experience seamless solar energy solutions with our innovative approach and customer-centric service. From
          consultation to installation, we ensure excellence at every step. Harness the power of the sun with confidence.
        </p>
        <div className="competencies__grid">
          {competencies.map((c) => {
            const Icon = competencyIcons[c.icon]
            return (
              <div key={c.title} className="competency">
                <span className="icon-box"><Icon /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            )
          })}
        </div>
      </div>
      <div className="competencies__image" style={{ backgroundImage: 'url(/images/backgrounds/Why-choose-us-01.jpg)' }} />
    </section>
  )
}

function CountUp({ value, pad = 0 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const dur = 1800
      const tick = (t) => {
        const k = Math.min(1, (t - start) / dur)
        setN(Math.round(value * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])
  return <span ref={ref}>{String(n.toLocaleString('en-IN')).padStart(pad, '0')}</span>
}

export function Stats() {
  return (
    <section className="section stats">
      <div className="container center">
        <Tag>Overview</Tag>
        <h2 className="title">We Complete 400+ Project Yearly Successfully</h2>
        <div className="stats__grid">
          {stats.map((s, i) => (
            <div key={s.label} className={`stat ${i === 1 || i === 2 ? 'stat--low' : ''}`}>
              <div className="stat__value">
                <CountUp value={s.value} pad={s.pad} />
                <em>{s.suffix}</em>
              </div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProjectCard({ p }) {
  return (
    <figure className="project">
      <img src={p.image} alt={`${p.name} – ${p.capacity} solar installation`} loading="lazy" />
      <figcaption>
        <strong>{p.capacity}</strong>
        <span className="project__name">{p.name}</span>
        <span className="project__loc">Location: {p.location}</span>
      </figcaption>
    </figure>
  )
}
