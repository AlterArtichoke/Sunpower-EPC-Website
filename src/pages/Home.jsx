import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaCheck, FaQuoteRight } from 'react-icons/fa6'
import { PiPhoneCall, PiMapTrifold } from 'react-icons/pi'
import { TbCalendarEvent, TbUsersGroup, TbTools, TbBolt } from 'react-icons/tb'
import { Tag, Competencies, Stats, ProjectCard, ProofStrip } from '../components/Common.jsx'
import ContactForm from '../components/ContactForm.jsx'
import usePageTitle from '../usePageTitle.js'
import { company, products, homeProductOrder, highlights, steps, projects, testimonials } from '../data/site.jsx'

const heroImages = [1, 2, 3, 4].map((n) => `/images/hero/Hero-Banner-Background-0${n}.jpg`)
const stepIcons = [TbCalendarEvent, TbUsersGroup, TbTools, TbBolt]

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero">
      {heroImages.map((src, n) => (
        <div key={src} className={`hero__slide ${n === i ? 'is-active' : ''}`} style={{ backgroundImage: `url(${src})` }} />
      ))}
      <div className="container hero__content">
        <Tag light>In Service Since {company.since}</Tag>
        <h1>Affordable Solar Solutions for Every Need</h1>
        <p>Experience hassle-free solar installation with expert engineering and government subsidies.</p>
        <p className="hero__claim">
          Industrial | Commercial | Residential – Trusted by 7,000+ clients for high-quality solar installations
        </p>
        <Link to="/contact" className="btn btn--lg">Get a Free Consultation</Link>
      </div>
    </section>
  )
}

function InfoStrip() {
  return (
    <section className="container info">
      <div className="info__item">
        <PiPhoneCall className="info__icon" />
        <div>
          <h4>Contact Information</h4>
          <dl className="info__details">
            <dt>Phone</dt>
            <dd>
              {company.phones.map((ph) => (
                <a key={ph.tel} href={`tel:${ph.tel}`}>{ph.label}</a>
              ))}
            </dd>
            <dt>Email</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          </dl>
        </div>
      </div>
      <div className="info__item">
        <PiMapTrifold className="info__icon" />
        <div>
          <h4>Our Location</h4>
          <p><a className="underline" href={company.mapLink} target="_blank" rel="noreferrer">{company.address}</a></p>
        </div>
      </div>
      <div className="subsidy">
        <h3>Government Solar Subsidy For Affordable Energy</h3>
        <p>
          The Indian government provides up to 40% subsidies on rooftop solar panel installations, making renewable
          energy more affordable and helping reduce electricity bills while promoting a greener future.
        </p>
        <Link to="/residential-solar-rooftops" className="btn btn--light btn--sm">
          Enquire About Subsidy <FaArrowRight />
        </Link>
      </div>
    </section>
  )
}

function AboutIntro() {
  return (
    <section className="section">
      <div className="container split">
        <div className="about-collage">
          <img className="about-collage__sun" src="/images/brand/sun-animation.gif" alt="" aria-hidden />
          <img className="about-collage__main" src="/images/about/About-Us-01.jpg" alt="Sun Power technician installing a solar panel" />
          <img className="about-collage__small" src="/images/about/About-Us-02.jpg" alt="Sun Power team carrying solar panels" />
        </div>
        <div>
          <Tag>About Us</Tag>
          <h2 className="title">With Over 8 Years Of Experience And 7,000+ Successful Installations</h2>
          <p>
            Sun Power EPC Pvt. Ltd. is a leading Solar EPC company based in Gandhidham, Kutch, Gujarat. We provide
            comprehensive solar solutions for residential, commercial, and industrial clients.
          </p>
          <blockquote className="quote">
            Our mission is simple — to make solar energy accessible, affordable, and reliable for every home and
            business. The future of energy is bright, and we’re proud to lead the way.
            <FaQuoteRight className="quote__mark" aria-hidden />
          </blockquote>
          <div className="about-row">
            <div>
              <ul className="checks">
                {highlights.map((h) => <li key={h}><FaCheck />{h}</li>)}
              </ul>
              <Link to="/about-us" className="btn">More About Us</Link>
            </div>
            <img className="about-row__img" src="/images/about/About-Us-03.png" alt="Sun Power directors" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductCards() {
  const list = homeProductOrder.map((s) => products.find((p) => p.slug === s))
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <Tag>Our Products</Tag>
            <h2 className="title">Powering Progress With Our Solar Solutions</h2>
          </div>
          <p>Choose from our range of solar energy solutions designed to meet the diverse needs of homes, industries, and large-scale projects.</p>
        </div>
        <div className="cards">
          {list.map((p) => (
            <article key={p.slug} className="card">
              <img className="card__img" src={p.image} alt={p.title} loading="lazy" />
              <div className="card__body">
                <img className="card__icon" src={p.icon} alt="" aria-hidden />
                <div>
                  <h3>{p.cardTitle}</h3>
                  <p>{p.card}</p>
                  <Link to={`/${p.slug}`} className="btn btn--sm">Read More <FaArrowRight /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SwitchToSolar() {
  return (
    <section className="container switch">
      <div className="switch__image" style={{ backgroundImage: 'url(/images/backgrounds/Contact-us-01.jpg)' }}>
        <div className="switch__text">
          <h3>Planning a solar plant at your facility?</h3>
          <p>
            Our expert team is here to guide you every step of the way, from consultation to installation, ensuring a
            seamless transition to solar power. Let’s build a sustainable future together!
          </p>
        </div>
      </div>
      <div className="switch__form"><ContactForm /></div>
    </section>
  )
}

function Process() {
  return (
    <section className="section">
      <div className="container center">
        <Tag>Work Process</Tag>
        <h2 className="title">Our Proven 4-Step Solar Journey</h2>
        <p className="lead">We follow a streamlined process to ensure every solar project is executed with precision, professionalism, and complete customer satisfaction.</p>
        <div className="steps">
          {steps.map((s, i) => {
            const Icon = stepIcons[i]
            return (
              <div key={s.title} className={`step ${i % 2 ? 'step--low' : ''}`}>
                <div className="step__icon">
                  <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                  <Icon />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {i < steps.length - 1 && (
                  <img className={`step__arrow ${i % 2 ? 'step__arrow--up' : ''}`} src={i % 2 ? '/images/icons/arrow-2.png' : '/images/icons/arrow.png'} alt="" aria-hidden />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function NotableProjects() {
  return (
    <section className="notable">
      <div className="notable__bg">
        <div className="container section-head section-head--light">
          <div>
            <Tag light>Our Projects</Tag>
            <h2 className="title">Notable Solar Installations</h2>
          </div>
          <div>
            <p>Industrial and utility-scale plants across Kutch, from 300 kWp rooftops to a 75 MWp ground-mount project.</p>
            <Link to="/projects" className="btn btn--sm">All Projects</Link>
          </div>
        </div>
      </div>
      <div className="container projects-grid projects-grid--4">
        {projects.slice(0, 4).map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials" style={{ backgroundImage: 'url(/images/backgrounds/Testimonial-Background.jpg)' }}>
      <div className="container">
        <Tag light>Testimonials</Tag>
        <h2 className="title">WHAT OUR CLIENTS SAY</h2>
        <p className="testimonials__lead">
          With 7,000+ successful solar installations, our clients trust Sun Power EPC for reliable, cost-effective energy
          solutions. Discover how we’ve helped businesses and homeowners embrace clean energy.
        </p>
        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="testimonial">
              <FaQuoteRight className="testimonial__mark" aria-hidden />
              <blockquote>{t.text}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <InfoStrip />
      <ProofStrip />
      <AboutIntro />
      <Competencies />
      <ProductCards />
      <SwitchToSolar />
      <Process />
      <NotableProjects />
      <Stats />
      <Testimonials />
    </>
  )
}
