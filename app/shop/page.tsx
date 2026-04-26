'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { categories, Category } from '@/lib/data/products'
import ProductCard from '@/components/products/ProductCard'
import { Search, SlidersHorizontal } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import { getLiveProducts } from '@/lib/actions/products'

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getLiveProducts()
        setProducts(data || [])
      } catch (error) {
        console.error('Failed to fetch live products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <section className="bg-charcoal py-24 px-6 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-red via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <AnimateIn>
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">The Equipment</h2>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none">
              SHOP ALL <br /> <span className="text-brand-red">PRODUCTS</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-[72px] z-30 bg-white dark:bg-obsidian border-b border-off-white dark:border-charcoal py-4 px-6 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Categories */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all border-2 ${
                  activeCategory === cat
                    ? 'bg-brand-red border-brand-red text-white'
                    : 'bg-transparent border-transparent text-ash hover:text-obsidian dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="SEARCH PRODUCTS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-off-white dark:bg-charcoal text-obsidian dark:text-white border-none px-12 py-3 text-[10px] font-bold uppercase tracking-widest placeholder:text-ash outline-none focus:ring-2 focus:ring-brand-red"
            />
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ash" />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-ash">
            Showing {filteredProducts.length} Results
          </p>
          <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-brand-red transition-colors">
            <SlidersHorizontal size={14} /> Sort By
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight">No Products Found</h3>
            <p className="text-ash uppercase tracking-widest text-xs">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="text-brand-red font-bold uppercase tracking-widest text-[10px] border-b-2 border-brand-red pb-1"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
