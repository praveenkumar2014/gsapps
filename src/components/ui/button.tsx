import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'ghost' | 'brand' | 'outline'
  size?: 'sm' | 'md' | 'icon'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'ghost', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-40',
          size === 'sm' && 'h-7 px-2.5 text-xs',
          size === 'md' && 'h-9 px-3.5 text-sm',
          size === 'icon' && 'h-9 w-9',
          variant === 'default' && 'bg-surface-2 text-fg hover:bg-edge border border-edge',
          variant === 'ghost' && 'text-muted hover:text-fg hover:bg-surface-2',
          variant === 'brand' && 'bg-brand text-white hover:bg-brand/85',
          variant === 'outline' && 'border border-edge text-fg hover:bg-surface-2',
          className,
        )}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'
