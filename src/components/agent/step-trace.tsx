import { Check, Loader2 } from 'lucide-react'
import type { AgentStep } from '@/lib/agent-types'
import { cn } from '@/lib/utils'

export function StepTrace({ steps }: { steps: AgentStep[] }) {
  return (
    <div className="w-full max-w-[720px] space-y-1.5 rounded-2xl border border-edge bg-surface p-4">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3 text-xs">
          {step.status === 'done' ? (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft">
              <Check className="h-3 w-3 text-brand" strokeWidth={3} />
            </span>
          ) : (
            <Loader2 className="h-5 w-5 animate-spin text-brand" />
          )}
          <span className={cn('font-medium', step.status === 'done' ? 'text-muted' : 'text-fg')}>{step.label}</span>
          <span className="truncate text-muted">{step.detail}</span>
          {step.endedAt && step.startedAt && (
            <span className="ml-auto shrink-0 font-mono text-[10px] text-muted">
              {((step.endedAt - step.startedAt) / 1000).toFixed(1)}s
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
