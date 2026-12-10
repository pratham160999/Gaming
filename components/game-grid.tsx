import Link from 'next/link'

type Game = { title: string; genre: string; description: string; href?: string }

const games: Game[] = [
  { title: 'Snake', genre: 'Classic', description: 'Eat, grow, and try not to bite your own tail.' },
  { title: 'Tic-Tac-Toe', genre: 'Puzzle', description: 'Three in a row against a friend or the computer.' },
  {
    title: 'Memory Match',
    genre: 'Cards',
    description: 'Flip tiles and find every pair in the fewest moves.',
    href: '/games/memory-match',
  },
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
          <li
            key={game.title}
            className={`relative flex flex-col gap-2 rounded-lg border bg-card p-6 ${
              game.href ? 'border-primary transition-transform focus-within:-translate-y-1 hover:-translate-y-1' : 'border-border'
            }`}
          >
            <span className="font-mono text-xs text-accent">{game.genre}</span>
            <h3 className="text-xl font-semibold">
              {game.href ? (
                <Link href={game.href} className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none">
                  {game.title}
                </Link>
              ) : (
                game.title
              )}
            </h3>
            <p className="leading-relaxed text-muted">{game.description}</p>
            <span className="mt-2 font-mono text-xs text-primary" aria-hidden={game.href ? 'true' : undefined}>
              {game.href ? 'Play now →' : 'Coming soon'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
