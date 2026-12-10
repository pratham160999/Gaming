export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
      <a href="/" className="font-mono text-lg text-primary">
        Gaming
      </a>
      <nav aria-label="Main">
        <a href="/#games" className="text-sm text-muted transition-colors hover:text-foreground">
          Games
        </a>
      </nav>
    </header>
  )
}
