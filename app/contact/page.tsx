'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Instagram, Twitter, MessageCircle, Mail, MapPin, Phone } from 'lucide-react'
import AnimateIn from '@/components/ui/AnimateIn'

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent. Our team will contact you soon.')
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-charcoal py-24 px-6 text-white text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <AnimateIn>
            <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">Connect With Us</h2>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none">
              JOIN THE <br /> <span className="text-brand-red">COMMUNITY</span>
            </h1>
          </AnimateIn>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Contact Form */}
        <AnimateIn className="space-y-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-black uppercase tracking-tight">Send a Message</h3>
            <p className="text-ash text-sm uppercase tracking-widest">Whether it's a question about an order or just to share your progress.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Full Name</label>
                <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-6 py-4 text-xs uppercase tracking-widest placeholder:text-ash" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Email Address</label>
                <input type="email" required className="w-full bg-off-white dark:bg-charcoal border-none px-6 py-4 text-xs uppercase tracking-widest placeholder:text-ash" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Subject</label>
              <input type="text" required className="w-full bg-off-white dark:bg-charcoal border-none px-6 py-4 text-xs uppercase tracking-widest placeholder:text-ash" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-ash">Message</label>
              <textarea rows={6} required className="w-full bg-off-white dark:bg-charcoal border-none px-6 py-4 text-xs uppercase tracking-widest placeholder:text-ash resize-none"></textarea>
            </div>
            <Button size="lg" className="w-full">Send Message</Button>
          </form>
        </AnimateIn>

        {/* Info & Socials */}
        <div className="space-y-16">
          <AnimateIn delay={0.2} className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-3xl font-black uppercase tracking-tight">Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-brand-red flex items-center justify-center text-white shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">Email</p>
                    <p className="font-bold uppercase tracking-widest">mastery@tukukapkasit.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-brand-red flex items-center justify-center text-white shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">Phone / WhatsApp</p>
                    <p className="font-bold uppercase tracking-widest">+254 700 000 000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-brand-red flex items-center justify-center text-white shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">HQ</p>
                    <p className="font-bold uppercase tracking-widest">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-black uppercase tracking-tight">The Digital Space</h3>
              <div className="flex gap-4">
                <a href="#" className="h-14 w-14 bg-obsidian flex items-center justify-center text-white hover:bg-brand-red transition-all">
                  <Instagram size={24} />
                </a>
                <a href="#" className="h-14 w-14 bg-obsidian flex items-center justify-center text-white hover:bg-brand-red transition-all">
                  <Twitter size={24} />
                </a>
                <a href="#" className="h-14 w-14 bg-brand-red flex items-center justify-center text-white hover:bg-obsidian transition-all">
                  <MessageCircle size={24} />
                </a>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ash">Follow for the philosophy. Stay for the tools.</p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.4} className="bg-brand-red p-12 text-white space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <MessageCircle size={120} />
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight leading-none">Need Immediate <br /> Assistance?</h3>
            <p className="text-white/80 text-sm uppercase tracking-widest leading-relaxed">Our support team is available on WhatsApp for real-time order tracking and inquiries.</p>
            <Button variant="secondary" className="bg-white text-brand-red border-white hover:bg-obsidian hover:text-white">
              Chat on WhatsApp
            </Button>
          </AnimateIn>
        </div>
      </section>
    </div>
  )
}
