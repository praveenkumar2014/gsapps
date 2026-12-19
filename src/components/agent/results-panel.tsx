import { useState } from 'react'
import { Check, Copy, Download, FileJson, FileText, Table } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AgentResult } from '@/lib/agent-types'
import { cn } from '@/lib/utils'

type View = 'table' | 'json' | 'markdown'

export function ResultsPanel({ result }: { result: AgentResult }) {
  const [view, setView] = useState<View>('table')
  const [copied, setCopied] = useState(false)

  const json = JSON.stringify(result.rows, null, 2)
  const columns = Object.keys(result.rows[0] ?? {})

  const copy = async () => {
    const payload = view === 'table' ? json : view === 'json' ? json : result.markdown
    await navigator.clipboard.writeText(payload)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const download = (kind: 'csv' | 'json') => {
    const content = kind === 'json' ? json : toCsv(columns, result.rows)
    const blob = new Blob([content], { type: kind === 'json' ? 'application/json' : 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agent-results.${kind}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const tabs: { id: View; label: string; icon: typeof Table }[] = [
    { id: 'table', label: 'Table', icon: Table },
    { id: 'json', label: 'JSON', icon: FileJson },
    { id: 'markdown', label: 'Markdown', icon: FileText },
  ]

  return (
    <div className="w-full max-w-[720px] overflow-hidden rounded-2xl border border-edge bg-surface">
      <div className="flex items-center justify-between border-b border-edge px-3 py-2">
        <div className="flex gap-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                view === id ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg',
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <Button size="sm" variant="ghost" onClick={copy}>
            {copied ? <Check className="h-3.5 w-3.5 text-brand" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => download('csv')}>
            <Download className="h-3.5 w-3.5" /> CSV
          </Button>
          <Button size="sm" variant="ghost" onClick={() => download('json')}>
            <Download className="h-3.5 w-3.5" /> JSON
          </Button>
        </div>
      </div>

      <div className="max-h-[400px] overflow-auto">
        {view === 'table' && (
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-surface-2 text-muted">
              <tr>
                {columns.map((c) => (
                  <th key={c} className="px-4 py-2.5 font-medium">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, i) => (
                <tr key={i} className="border-t border-edge-soft hover:bg-surface-2/50">
                  {columns.map((c) => (
                    <td key={c} className="px-4 py-2.5 text-fg">{row[c]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {view === 'json' && (
          <pre className="p-4 font-mono text-xs leading-relaxed text-fg">{json}</pre>
        )}

        {view === 'markdown' && (
          <pre className="whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed text-fg">{result.markdown}</pre>
        )}
      </div>
    </div>
  )
}

function toCsv(columns: string[], rows: Record<string, string>[]) {
  const escape = (v: string) => `"${v.replace(/"/g, '""')}"`
  return [
    columns.map(escape).join(','),
    ...rows.map((r) => columns.map((c) => escape(r[c] ?? '')).join(',')),
  ].join('\n')
}
