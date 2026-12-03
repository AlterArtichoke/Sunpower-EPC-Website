import { Link } from 'react-router-dom'
import { PageBanner } from '../components/Common.jsx'
import usePageTitle from '../usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
      <PageBanner title="Page Not Found" crumb="404" />
      <section className="section">
        <div className="container center">
          <h2 className="title">The page can’t be found.</h2>
          <p className="lead">It looks like nothing was found at this location.</p>
          <Link to="/" className="btn">Back to Home</Link>
        </div>
      </section>
    </>
  )
}
