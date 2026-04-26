'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/lib/store/cartStore'
import { formatKES } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { Trash2, Minus, Plus, ArrowLeft, ShoppingBag } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'
import { thumbImage } from '@/lib/cloudinary'

export default function CartPage() {
  const { items, updateQty, removeItem, totalPrice, totalItems } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 space-y-8">
        <AnimateIn className="space-y-6">
          <div className="w-24 h-24 bg-off-white dark:bg-charcoal rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag size={40} className="text-ash" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black uppercase tracking-tight">Your Cart is Empty</h1>
            <p className="text-ash uppercase tracking-widest text-xs">You haven't selected any tools yet.</p>
          </div>
          <Link href="/shop">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </AnimateIn>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-24 px-6 pt-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-12">
          YOUR <span className="text-brand-red">CART</span>
          <span className="text-ash text-xl ml-4 font-bold">({totalItems()} ITEMS)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-8">
            <div className="hidden md:grid grid-cols-12 pb-4 border-b border-off-white dark:border-charcoal text-[10px] font-bold uppercase tracking-[0.3em] text-ash">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-2 text-right"></div>
            </div>

            {items.map((item) => (
              <AnimateIn key={`${item.id}-${item.size}`} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-off-white dark:border-charcoal pb-8">
                {/* Product Info */}
                <div className="col-span-1 md:col-span-6 flex gap-6">
                  <div className="relative h-32 w-24 flex-shrink-0 bg-off-white dark:bg-charcoal overflow-hidden">
                    <Image src={thumbImage(item.image_url)} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-center space-y-2">
                    <h3 className="text-lg font-black uppercase tracking-tight leading-tight">{item.name}</h3>
                    <p className="text-[10px] font-bold text-ash uppercase tracking-widest">Size: {item.size}</p>
                    <p className="text-brand-red font-bold">{formatKES(item.price)}</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="col-span-1 md:col-span-2 flex justify-center">
                  <div className="flex items-center border border-ash/20 bg-white dark:bg-charcoal">
                    <button 
                      onClick={() => updateQty(item.id, item.size, item.quantity - 1)}
                      className="p-2 hover:bg-off-white dark:hover:bg-obsidian transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-6 font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQty(item.id, item.size, item.quantity + 1)}
                      className="p-2 hover:bg-off-white dark:hover:bg-obsidian transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="col-span-1 md:col-span-2 text-right">
                  <p className="text-xl font-black text-brand-red">{formatKES(item.price * item.quantity)}</p>
                </div>

                {/* Remove */}
                <div className="col-span-1 md:col-span-2 text-right">
                  <button 
                    onClick={() => removeItem(item.id, item.size)}
                    className="p-2 text-ash hover:text-brand-red transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </AnimateIn>
            ))}

            <Link href="/shop" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-ash hover:text-brand-red transition-colors">
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-charcoal p-8 space-y-8 text-white sticky top-32">
              <h2 className="text-2xl font-black uppercase tracking-tight border-b border-white/10 pb-4">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-silver">
                  <span>Subtotal</span>
                  <span>{formatKES(totalPrice())}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-silver">
                  <span>Shipping</span>
                  <span className="text-brand-red">FREE</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-silver">
                  <span>Tax</span>
                  <span>KES 0</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                <span className="text-4xl font-black text-brand-red">{formatKES(totalPrice())}</span>
              </div>

              <Link href="/checkout">
                <Button size="lg" className="w-full py-5 text-base mt-4">Proceed To Checkout</Button>
              </Link>

              <div className="space-y-4 pt-4 text-[10px] text-silver uppercase tracking-[0.2em]">
                <p className="flex items-center gap-2">Secure checkout with SSL encryption.</p>
                <div className="flex gap-4">
                  <div className="h-8 w-12 bg-white/5 rounded flex items-center justify-center italic font-black text-[10px] text-white">M-PESA</div>
                  <div className="h-8 w-12 bg-white/5 rounded flex items-center justify-center italic font-black text-[10px] text-white">VISA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
