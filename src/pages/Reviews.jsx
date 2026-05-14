
const reviews = [
  {
    id: 1,
    title: 'Minecraft',
    image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000000964/a28a81253e919298beab2295e39a56b7a5140ef15abdb56135655e5c221b2a3a',
    pros: ['Servers with friends make it almost infinitely replayable', 'Still getting updates after all these years', 'Easy to jump in for an hour or an entire day'],
    cons: ['Can feel directionless if you go in with no idea what to do', 'Gets repetitive without mods after a while'],
    body: `I have been playing Minecraft for over 10 years and I honestly do not know how. Most of that time has been on servers with friends, just building stuff, doing events, messing around. It never really feels like the same game twice because the experience depends entirely on who you are playing with.

At some point it went beyond just playing. I ended up building a project for university called Ankropix that was directly inspired by Minecraft. That is probably the best way I can describe how much this game has been part of my life.

If you have never played it, the first few hours might feel confusing. But once you find your thing, whether that is building, survival, or just exploring, it clicks and it is hard to put down.`,
  },
  {
    id: 2,
    title: 'Sekiro: Shadows Die Twice',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg',
    pros: ['The parry system is the most satisfying combat I have played', 'Every boss teaches you something new', 'Difficulty feels fair once you understand how it works'],
    cons: ['No co-op, which some people will miss', 'If you have no patience for dying repeatedly it is not for you'],
    body: `Sekiro is exactly the type of game I gravitate toward. I like parrying, I like reading enemies, and I like when a game makes you feel like you earned every win. This one does all of that.

The first few hours are rough. You will die a lot and it might feel unfair. But once the combat system clicks, which it does eventually, it becomes one of those games where losing is part of the fun because you can see yourself getting better each attempt.

The setting is also just really well done. Feudal Japan with that level of detail in the environments and enemy design makes every area feel like it belongs in the world.`,
  },
  {
    id: 3,
    title: 'Left 4 Dead 2',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/550/header.jpg',
    pros: ['With a full group of friends it is one of the most fun games out there', 'No two runs feel the same', 'Still has an active community after all these years'],
    cons: ['Playing solo or with strangers is a completely different experience', 'Graphics have not aged well'],
    body: `This is a game I only really open when I have friends to play with. That is not a criticism, it is just how it works best. We hop in, pick a campaign, and somehow every run ends up being memorable even when we have played the same map a dozen times.

What keeps it from getting old is the director AI. It adjusts how many enemies spawn and what type based on how the group is doing. So if you are having an easy run it throws more at you, and if you are struggling it gives you a little room to breathe.

The fact that people are still making custom maps and mods for this game in 2025 says a lot about how much it stuck with people.`,
  },
]

export default function Reviews() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-white mb-1">
        <i className="bi bi-chat-square-text accent me-2"></i>Reviews
      </h2>
      <p className="text-secondary mb-5">My thoughts on some of the games I have enjoyed the most.</p>

      <div className="d-flex flex-column gap-4">
        {reviews.map((r) => (
          <div className="card bg-dark border-secondary" key={r.id}>
            <div className="row g-0">
              <div className="col-md-3">
                <img src={r.image} alt={r.title} className="img-fluid rounded-start h-100" style={{ objectFit: 'cover', minHeight: 180 }} />
              </div>
              <div className="col-md-9">
                <div className="card-body">
                  <h4 className="text-white fw-bold mb-3">{r.title}</h4>

                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="p-2 rounded border-start border-success border-3 bg-black bg-opacity-25">
                        <p className="small fw-bold text-success mb-1">The Good</p>
                        <ul className="list-unstyled small text-secondary mb-0">
                          {r.pros.map((p, i) => <li key={i}>- {p}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-2 rounded border-start border-danger border-3 bg-black bg-opacity-25">
                        <p className="small fw-bold text-danger mb-1">The Bad</p>
                        <ul className="list-unstyled small text-secondary mb-0">
                          {r.cons.map((c, i) => <li key={i}>- {c}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {r.body.split('\n\n').map((p, i) => (
                    <p key={i} className="small text-secondary mb-2">{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
