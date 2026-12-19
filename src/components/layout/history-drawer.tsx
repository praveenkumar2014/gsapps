import { Clock, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { RunRecord } from '@/lib/agent-types'

export function HistoryDrawer({ open, onClose, runs }: { open: boolean; onClose: () => void; runs: RunRecord[] }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-edge bg-surface shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between border-b border-edge px-5 py-4">
          <h3 className="text-sm font-semibold tracking-tight">Run History</h3>
          <button onClick={onClose} className="rounded-md p-1 text-muted hover:bg-surface-2 hover:text-fg">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {runs.length === 0 && (
            <p className="px-1 py-8 text-center text-xs text-muted">No runs yet. Submit a prompt to get started.</p>
          )}
          {runs.map((run) => (
            <div key={run.id} className="rounded-xl border border-edge bg-ink p-3.5">
              <div className="flex items-start justify-between gap-3">
                <p className="line-clamp-2 text-xs font-medium leading-relaxed text-fg">{run.prompt}</p>
                <Badge tone={run.status === 'completed' ? 'brand' : 'muted'}>{run.status}</Badge>
              </div>
              <div className="mt-2 flex items-center gap-2 text-[11px] text-muted">
                <Clock className="h-3 w-3" />
                {new Date(run.createdAt).toLocaleString()}
                <span>·</span>
                {run.rows} rows
                <span>·</span>
                {run.effort}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
