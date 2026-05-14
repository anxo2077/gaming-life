import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-dark border-top border-secondary mt-5 py-4 text-secondary">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3 mb-md-0">
            <p className="text-white fw-semibold mb-1">
              <i className="bi bi-controller me-2 accent"></i>Gaming Life
            </p>
            <p className="small mb-0">A personal space about the games I enjoy.</p>
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <ul className="list-unstyled d-flex flex-wrap gap-3 mb-0 small">
              {[['/', 'Home'], ['/games', 'Games'], ['/reviews', 'Reviews'], ['/toplist', 'Top List'], ['/about', 'About']].map(([to, label]) => (
                <li key={to}><Link to={to} className="text-secondary text-decoration-none">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-md-4 d-flex justify-content-md-end">
            <a href="https://github.com/anxo2077" target="_blank" rel="noreferrer" className="text-secondary fs-5">
              <i className="bi bi-github"></i>
            </a>
          </div>
        </div>
        <hr className="border-secondary mt-3 mb-2" />
        <p className="text-center small mb-0">2025 Gaming Life</p>
      </div>
    </footer>
  )
}
