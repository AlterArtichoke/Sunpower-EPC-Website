import { PageBanner, Tag, Competencies, ProjectCard } from '../components/Common.jsx'
import usePageTitle from '../usePageTitle.js'
import { projects } from '../data/site.jsx'

// "75 MWp" → 75000, "1500 kWp" / "300 KW" → 1500 / 300 (all in kW)
const toKw = (capacity) => {
  const m = /([\d.,]+)\s*(MW|KW)/i.exec(capacity)
  if (!m) return 0
  const n = parseFloat(m[1].replace(/,/g, ''))
  return m[2].toUpperCase() === 'MW' ? n * 1000 : n
}

/*
 * Bento layout: each row is one wide tile + one narrow tile, the wide one switching sides.
 * The biggest projects always get the wide tiles. With an odd number of projects,
 * the last row holds three equal narrow tiles so nothing is left alone.
 */
function bentoLayout(list) {
  const sorted = [...list].sort((a, b) => toKw(b.capacity) - toKw(a.capacity))
  const pairRows = list.length % 2 ? (list.length - 3) / 2 : list.length / 2
  const wide = sorted.slice(0, pairRows)
  const narrow = sorted.slice(pairRows)
  const tiles = []
  for (let r = 0; r < pairRows; r++) {
    const w = { ...wide[r], wide: true }
    const n = narrow[r]
    tiles.push(...(r % 2 === 0 ? [w, n] : [n, w]))
  }
  tiles.push(...narrow.slice(pairRows)) // remaining narrow tiles (the row of three)
  // On tablets (2 columns), a narrow tile left on its own at the end stretches across
  let run = 0
  for (let i = tiles.length - 1; i >= 0 && !tiles[i].wide; i--) run++
  if (run % 2) tiles[tiles.length - 1] = { ...tiles[tiles.length - 1], fillOnTablet: true }
  return tiles
}

export default function Projects() {
  usePageTitle('Projects')
  const tiles = bentoLayout(projects)

  return (
    <>
      <PageBanner title="Our Projects" crumb="Projects" />
      <section className="section">
        <div className="container center">
          <Tag>Our Projects</Tag>
          <h2 className="title">Our Notable Projects</h2>
          <p className="lead">
            We have successfully executed over 7,000+ solar projects across various industries. Some of our key
            installations include
          </p>
          <div className="projects-bento">
            {tiles.map((p) => (
              <ProjectCard
                key={p.name}
                p={p}
                className={`${p.wide ? 'is-wide' : ''} ${p.fillOnTablet ? 'is-fill-tablet' : ''}`}
              />
            ))}
          </div>
        </div>
      </section>
      <Competencies />
    </>
  )
}
