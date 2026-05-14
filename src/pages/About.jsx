const platforms = ['PC', 'PlayStation', 'Mobile']
const genres = ['Survival', 'Co-op', 'Action RPG', 'Horror', 'MOBA']

export default function About() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-white mb-1">
        <i className="bi bi-person accent me-2"></i>About
      </h2>
      <p className="text-secondary mb-5">A little about who is behind this site.</p>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card bg-dark border-secondary text-center p-4 mb-3">
            <i className="bi bi-person-circle accent d-block mb-2" style={{ fontSize: '3rem' }}></i>
            <h5 className="text-white fw-bold mb-0">Anxo</h5>
            <p className="text-secondary small mb-3">Gamer for as long as I can remember, developer by choice</p>
            <a href="https://github.com/anxo2077" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary">
              <i className="bi bi-github me-1"></i>GitHub
            </a>
          </div>

          <div className="card bg-dark border-secondary p-3 mb-3">
            <p className="text-uppercase accent small fw-bold mb-2" style={{ letterSpacing: '0.05em' }}>Platforms</p>
            <div className="d-flex flex-wrap gap-2">
              {platforms.map((p) => (
                <span key={p} className="badge bg-secondary text-white">{p}</span>
              ))}
            </div>
          </div>

          <div className="card bg-dark border-secondary p-3">
            <p className="text-uppercase accent small fw-bold mb-2" style={{ letterSpacing: '0.05em' }}>Favorite Genres</p>
            <div className="d-flex flex-wrap gap-2">
              {genres.map((g) => (
                <span key={g} className="badge bg-secondary text-white">{g}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card bg-dark border-secondary p-4">
            <h5 className="text-white fw-bold mb-4">My Story with Video Games</h5>

            <p className="text-secondary small mb-3" style={{ lineHeight: 1.8 }}>
              I have been playing games for around 15 to 16 years, maybe more. My first game was Transformice, which my
              cousin showed me when I was young. From there it kind of snowballed into everything else.
            </p>
            <p className="text-secondary small mb-3" style={{ lineHeight: 1.8 }}>
              I tend to lean toward souls-like games. I like the parry heavy combat, the difficulty that feels earned, and
              games that do not hold your hand. Sekiro is probably the best example of what I enjoy most in a game.
            </p>
            <p className="text-secondary small mb-3" style={{ lineHeight: 1.8 }}>
              One thing about me is that I have a hard time trying new games. I usually stick to what I know. But when
              something does click I go all in on it. Black Myth is a good example, I waited for it since launch and now
              I play it every chance I get.
            </p>
            <p className="text-secondary small mb-3" style={{ lineHeight: 1.8 }}>
              Outside of gaming I study web development. Minecraft actually influenced one of my university projects,
              a thing called Ankropix that I built based on how I play the game with friends. Both things end up mixing
              more than I expected.
            </p>

            <blockquote className="border-start border-primary border-3 ps-3 mb-0">
              <p className="text-secondary small fst-italic mb-0">
                "If a game makes you want to know what comes next, it is doing its job."
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </div>
  )
}
