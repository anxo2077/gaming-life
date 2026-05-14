import { Link } from 'react-router-dom'
import games from '../data/games'

const featured = games.find((g) => g.featured)
const recent = games.filter((g) => !g.featured).slice(0, 3)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="small text-uppercase mb-1 accent" style={{ letterSpacing: '0.1em' }}>Currently Playing</p>
          <h1 className="fw-bold text-white mb-1">{featured.title}</h1>
          <p className="text-secondary mb-4" style={{ maxWidth: 520 }}>{featured.description}</p>
          <div className="d-flex gap-2 flex-wrap">
            <Link to="/reviews" className="btn btn-sm btn-primary">Read Reviews</Link>
            <Link to="/games" className="btn btn-sm btn-outline-secondary">See All Games</Link>
          </div>
        </div>
      </section>

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0 text-white">Recently Played</h5>
          <Link to="/games" className="small accent text-decoration-none">See all &rarr;</Link>
        </div>

        <div className="row g-3">
          {recent.map((game) => (
            <div className="col-md-4" key={game.id}>
              <div className="card h-100 bg-dark border-secondary">
                <img src={game.image} className="card-img-top card-img-game" alt={game.title} />
                <div className="card-body pt-2 pb-3">
                  <h6 className="text-white fw-bold mb-1">{game.title}</h6>
                  <p className="text-secondary small mb-0">{game.genre}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
