import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { GameGrid } from '@/components/game-grid'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 pb-20">
        <Hero />
        <GameGrid />
      </main>
      <SiteFooter />
    </>
  )
}
