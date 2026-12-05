import { Link } from 'react-router-dom'
import DotArrow from '../components/DotArrow'

function NotFound() {
  return (
    <>
      <h1 className="page-title">404</h1>
      <p className="page-subtitle">That page does not exist.</p>
      <div className="center">
        <Link to="/" className="btn btn-light">
          <DotArrow />
          Back to dashboard
        </Link>
      </div>
    </>
  )
}

export default NotFound