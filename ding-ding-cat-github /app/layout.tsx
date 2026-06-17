import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ding Ding Cat Sticker Generator - TramPlus',
  description: 'AI-powered festival sticker generator. where engineering excellence meets education.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
