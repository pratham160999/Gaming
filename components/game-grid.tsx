const games = [
  { title: 'Snake', genre: 'Classic', description: 'Eat, grow, and try not to bite your own tail.' },
  { title: 'Tic-Tac-Toe', genre: 'Puzzle', description: 'Three in a row against a friend or the computer.' },
  { title: 'Memory Match', genre: 'Cards', description: 'Flip tiles and find every pair in the fewest moves.' },
  { title: 'Breakout', genre: 'Arcade', description: 'Bounce the ball and clear the wall of bricks.' },
]

export function GameGrid() {
  return (
    <section id="games" aria-labelledby="games-heading" className="flex flex-col gap-6 scroll-mt-8">
      <h2 id="games-heading" className="font-mono text-2xl">
        Select a game
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {games.map((game) => (
          <li key={game.title} className="flex flex-col gap-2 rounded-lg border border-border bg-card p-6">
            <span className="font-mono text-xs text-accent">{game.genre}</span>
            <h3 className="text-xl font-semibold">{game.title}</h3>
            <p className="leading-relaxed text-muted">{game.description}</p>
            <span className="mt-2 font-mono text-xs text-primary">Coming soon</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
