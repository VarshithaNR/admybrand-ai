import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ADmyBRAND AI Suite - Transform Your Marketing with AI',
  description: 'Supercharge your marketing campaigns with our AI-powered suite. Create, optimize, and scale your brand presence with intelligent automation.',
  keywords: 'AI marketing, brand management, marketing automation, AI suite',
  themeColor: '#0f172a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#3b0764]`}>
        {children}
      </body>
    </html>
  )
}