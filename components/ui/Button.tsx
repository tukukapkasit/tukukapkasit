'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-brand-red text-white hover:bg-brand-red-dark shadow-lg shadow-brand-red/20',
      secondary: 'bg-white text-obsidian border-2 border-obsidian hover:bg-obsidian hover:text-white dark:bg-obsidian dark:text-white dark:border-white dark:hover:bg-white dark:hover:text-obsidian',
      outline: 'bg-transparent border-2 border-ash text-ash hover:border-obsidian hover:text-obsidian dark:hover:border-white dark:hover:text-white',
      ghost: 'bg-transparent text-ash hover:bg-off-white dark:hover:bg-charcoal',
    }

    const sizes = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-8 py-3 text-sm',
      lg: 'px-10 py-4 text-base',
    }

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-bold uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
