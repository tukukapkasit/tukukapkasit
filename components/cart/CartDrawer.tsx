'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store/cartStore'
import { formatKES, cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { thumbImage } from '@/lib/cloudinary'

const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQty, removeItem, totalPrice } = useCartStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-obsidian/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-obsidian z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 flex items-center justify-between border-b border-off-white dark:border-charcoal">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-brand-red" />
                <h2 className="text-xl font-black uppercase tracking-tight">Your Tools</h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-off-white dark:hover:bg-charcoal rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-off-white dark:bg-charcoal rounded-full flex items-center justify-center">
                    <ShoppingBag size={32} className="text-ash" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold uppercase tracking-widest">Cart is Empty</h3>
                    <p className="text-ash text-xs uppercase tracking-widest">You haven't selected your tools yet.</p>
                  </div>
                  <Button onClick={closeCart} variant="outline">Continue Shopping</Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4">
                    <div className="relative h-24 w-20 flex-shrink-0 bg-off-white dark:bg-charcoal overflow-hidden">
                      <Image
                        src={thumbImage(item.image_url)}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold uppercase tracking-wider leading-tight pr-4">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-ash hover:text-brand-red transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-[10px] font-bold text-ash uppercase tracking-widest">
                        Size: {item.size}
                      </p>
                      <div className="flex justify-between items-center pt-2">
                        <div className="flex items-center border border-ash/20">
                          <button
                            onClick={() => updateQty(item.id, item.size, item.quantity - 1)}
                            className="p-1 hover:bg-off-white dark:hover:bg-charcoal transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.id, item.size, item.quantity + 1)}
                            className="p-1 hover:bg-off-white dark:hover:bg-charcoal transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <p className="text-sm font-bold text-brand-red">
                          {formatKES(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-off-white dark:border-charcoal space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold uppercase tracking-widest text-ash">Subtotal</span>
                  <span className="text-2xl font-black text-brand-red">{formatKES(totalPrice())}</span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <Link href="/cart" onClick={closeCart}>
                    <Button variant="outline" className="w-full">View Cart</Button>
                  </Link>
                  <Link href="/checkout" onClick={closeCart}>
                    <Button className="w-full">Checkout</Button>
                  </Link>
                </div>
                <p className="text-[10px] text-center text-ash uppercase tracking-[0.2em]">
                  Shipping and taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
