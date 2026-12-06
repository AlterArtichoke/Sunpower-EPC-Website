import { PiBuildings, PiPhoneCall, PiEnvelopeSimple } from 'react-icons/pi'
import { PageBanner, Tag } from '../components/Common.jsx'
import ContactForm from '../components/ContactForm.jsx'
import usePageTitle from '../usePageTitle.js'
import { company } from '../data/site.jsx'

export default function Contact() {
  usePageTitle('Contact')
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" />
      <section className="section">
        <div className="container split split--center">
          <div className="form-card"><ContactForm /></div>
          <div>
            <Tag>Contact Us</Tag>
            <h2 className="title">Get In Touch With Us</h2>
            <p>For inquiries, consultations, or project discussions, feel free to reach out.</p>
            <ul className="contact-list">
              <li>
                <span className="icon-box"><PiBuildings /></span>
                <div>
                  <h4>Office Location</h4>
                  <a className="underline" href={company.mapLink} target="_blank" rel="noreferrer">{company.address}</a>
                </div>
              </li>
              <li>
                <span className="icon-box"><PiPhoneCall /></span>
                <div>
                  <h4>Calling Support</h4>
                  <a href={`tel:${company.phones[0].tel}`}>{company.phones[0].label}</a> /{' '}
                  <a href={`tel:${company.phones[1].tel}`}>{company.phones[1].label}</a>
                </div>
              </li>
              <li>
                <span className="icon-box"><PiEnvelopeSimple /></span>
                <div>
                  <h4>Email Support</h4>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <div className="map">
        <iframe src={company.mapEmbed} title="Sun Power EPC office location" loading="lazy" />
      </div>
    </>
  )
}
