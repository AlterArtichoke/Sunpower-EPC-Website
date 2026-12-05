import { PageBanner, Tag, Competencies, ProjectCard } from '../components/Common.jsx'
import usePageTitle from '../usePageTitle.js'
import { projects } from '../data/site.jsx'

export default function Projects() {
  usePageTitle('Projects')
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
          <div className="projects-grid">
            {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
        </div>
      </section>
      <Competencies />
    </>
  )
}
