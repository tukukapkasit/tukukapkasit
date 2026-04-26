import React from 'react'
import Image from 'next/image'
import AnimateIn from '@/components/ui/AnimateIn'
import { heroImage, productImage } from '@/lib/cloudinary'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-obsidian">
        <Image
          src={heroImage('https://images.unsplash.com/photo-1552066334-11885b138127?w=1600&q=80')}
          alt="About hero"
          fill
          className="object-cover opacity-40 grayscale"
        />
        <div className="relative z-10 text-center px-6">
          <AnimateIn>
            <h1 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tight leading-none">
              OUR <span className="text-brand-red">STORY</span>
            </h1>
            <p className="text-silver mt-6 text-sm uppercase tracking-[0.4em]">The Tools Of Self-Mastery</p>
          </AnimateIn>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 max-w-5xl mx-auto space-y-24" id="philosophy">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <AnimateIn className="space-y-8">
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">The Name</h2>
            <h3 className="text-4xl font-black uppercase tracking-tight">TUKUK AP KASIT</h3>
            <p className="text-ash text-lg leading-relaxed font-body">
              In the Kalenjin language of Kenya, <span className="text-brand-red font-bold">&quot;Tukuk ap kasit&quot;</span> translates literally to &quot;The items of the work&quot; or more commonly, <span className="italic">&quot;Tools.&quot;</span>
            </p>
            <p className="text-ash text-lg leading-relaxed font-body">
              But to us, it means much more. It symbolizes the internal equipment every human is born with. We believe you don&apos;t need external validation to achieve greatness. You already have the tools: your mind, your discipline, and your radical belief in yourself.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.2} className="relative aspect-[4/5] bg-charcoal overflow-hidden">
             <Image 
              src={productImage('https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80')} 
              alt="Philosophy image" 
              fill 
              className="object-cover" 
            />
          </AnimateIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <AnimateIn delay={0.2} className="order-2 md:order-1 relative aspect-[4/5] bg-charcoal overflow-hidden">
             <Image 
              src={productImage('https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80')} 
              alt="Mission image" 
              fill 
              className="object-cover grayscale" 
            />
          </AnimateIn>
          <AnimateIn className="order-1 md:order-2 space-y-8">
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">The Mission</h2>
            <h3 className="text-4xl font-black uppercase tracking-tight">Radical Self-Belief</h3>
            <p className="text-ash text-lg leading-relaxed font-body">
              Our mission is to build a uniform for the disciplined. For the ones who wake up at 4 AM. For the ones who work in silence. For the ones who choose consistency over motivation.
            </p>
            <p className="text-ash text-lg leading-relaxed font-body">
              Tukuk ap kasit is not just an e-commerce brand. It is a visual declaration of a lifestyle. When you wear the TK mark, you are signaling to the world—and more importantly, to yourself—that you are in possession of your tools.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-obsidian py-32 px-6 text-center text-white">
        <AnimateIn className="max-w-3xl mx-auto space-y-12">
          <span className="text-6xl font-black text-brand-red italic block">&ldquo;</span>
          <p className="text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight italic">
            &ldquo;THE GREATEST WORK YOU WILL EVER DO IS THE WORK YOU DO ON YOURSELF.&rdquo;
          </p>
          <div className="h-1 w-24 bg-brand-red mx-auto"></div>
          <p className="text-silver uppercase tracking-widest text-xs">The Founder&apos;s Philosophy</p>
        </AnimateIn>
      </section>
    </div>
  )
}
