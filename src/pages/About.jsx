import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCheck, FaRegCircleCheck, FaPlay, FaXmark } from 'react-icons/fa6'
import { PageBanner, Tag, Competencies, Stats } from '../components/Common.jsx'
import usePageTitle from '../usePageTitle.js'
import { company, highlights, team } from '../data/site.jsx'

const why = [
  'Proven track record with 4000+ installations.',
  'Expert team with in-house engineering capabilities.',
  'Strong presence across Kutch District.',
  'Seamless project execution from design to commissioning.',
]

const pillars = [
  { icon: '/images/icons/mission.png', title: 'Our Mission', text: 'We aim to drive the adoption of clean energy by providing high-quality, affordable, and reliable solar solutions.' },
  { icon: '/images/icons/vision.png', title: 'Our Vision', text: 'Our vision is to make solar energy accessible to all, reducing carbon footprints and energy costs for businesses and homeowners alike.' },
  // NOTE: "Our Values" was placeholder text on the old site — replace with your real values.
  { icon: '/images/icons/values.png', title: 'Our Values', text: 'Siverra lectus mauris ultrices eros in. Eget egestas purus viverra accumsan in nisl nulla nisi scelerisque euvestibulum sed risus ultricies.' },
]

function youtubeEmbed(url) {
  const id = new URL(url).searchParams.get('v')
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
}

export default function About() {
  usePageTitle('About Us')
  const [video, setVideo] = useState(false)

  return (
    <>
      <PageBanner title="About Us" crumb="About" />

      <section className="section">
        <div className="container split">
          <img className="rounded cover" src="/images/about/About-us-04.jpg" alt="SunPower team installing rooftop solar panels" />
          <div>
            <Tag>About Us</Tag>
            <h2 className="title">With Over 8 Years Of Experience And 4000+ Successful Installations</h2>
            <p>
              SunPower EPC Pvt. Ltd. has been at the forefront of solar energy solutions for over 8 years. Our commitment
              to innovation and sustainability has enabled us to serve thousands of clients across industrial,
              commercial, and residential sectors.
            </p>
            <h3 className="accent-title">Why SunPower?</h3>
            <ul className="checks checks--circle">
              {why.map((w) => <li key={w}><FaRegCircleCheck />{w}</li>)}
            </ul>
            <div className="about-row">
              <ul className="checks">
                {highlights.map((h) => <li key={h}><FaCheck />{h}</li>)}
              </ul>
              <button type="button" className="video-thumb" style={{ backgroundImage: 'url(/images/about/About-Us-03.png)' }} onClick={() => setVideo(true)}>
                <span className="video-thumb__play"><FaPlay /></span>
                <span>About Company</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container pillars">
          {pillars.map((p) => (
            <div key={p.title} className="pillar">
              <img src={p.icon} alt="" aria-hidden />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Competencies />
      <Stats />

      <section className="cta" style={{ backgroundImage: 'url(/images/backgrounds/About-Us-Background-Banner-01.jpg)' }}>
        <div className="container center">
          <h2>Get A Free Consultation For Your Solar Project</h2>
          <p>
            Thinking about going solar? Our experienced team at SunPower EPC is here to provide expert advice and
            tailor-made solutions for your residential, commercial, or industrial project. Let’s explore how solar
            energy can benefit you — schedule your free consultation today!
          </p>
          <Link to="/contact" className="btn">Contact Us</Link>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <Tag>Our Team</Tag>
          <h2 className="title">Connect With Our Expert Solar Team</h2>
          <p className="lead">Our dedicated in-house professionals bring 8+ years of experience and technical expertise to every project.</p>
          <div className="team">
            {team.map((m) => (
              <figure key={m.name} className="member">
                <img src={m.image} alt={m.name} loading="lazy" />
                <figcaption><h3>{m.name}</h3><span>{m.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {video && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setVideo(false)}>
          <button type="button" className="modal__close" aria-label="Close video"><FaXmark /></button>
          <div className="modal__frame" onClick={(e) => e.stopPropagation()}>
            <iframe src={youtubeEmbed(company.aboutVideo)} title="About SunPower" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
          </div>
        </div>
      )}
    </>
  )
}
