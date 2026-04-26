'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { formatKES } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cartStore'
import { motion } from 'framer-motion'
import { productImage } from '@/lib/cloudinary'

// Accept any product shape (both mock data and live Supabase rows)
interface ProductCardProps {
  product: {
    id: string
    name: string
    price: number
    category: string
    image_url: string
    stock: number
    sizes: string[]
    [key: string]: any
  }
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem, openCart } = useCartStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      size: product.sizes?.[0] ?? 'One Size',
      image_url: product.image_url,
    })
    openCart()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-off-white dark:bg-charcoal mb-4">
          {product.image_url ? (
            <Image
              src={productImage(product.image_url)}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center">
              <span className="text-[10px] font-bold text-ash uppercase tracking-widest">No Image</span>
            </div>
          )}
          {product.stock < 5 && product.stock > 0 && (
            <span className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
              Low Stock
            </span>
          )}
          {product.stock === 0 && (
            <span className="absolute top-4 left-4 bg-obsidian text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
              Sold Out
            </span>
          )}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="absolute bottom-4 right-4 h-10 w-10 bg-white dark:bg-obsidian flex items-center justify-center rounded-full shadow-lg opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-brand-red hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={20} />
          </button>
        </div>
        <div className="space-y-1">
          <h3 className="text-xs uppercase tracking-widest text-ash group-hover:text-brand-red transition-colors">
            {product.category}
          </h3>
          <h2 className="text-sm font-bold uppercase tracking-wider line-clamp-1">
            {product.name}
          </h2>
          <p className="text-sm font-bold text-brand-red">
            {formatKES(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
