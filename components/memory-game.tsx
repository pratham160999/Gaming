'use client'

import { useEffect, useRef, useState } from 'react'

const SYMBOLS = [
  { glyph: '▼', name: 'down triangle', color: 'text-foreground' },
  { glyph: '♥', name: 'heart', color: 'text-accent' },
  { glyph: '♦', name: 'diamond', color: 'text-primary' },
  { glyph: '♣', name: 'club', color: 'text-foreground' },
  { glyph: '♠', name: 'spade', color: 'text-foreground' },
  { glyph: '●', name: 'circle', color: 'text-accent' },
  { glyph: '▲', name: 'triangle', color: 'text-primary' },
  { glyph: '■', name: 'square', color: 'text-accent' },
] as const

type Card = { id: number; symbol: number }

const MISMATCH_DELAY_MS = 800

function orderedDeck(): Card[] {
  return SYMBOLS.flatMap((_, symbol) => [symbol, symbol]).map((symbol, id) => ({ id, symbol }))
}

function shuffledDeck(): Card[] {
  const deck = orderedDeck()
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function MemoryGame() {
  // Start unshuffled so server and client markup match; every card is face down, so the shuffle on mount is invisible.
  const [deck, setDeck] = useState<Card[]>(orderedDeck)
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<number>>(() => new Set())
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const won = matched.size === SYMBOLS.length
  const locked = flipped.length === 2

  useEffect(() => {
    setDeck(shuffledDeck())
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (!started || won) return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [started, won])

  function flip(index: number) {
    const card = deck[index]
    if (locked || won || flipped.includes(index) || matched.has(card.symbol)) return

    if (!started) setStarted(true)
    const next = [...flipped, index]
    setFlipped(next)
    if (next.length < 2) return

    setMoves((m) => m + 1)
    const [first, second] = next
    if (deck[first].symbol === deck[second].symbol) {
      setMatched((prev) => new Set(prev).add(card.symbol))
      setFlipped([])
    } else {
      timeoutRef.current = setTimeout(() => setFlipped([]), MISMATCH_DELAY_MS)
    }
  }

  function restart() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setDeck(shuffledDeck())
    setFlipped([])
    setMatched(new Set())
    setMoves(0)
    setSeconds(0)
    setStarted(false)
  }

  return (
    <div className="flex w-full max-w-[480px] flex-col gap-4">
      <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm">
        <dl className="flex gap-6">
          <div className="flex gap-2">
            <dt className="text-muted">Moves</dt>
            <dd>{moves}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Pairs</dt>
            <dd>
              {matched.size}/{SYMBOLS.length}
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Time</dt>
            <dd>{formatTime(seconds)}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={restart}
          className="rounded-md border border-border px-3 py-1 text-xs transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Restart
        </button>
      </div>

      <ul className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Memory cards">
        {deck.map((card, index) => {
          const symbol = SYMBOLS[card.symbol]
          const isMatched = matched.has(card.symbol)
          const faceUp = isMatched || flipped.includes(index)
          return (
            <li key={card.id} className="aspect-square perspective-[600px]">
              <button
                type="button"
                onClick={() => flip(index)}
                disabled={isMatched}
                aria-label={faceUp ? `Card ${index + 1}, ${symbol.name}${isMatched ? ', matched' : ''}` : `Card ${index + 1}, face down`}
                className={`relative size-full rounded-lg transition-transform duration-300 transform-3d motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  faceUp ? 'rotate-y-180' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center rounded-lg border-2 border-border bg-card backface-hidden"
                >
                  <span className="font-mono text-lg text-border">?</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 flex rotate-y-180 items-center justify-center rounded-lg border-2 bg-background text-4xl backface-hidden sm:text-5xl ${
                    isMatched ? 'border-primary' : 'border-foreground'
                  } ${symbol.color}`}
                >
                  {symbol.glyph}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <p role="status" className="min-h-6 text-center font-mono text-sm text-primary">
        {won ? `Cleared in ${moves} moves and ${formatTime(seconds)}!` : ''}
      </p>
      {won && (
        <button
          type="button"
          onClick={restart}
          className="self-center rounded-md bg-primary px-5 py-2 font-mono text-sm text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Play again
        </button>
      )}
    </div>
  )
}
