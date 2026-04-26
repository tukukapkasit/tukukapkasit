'use client'

import React, { useState } from 'react'
import { useCartStore } from '@/lib/store/cartStore'
import { formatKES, cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { ChevronRight, CreditCard, Smartphone, CheckCircle2, Lock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import AnimateIn from '@/components/ui/AnimateIn'
import { thumbImage } from '@/lib/cloudinary'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState(1) // 1: Info, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa')

  if (items.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-6">
        <h1 className="text-2xl font-black uppercase">Your cart is empty</h1>
        <Link href="/shop">
          <Button>Back to Shop</Button>
        </Link>
      </div>
    )
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) setStep(step + 1)
    else {
      // Mock order completion
      setStep(3)
      clearCart()
    }
  }

  if (step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <AnimateIn className="max-w-md w-full text-center space-y-8">
          <div className="w-24 h-24 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={48} className="text-brand-red" />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-black uppercase tracking-tight">Order Confirmed</h1>
            <p className="text-ash text-sm uppercase tracking-widest leading-relaxed">
              Your tools are being prepared. You will receive a confirmation email shortly.
            </p>
          </div>
          <div className="bg-off-white dark:bg-charcoal p-6 text-left space-y-2">
            <p className="text-[10px] font-bold text-ash uppercase tracking-widest">Order Number</p>
            <p className="font-black uppercase tracking-tight">#TK-827493</p>
          </div>
          <Link href="/" className="block">
            <Button className="w-full">Back to Home</Button>
          </Link>
        </AnimateIn>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-24 px-6 pt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-12">
          {/* Progress */}
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em]">
            <span className={cn(step >= 1 ? 'text-brand-red' : 'text-ash')}>Information</span>
            <ChevronRight size={12} className="text-ash" />
            <span className={cn(step >= 2 ? 'text-brand-red' : 'text-ash')}>Payment</span>
          </div>

          <form onSubmit={handleNext} className="space-y-12">
            {step === 1 ? (
              <AnimateIn className="space-y-8">
                <h2 className="text-2xl font-black uppercase tracking-tight">Delivery Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-1 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">First Name</label>
                    <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                  <div className="col-span-1 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Last Name</label>
                    <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Email Address</label>
                    <input type="email" required className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Shipping Address</label>
                    <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                  <div className="col-span-1 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">City</label>
                    <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                  <div className="col-span-1 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Phone Number (M-Pesa)</label>
                    <input type="tel" required placeholder="0712345678" className="w-full bg-off-white dark:bg-charcoal border-none px-4 py-3" />
                  </div>
                </div>
                <Button size="lg" className="w-full">Continue to Payment</Button>
              </AnimateIn>
            ) : (
              <AnimateIn className="space-y-8">
                <h2 className="text-2xl font-black uppercase tracking-tight">Payment Method</h2>
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mpesa')}
                    className={cn(
                      'w-full p-6 border-2 flex items-center justify-between transition-all',
                      paymentMethod === 'mpesa' ? 'border-brand-red bg-brand-red/5' : 'border-off-white dark:border-charcoal'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <Smartphone className={cn(paymentMethod === 'mpesa' ? 'text-brand-red' : 'text-ash')} />
                      <div className="text-left">
                        <p className="font-bold uppercase tracking-widest text-xs">M-Pesa Express</p>
                        <p className="text-[10px] text-ash uppercase tracking-widest">Pay via mobile money</p>
                      </div>
                    </div>
                    <div className={cn('h-4 w-4 rounded-full border-2 flex items-center justify-center', paymentMethod === 'mpesa' ? 'border-brand-red' : 'border-ash')}>
                      {paymentMethod === 'mpesa' && <div className="h-2 w-2 bg-brand-red rounded-full" />}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={cn(
                      'w-full p-6 border-2 flex items-center justify-between transition-all',
                      paymentMethod === 'card' ? 'border-brand-red bg-brand-red/5' : 'border-off-white dark:border-charcoal'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <CreditCard className={cn(paymentMethod === 'card' ? 'text-brand-red' : 'text-ash')} />
                      <div className="text-left">
                        <p className="font-bold uppercase tracking-widest text-xs">Credit / Debit Card</p>
                        <p className="text-[10px] text-ash uppercase tracking-widest">Secure payment via Stripe</p>
                      </div>
                    </div>
                    <div className={cn('h-4 w-4 rounded-full border-2 flex items-center justify-center', paymentMethod === 'card' ? 'border-brand-red' : 'border-ash')}>
                      {paymentMethod === 'card' && <div className="h-2 w-2 bg-brand-red rounded-full" />}
                    </div>
                  </button>
                </div>

                {paymentMethod === 'mpesa' && (
                  <div className="p-6 bg-off-white dark:bg-charcoal space-y-4">
                    <p className="text-xs uppercase tracking-widest text-ash leading-relaxed">
                      After clicking "Complete Order", you will receive a prompt on your phone to enter your M-Pesa PIN.
                    </p>
                  </div>
                )}

                <div className="flex flex-col gap-4">
                  <Button size="lg" className="w-full">Complete Order</Button>
                  <button type="button" onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-ash hover:text-brand-red">
                    Return to Information
                  </button>
                </div>
              </AnimateIn>
            )}
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="bg-off-white dark:bg-charcoal p-8 sticky top-32 space-y-8">
            <h2 className="text-xl font-black uppercase tracking-tight border-b border-ash/10 pb-4 text-obsidian dark:text-white">In Your Bag</h2>
            
            <div className="space-y-6 max-h-64 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4">
                  <div className="relative h-20 w-16 flex-shrink-0 bg-white overflow-hidden">
                    <Image src={thumbImage(item.image_url)} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-obsidian dark:text-white leading-tight">{item.name}</h4>
                    <p className="text-[9px] font-bold text-ash uppercase tracking-widest mt-1">Size: {item.size} × {item.quantity}</p>
                    <p className="text-xs font-bold text-brand-red mt-1">{formatKES(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-ash/10">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-ash">
                <span>Subtotal</span>
                <span>{formatKES(totalPrice())}</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-ash">
                <span>Shipping</span>
                <span className="text-brand-red">FREE</span>
              </div>
              <div className="flex justify-between items-end pt-4">
                <span className="text-sm font-bold uppercase tracking-widest text-obsidian dark:text-white">Total</span>
                <span className="text-3xl font-black text-brand-red">{formatKES(totalPrice())}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-widest text-ash">
              <Lock size={12} /> Secure encrypted transaction
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
