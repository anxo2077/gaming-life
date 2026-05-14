const topList = [
  {
    rank: 1,
    title: 'Minecraft',
    image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000000964/a28a81253e919298beab2295e39a56b7a5140ef15abdb56135655e5c221b2a3a',
    reason: 'Over 10 years and I still come back to it. Most of the time it is just hopping on a server with friends but this game even pushed me to build a university project called Ankropix around it. That says enough.',
  },
  {
    rank: 2,
    title: 'Black Myth: Wukong',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg',
    reason: 'I waited for this one to go on sale from the moment it came out. Finally got it and I am still playing through it. Every boss so far has been a challenge worth doing.',
  },
  {
    rank: 3,
    title: 'Transformice',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/335240/header.jpg',
    reason: 'My first game ever, my cousin introduced me to it. I still open it every now and then. Hard to explain why but it just stuck with me.',
  },
  {
    rank: 4,
    title: 'Sekiro: Shadows Die Twice',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg',
    reason: 'This one fits exactly how I like to play. Parrying and reading the enemy is what I enjoy most in any game and Sekiro does that better than anything else I have tried.',
  },
  {
    rank: 5,
    title: 'League of Legends',
    image: 'https://cdn1.epicgames.com/offer/24b9b5e323bc40eea252a10cdd3b2f10/EGS_LeagueofLegends_RiotGames_S1_2560x1440-47eb328eac5ddd63ebd096ded7d0d5ab',
    reason: 'Four or five years of playing top and jungle. I go through cycles of playing it a lot then not touching it for months. Still always end up coming back.',
  },
]

export default function TopList() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-white mb-1">
        <i className="bi bi-trophy accent me-2"></i>Top 5
      </h2>
      <p className="text-secondary mb-5">The five games that have stuck with me the most.</p>

      <div className="d-flex flex-column gap-3">
        {topList.map((item) => (
          <div className="card bg-dark border-secondary p-3" key={item.rank}>
            <div className="top-item">
              <span className={`top-rank ${item.rank === 1 ? 'gold' : ''}`}>{item.rank}</span>
              <img src={item.image} alt={item.title} />
              <div>
                <h6 className="text-white fw-bold mb-1">{item.title}</h6>
                <p className="text-secondary small mb-0">{item.reason}</p>
              </div>
              {item.rank === 1 && <i className="bi bi-trophy-fill text-warning ms-auto align-self-start"></i>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
