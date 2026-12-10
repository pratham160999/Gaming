import type { Metadata, Viewport } from 'next'
import { Geist, Silkscreen } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const silkscreen = Silkscreen({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-silkscreen' })

export const metadata: Metadata = {
  title: 'Gaming — Insert Coin',
  description: 'A hub for quick browser games, high scores, and arcade classics.',
}

export const viewport: Viewport = {
  themeColor: '#0f1a33',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`bg-background ${geist.variable} ${silkscreen.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
