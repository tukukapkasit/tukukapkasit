import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tukuk ap kasit | Premium Tools for Self-Mastery',
  description: 'A cultural African brand symbolizing discipline, belief, and self-mastery. You already have the tools.',
  keywords: ['African Brand', 'Streetwear', 'Luxury Mindset', 'Tukuk ap kasit', 'Self-mastery', 'Discipline'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="antialiased bg-white dark:bg-obsidian text-obsidian dark:text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <CartDrawer />
        <Footer />
      </body>
    </html>
  )
}
