export function Hero() {
  return (
    <section className="flex flex-col items-start gap-6 pt-12 md:pt-20">
      <p className="font-mono text-sm text-accent">Player 1 ready</p>
      <h1 className="font-mono text-4xl leading-tight text-balance md:text-6xl">Insert coin to continue</h1>
      <p className="max-w-xl text-lg leading-relaxed text-muted text-pretty">
        Quick-play arcade classics, built for the browser. No downloads, no accounts — just pick a cabinet and start.
      </p>
      <a
        href="#games"
        className="rounded-lg bg-primary px-6 py-3 font-mono text-sm text-primary-foreground transition-transform hover:-translate-y-0.5"
      >
        Press start
      </a>
    </section>
  )
}
