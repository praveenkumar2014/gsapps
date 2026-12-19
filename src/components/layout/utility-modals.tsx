import { useEffect, useRef, useState } from 'react'
import { History, Plug, Terminal, X } from 'lucide-react'

export function IntegrationModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [tab, setTab] = useState<'mcp' | 'cli' | 'api'>('mcp')
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  if (!open) return null

  const snippets = {
    mcp: `npx firecrawl-mcp \\\n  --agent "pricing-tier-scraper" \\\n  --schema ./schema.json`,
    cli: `curl -N https://api.example.com/api/agent/run \\\n  -H "Content-Type: application/json" \\\n  -d '{"prompt":"...","schema":{}}'`,
    api: `const res = await fetch("/api/agent/run", {\n  method: "POST",\n  body: JSON.stringify({ prompt, schema, sites }),\n});\nfor await (const ev of stream(res)) console.log(ev);`,
  }[tab]

  const copy = async () => {
    await navigator.clipboard.writeText(snippets)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1500)
  }

  const tabs: { id: typeof tab; label: string }[] = [
    { id: 'mcp', label: 'MCP' },
    { id: 'cli', label: 'CLI' },
    { id: 'api', label: 'API' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="relative w-full max-w-xl rounded-2xl border border-edge bg-surface p-5 shadow-2xl shadow-black/50">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-tight">Use in your agent</h3>
          <button onClick={() => onOpenChange(false)} className="rounded-md p-1 text-muted hover:bg-surface-2 hover:text-fg">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 flex gap-1 rounded-lg border border-edge bg-surface-2 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === t.id ? 'bg-surface text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-lg border border-edge bg-ink p-4 font-mono text-xs leading-relaxed text-fg">
          {snippets}
        </pre>

        <button
          onClick={copy}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-edge bg-surface-2 py-2 text-xs font-medium text-fg hover:bg-edge"
        >
          <Terminal className="h-3.5 w-3.5" />
          {copied ? 'Copied!' : 'Copy snippet'}
        </button>
      </div>
    </div>
  )
}

export function IntegrationModalTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-full border border-edge bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-surface-2"
    >
      <Plug className="h-3.5 w-3.5 text-brand" />
      Use in your agent
    </button>
  )
}

export function HistoryTrigger({ onClick, count }: { onClick: () => void; count: number }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 rounded-full border border-edge bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-surface-2"
    >
      <History className="h-3.5 w-3.5" />
      History
      {count > 0 && <span className="rounded-full bg-brand-soft px-1.5 text-[10px] text-brand">{count}</span>}
    </button>
  )
}
