'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import ProductCard from '@/components/products/ProductCard'
import { getLiveProducts } from '@/lib/actions/products'
import { heroImage } from '@/lib/cloudinary'

import AnimateIn from '@/components/ui/AnimateIn'

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getLiveProducts()
        setFeaturedProducts(data?.filter((p: any) => p.featured).slice(0, 4) || [])
      } catch (error) {
        console.error('Failed to fetch featured products:', error)
      }
    }
    fetchFeatured()
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-obsidian">
        <Image
          src={heroImage('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1600&q=80')}
          alt="Tukuk ap kasit hero"
          fill
          priority
          className="object-cover opacity-60 mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <AnimateIn>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-none">
              YOU ALREADY HAVE <br />
              <span className="text-brand-red">THE TOOLS.</span>
            </h1>
            <p className="text-off-white/80 text-lg md:text-xl uppercase tracking-[0.4em] mb-12 max-w-2xl mx-auto font-body">
              Discipline. Belief. Self-Mastery.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto">Shop Now</Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-obsidian">
                  Discover The Story
                </Button>
              </Link>
            </div>
          </AnimateIn>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-0.5 h-12 bg-gradient-to-b from-brand-red to-transparent"></div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">The Collection</h2>
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Tools of the Elite</h3>
          </div>
          <Link href="/shop" className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-brand-red transition-colors">
            View All Products <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Story Teaser */}
      <section className="bg-obsidian py-24 px-6 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimateIn className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0">
            <Image
              src={heroImage('https://images.unsplash.com/photo-1552066334-11885b138127?w=800&q=80')}
              alt="Philosophy image"
              fill
              className="object-cover grayscale"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-red/10 backdrop-blur-xl border border-brand-red/20 hidden md:flex items-center justify-center p-8">
              <span className="text-4xl font-black italic text-brand-red">TK</span>
            </div>
          </AnimateIn>
          <div className="space-y-8">
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">The Philosophy</h2>
            <h3 className="text-4xl md:text-7xl font-black uppercase leading-none">
              TOOLS <br />
              AP <span className="text-brand-red">KASIT</span>
            </h3>
            <p className="text-silver text-lg leading-relaxed max-w-xl font-body">
              "Tukuk ap kasit" translates to "The Tools of the Work". We believe that every individual is born with the tools necessary for greatness. Discipline, consistency, and a radical belief in oneself are not taught—they are uncovered.
            </p>
            <Link href="/about" className="inline-block">
              <Button variant="secondary" className="bg-transparent border-white text-white hover:bg-white hover:text-obsidian">
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>


      {/* Newsletter */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12 bg-charcoal p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-brand-red"></div>
          <div className="relative z-10 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black uppercase text-white">Join the Movement</h2>
            <p className="text-silver text-sm uppercase tracking-widest">Sign up for early access to drops and philosophy series.</p>
          </div>
          <form className="relative z-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="flex-grow bg-obsidian border-ash text-white px-6 py-4 uppercase text-xs tracking-widest placeholder:text-ash"
            />
            <Button className="whitespace-nowrap">Join</Button>
          </form>
        </div>
      </section>
    </div>
  )
}
