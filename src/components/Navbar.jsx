import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark border-bottom border-secondary sticky-top">
      <div className="container">
        <NavLink className="navbar-brand text-white d-flex align-items-center gap-2" to="/">
          <i className="bi bi-controller accent"></i>
          Gaming Life
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {[['/', 'Home'], ['/games', 'Games'], ['/reviews', 'Reviews'], ['/toplist', 'Top List'], ['/about', 'About']].map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active text-white' : 'text-secondary'}`} to={to}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
