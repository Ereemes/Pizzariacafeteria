'use client'

import { forwardRef, ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

    const variants = {
      primary: 'bg-encanto-green text-encanto-cream hover:bg-encanto-greenMid focus:ring-encanto-green',
      secondary:
        'border-2 border-encanto-green text-encanto-green hover:bg-encanto-green hover:text-encanto-cream focus:ring-encanto-green',
      gold: 'bg-encanto-gold text-white hover:opacity-90 focus:ring-encanto-gold',
      ghost: 'text-encanto-green hover:bg-encanto-green/10 focus:ring-encanto-green',
    }

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    }

    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
