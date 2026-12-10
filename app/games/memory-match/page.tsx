import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MemoryGame } from '@/components/memory-game'

export const metadata: Metadata = {
  title: 'Memory Match — Gaming',
  description: 'Flip tiles and find every pair in the fewest moves. Play Memory Match in your browser.',
}

export default function MemoryMatchPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-6 pb-20">
        <div className="flex w-full max-w-[480px] flex-col gap-2">
          <Link href="/#games" className="text-sm text-muted transition-colors hover:text-foreground">
            {'← All games'}
          </Link>
          <h1 className="font-mono text-3xl text-balance">Memory Match</h1>
          <p className="leading-relaxed text-muted">Flip two cards at a time and find every pair in the fewest moves.</p>
        </div>
        <MemoryGame />
      </main>
      <SiteFooter />
    </>
  )
}
