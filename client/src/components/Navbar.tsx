import { Link, NavLink } from 'react-router-dom'
import DotArrow from './DotArrow'

function Navbar() {
  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main">
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="28" height="28" />
          <span>TrackDesk</span>
        </Link>
        <div className="nav-actions">
          <NavLink to="/" end className="nav-link">
            Dashboard
          </NavLink>
          <Link to="/new" className="btn btn-dark">
            <DotArrow />
            New Request
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar