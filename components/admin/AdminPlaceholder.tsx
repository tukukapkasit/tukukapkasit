'use client'

import React from 'react'

export default function AdminPlaceholder({ title }: { title: string }) {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-xs font-bold text-brand-red tracking-[0.5em] uppercase">Management</h2>
        <h1 className="text-4xl font-black uppercase tracking-tight">{title}</h1>
      </div>
      <div className="bg-white dark:bg-charcoal p-12 border border-white/5 text-center">
        <p className="text-ash uppercase tracking-widest text-xs italic">
          The {title} module is coming soon.
        </p>
      </div>
    </div>
  )
}
