import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hedera Community Sentiment',
  description: 'Real-time sentiment analysis of the Hedera community across social media',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
