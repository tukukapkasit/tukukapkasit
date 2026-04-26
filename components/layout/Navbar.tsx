'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, User } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { cn } from '@/lib/utils'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { totalItems, openCart } = useCartStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        isScrolled || isMobileMenuOpen
          ? 'bg-white/80 dark:bg-obsidian/80 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="relative h-10 w-12 flex items-center justify-center">
             <span className="text-3xl font-black text-brand-red font-display tracking-tighter">T</span>
             <span className="text-3xl font-black text-obsidian dark:text-white font-display -ml-1">K</span>
          </div>
          <div className="hidden md:flex flex-col leading-none">
            <span className="text-sm font-bold uppercase tracking-[0.3em] dark:text-white">Tukuk ap kasit</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                'nav-link text-xs tracking-[0.2em] uppercase',
                pathname === link.href ? 'text-brand-red after:w-full' : ''
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <Link href="/auth" className="text-ash hover:text-obsidian dark:hover:text-white transition-colors">
            <User size={20} strokeWidth={2} />
          </Link>
          
          <button 
            onClick={openCart}
            className="relative text-ash hover:text-obsidian dark:hover:text-white transition-colors"
          >
            <ShoppingBag size={20} strokeWidth={2} />
            {totalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-red text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                {totalItems()}
              </span>
            )}
          </button>

          <button
            className="md:hidden text-obsidian dark:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-white dark:bg-obsidian z-40 p-6 flex flex-col space-y-8 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-2xl font-display uppercase tracking-widest border-b border-off-white dark:border-charcoal pb-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/auth"
            className="text-2xl font-display uppercase tracking-widest border-b border-off-white dark:border-charcoal pb-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Account
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
