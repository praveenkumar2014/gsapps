import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'brand' | 'muted' | 'outline'
}

export function Badge({ className, tone = 'muted', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium leading-4',
        tone === 'brand' && 'bg-brand-soft text-brand',
        tone === 'muted' && 'bg-surface-2 text-muted',
        tone === 'outline' && 'border border-edge text-muted',
        className,
      )}
      {...props}
    />
  )
}
