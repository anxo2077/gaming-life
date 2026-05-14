import games from '../data/games'

export default function Games() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-white mb-1">
        <i className="bi bi-grid accent me-2"></i>Games
      </h2>
      <p className="text-secondary mb-4">All the games I have played so far.</p>

      <div className="row g-3">
        {games.map((game) => (
          <div className="col-sm-6 col-lg-4" key={game.id}>
            <div className="card h-100 bg-dark border-secondary">
              <img src={game.image} className="card-img-top card-img-game" alt={game.title} />
              <div className="card-body pt-2">
                <h6 className="text-white fw-bold mb-0">{game.title}</h6>
                <p className="text-secondary small mb-1">{game.developer} &middot; {game.year}</p>
                <p className="text-secondary small mb-0">{game.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
