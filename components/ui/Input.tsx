'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2 w-full">
        {label && (
          <label className="block text-[10px] font-bold uppercase tracking-widest text-ash">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full border-none px-6 py-4 text-xs uppercase tracking-widest outline-none transition-all',
            'bg-off-white text-obsidian placeholder:text-ash/60',
            'dark:bg-charcoal dark:text-white dark:placeholder:text-ash',
            'focus:ring-2 focus:ring-brand-red',
            error && 'ring-2 ring-brand-red',
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-[10px] font-bold text-brand-red uppercase tracking-tight">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
