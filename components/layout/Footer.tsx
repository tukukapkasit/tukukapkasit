'use client'

import React from 'react'
import Link from 'next/link'
import { Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Shop',
      links: [
        { name: 'All Products', href: '/shop' },
        { name: 'Hoodies', href: '/shop?category=hoodies' },
        { name: 'Tees', href: '/shop?category=tees' },
        { name: 'Accessories', href: '/shop?category=accessories' },
      ],
    },
    {
      title: 'Brand',
      links: [
        { name: 'Our Story', href: '/about' },
        { name: 'Philosophy', href: '/about#philosophy' },
        { name: 'Contact', href: '/contact' },
        { name: 'Journal', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Shipping', href: '#' },
        { name: 'Returns', href: '#' },
        { name: 'Size Guide', href: '#' },
        { name: 'FAQ', href: '#' },
      ],
    },
  ]

  return (
    <footer className="bg-obsidian text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-12 w-14 flex items-center justify-center border-2 border-brand-red">
                <span className="text-3xl font-black text-white font-display -mr-1">T</span>
                <span className="text-3xl font-black text-brand-red font-display">K</span>
              </div>
              <span className="text-xl font-black uppercase tracking-[0.3em]">Tukuk ap kasit</span>
            </Link>
            <p className="text-silver text-sm leading-relaxed max-w-sm font-body">
              More than a brand. A movement of self-mastery and radical belief. You already have the tools within you. We just provide the uniform.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-silver hover:text-brand-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-silver hover:text-brand-red transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-silver hover:text-brand-red transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links Cols */}
          {footerLinks.map((col) => (
            <div key={col.title} className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-red">
                {col.title}
              </h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-silver hover:text-white text-sm transition-colors uppercase tracking-widest"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-12 border-t border-charcoal flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-[0.3em] text-ash">
          <p>© {currentYear} Tukuk ap kasit. All rights reserved.</p>
          <div className="flex items-center space-x-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 hover:text-brand-red transition-colors"
          >
            Back to Top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
