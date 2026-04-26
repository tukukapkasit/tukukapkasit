'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { formatKES, cn } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cartStore'
import Button from '@/components/ui/Button'
import { ShoppingBag, ChevronLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react'
import { getLiveProductById } from '@/lib/actions/products'
import { heroImage, thumbImage } from '@/lib/cloudinary'

export default function ProductDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState('')
  const { addItem, openCart } = useCartStore()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getLiveProductById(id as string)
        setProduct(data)
        if (data?.sizes?.length > 0) setSelectedSize(data.sizes[0])
      } catch (error) {
        console.error('Failed to fetch live product:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center text-ash uppercase tracking-widest text-xs">Loading Tool...</div>

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-black uppercase">Product Not Found</h1>
          <Button onClick={() => router.push('/shop')}>Back to Shop</Button>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      size: selectedSize,
      image_url: product.image_url,
    })
    openCart()
  }

  return (
    <div className="min-h-screen pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs / Back */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 py-8 text-[10px] font-bold uppercase tracking-[0.2em] text-ash hover:text-brand-red transition-colors"
        >
          <ChevronLeft size={14} /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <AnimateIn className="relative aspect-[3/4] w-full bg-off-white dark:bg-charcoal overflow-hidden">
              <Image
                src={heroImage(product.image_url)}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </AnimateIn>
            <div className="grid grid-cols-2 gap-4">
              {product.images?.map((img: string, idx: number) => (
                <div key={idx} className="relative aspect-square bg-off-white dark:bg-charcoal overflow-hidden">
                  <Image src={thumbImage(img)} alt={`${product.name} ${idx}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col space-y-12">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">
                  {product.category}
                </p>
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
                  {product.name}
                </h1>
                <p className="text-3xl font-black text-brand-red pt-4">
                  {formatKES(product.price)}
                </p>
              </div>

              <p className="text-silver text-sm leading-relaxed max-w-lg font-body">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-4">
              <div className="flex justify-between">
                <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Select Size</label>
                <button className="text-[10px] font-bold uppercase tracking-widest text-brand-red underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'h-12 w-16 flex items-center justify-center text-xs font-bold transition-all border-2',
                      selectedSize === size
                        ? 'bg-obsidian border-obsidian text-white dark:bg-white dark:border-white dark:text-obsidian'
                        : 'border-off-white dark:border-charcoal text-ash hover:border-obsidian dark:hover:border-white'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <Button size="lg" className="w-full py-5 text-base" onClick={handleAddToCart}>
                <ShoppingBag size={20} className="mr-3" /> Add To Cart
              </Button>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-ash">
                  <Truck size={16} className="text-brand-red" /> Fast Delivery
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-ash">
                  <RotateCcw size={16} className="text-brand-red" /> 30-Day Returns
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-ash">
                  <ShieldCheck size={16} className="text-brand-red" /> Secure Payment
                </div>
              </div>
            </div>

            {/* Philosophy Section */}
            <div className="pt-12 border-t border-off-white dark:border-charcoal space-y-6">
              <h3 className="text-xl font-black uppercase tracking-tight">The Philosophy</h3>
              <p className="text-silver italic text-sm leading-relaxed font-body">
                &ldquo;{product.philosophy}&rdquo;
              </p>
              <div className="h-1 w-12 bg-brand-red"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
