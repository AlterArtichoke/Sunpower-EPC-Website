import { Link } from 'react-router-dom'
import { FaRegSquareCheck, FaSolarPanel, FaHeadset } from 'react-icons/fa6'
import { PageBanner } from '../components/Common.jsx'
import TechnologyPartners from '../components/TechnologyPartners.jsx'
import InViewVideo from '../components/InViewVideo.jsx'
import ReelCarousel from '../components/ReelCarousel.jsx'
import HsatSection from '../components/HsatSection.jsx'
import usePageTitle from '../usePageTitle.js'
import { company, products } from '../data/site.jsx'

export default function Product({ product: p }) {
  usePageTitle(p.title)
  const others = products.filter((o) => o.slug !== p.slug)
  const [main, ...pair] = p.gallery

  return (
    <>
      <PageBanner title={p.title} />
      <section className="section">
        <div className="container product">
          <article className="product__main">
            {p.heroVideo ? (
              <InViewVideo
                className="rounded product__hero"
                src={p.heroVideo.src}
                youtube={p.heroVideo.youtube}
                poster={main}
                label={p.title}
              />
            ) : (
              <img className="rounded product__hero" src={main} alt={p.title} />
            )}
            <h2 className="accent-title">{p.headline}</h2>
            <p>{p.intro}</p>

            <h2 className="accent-title">Where Can It Be Used?</h2>
            <p>{p.usage}</p>

            <div className="req">
              <h2 className="accent-title">Requirements To Install:</h2>
              <ul>{p.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>

            <h2 className="accent-title">Subsidy:</h2>
            <p>{p.subsidy}</p>

            <div className="product__pair">
              {pair.map((src) => <img key={src} className="rounded" src={src} alt={p.title} loading="lazy" />)}
            </div>

            {p.videos?.length > 0 && (
              <>
                <h2 className="accent-title">See It In Action:</h2>
                {p.videos.length > 1 && p.videos.every((v) => v.portrait) ? (
                  <ReelCarousel videos={p.videos} />
                ) : (
                <div className="product__videos">
                  {p.videos.map((v) => (
                    <InViewVideo
                      key={v.src || v.youtube}
                      className={`rounded ${v.portrait ? 'is-portrait' : 'is-landscape'}`}
                      src={v.src}
                      youtube={v.youtube}
                      vertical={v.portrait}
                      label={v.title}
                      controls
                    />
                  ))}
                </div>
                )}
              </>
            )}

            <h2 className="accent-title">Benefits:</h2>
            <ul className="checks checks--square">
              {p.benefits.map((b) => <li key={b}><FaRegSquareCheck />{b}</li>)}
            </ul>

            <h2 className="accent-title">Installation Process:</h2>
            <ol className="process">{p.process.map((s) => <li key={s}>{s}</li>)}</ol>

            {p.showHsat && <HsatSection />}

            <TechnologyPartners slug={p.slug} />
          </article>

          <aside className={`product__side ${p.sideVideo ? 'product__side--scroll' : ''}`}>
            <div className="side-box">
              <h3 className="accent-title">Other Products</h3>
              <ul>
                {others.map((o) => (
                  <li key={o.slug}><FaSolarPanel /><Link to={`/${o.slug}`}>{o.title}</Link></li>
                ))}
              </ul>
            </div>
            <div className="side-contact">
              <FaHeadset className="side-contact__icon" />
              <h3>Contact Us</h3>
              {company.phones.map((ph) => <a key={ph.tel} href={`tel:${ph.tel}`}>{ph.label}</a>)}
            </div>
            {p.sideVideo && (
              <InViewVideo
                className="rounded side-video"
                src={p.sideVideo.src}
                youtube={p.sideVideo.youtube}
                vertical
                label={p.sideVideo.title}
                controls
              />
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
