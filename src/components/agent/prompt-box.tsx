import { useState, useRef, useEffect } from 'react'
import { ArrowUp, Braces, Gauge, Plus, Sparkles, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from '@/components/ui/dropdown'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { Effort, SchemaField } from '@/lib/agent-types'
import { cn } from '@/lib/utils'

const EFFORTS: Effort[] = ['Fast', 'Medium', 'Deep']

export function PromptBox({
  value,
  onChange,
  onSubmit,
  effort,
  onEffortChange,
  sites,
  onSitesChange,
  schemaFields,
  onSchemaChange,
  disabled,
}: {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  effort: Effort
  onEffortChange: (e: Effort) => void
  sites: string[]
  onSitesChange: (s: string[]) => void
  schemaFields: SchemaField[]
  onSchemaChange: (f: SchemaField[]) => void
  disabled?: boolean
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [rawJson, setRawJson] = useState('')

  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  const canSubmit = value.trim().length > 0 && !disabled

  return (
    <div className="w-full max-w-[720px] rounded-2xl border border-edge bg-surface shadow-2xl shadow-black/40 transition-colors focus-within:border-brand/50">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && canSubmit) {
            e.preventDefault()
            onSubmit()
          }
        }}
        placeholder="What are you looking for?"
        rows={2}
        disabled={disabled}
        className="w-full resize-none bg-transparent px-4 pt-4 text-[15px] leading-relaxed text-fg placeholder:text-muted/60 outline-none"
      />

      <div className="flex items-center justify-between gap-2 px-3 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <EngineSelector />
          <SitesPopover sites={sites} onSitesChange={onSitesChange} />
          <SchemaDialog schemaFields={schemaFields} onSchemaChange={onSchemaChange} rawJson={rawJson} setRawJson={setRawJson} />
          <EffortSelector effort={effort} onEffortChange={onEffortChange} />
          <ProviderPill />
        </div>

        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all',
            canSubmit ? 'bg-brand text-white hover:bg-brand/85' : 'bg-surface-2 text-muted',
          )}
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}

function EngineSelector() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-fg hover:bg-surface-2">
          <Sparkles className="h-3.5 w-3.5 text-brand" />
          Spark 2
          <Badge tone="brand" className="px-1.5 py-0 text-[9px]">New</Badge>
        </button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Spark 2</DropdownItem>
        <DropdownItem>Spark 1.5</DropdownItem>
      </DropdownContent>
    </Dropdown>
  )
}

function SitesPopover({ sites, onSitesChange }: { sites: string[]; onSitesChange: (s: string[]) => void }) {
  const [input, setInput] = useState('')

  const add = () => {
    const v = input.trim().replace(/^https?:\/\//, '').replace(/\/$/, '')
    if (v && !sites.includes(v)) onSitesChange([...sites, v])
    setInput('')
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-fg">
          <Plus className="h-3.5 w-3.5" />
          Sites{sites.length > 0 && <span className="text-brand">({sites.length})</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="mb-2 text-xs font-medium text-fg">Target sites</p>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
            placeholder="example.com"
            className="flex-1 rounded-lg border border-edge bg-surface-2 px-2.5 py-1.5 text-xs text-fg placeholder:text-muted/60 outline-none focus:border-brand/50"
          />
          <Button size="sm" variant="default" onClick={add}>Add</Button>
        </div>
        {sites.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {sites.map((s) => (
              <span key={s} className="flex items-center gap-1 rounded-md bg-surface-2 px-2 py-1 text-[11px] text-fg">
                {s}
                <button onClick={() => onSitesChange(sites.filter((x) => x !== s))} className="text-muted hover:text-brand">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

function SchemaDialog({
  schemaFields,
  onSchemaChange,
  rawJson,
  setRawJson,
}: {
  schemaFields: SchemaField[]
  onSchemaChange: (f: SchemaField[]) => void
  rawJson: string
  setRawJson: (s: string) => void
}) {
  const [mode, setMode] = useState<'visual' | 'raw'>('visual')

  const syncFromRaw = () => {
    try {
      const parsed = JSON.parse(rawJson)
      if (Array.isArray(parsed.fields)) onSchemaChange(parsed.fields)
    } catch {
      // ignore malformed JSON
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-fg">
          <Braces className="h-3.5 w-3.5" />
          Schema{schemaFields.length > 0 && <span className="text-brand">({schemaFields.length})</span>}
        </button>
      </DialogTrigger>
      <DialogContent title="Output Schema">
        <div className="mb-3 flex gap-1 rounded-lg border border-edge bg-surface-2 p-1">
          {(['visual', 'raw'] as const).map((m) => (
            <button
              key={m}
              onClick={() => {
                if (m === 'raw') setRawJson(JSON.stringify({ fields: schemaFields }, null, 2))
                if (m === 'visual') syncFromRaw()
                setMode(m)
              }}
              className={`flex-1 rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors ${
                mode === m ? 'bg-surface text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {m} JSON
            </button>
          ))}
        </div>

        {mode === 'visual' ? (
          <div className="space-y-2">
            {schemaFields.map((f, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={f.name}
                  onChange={(e) => {
                    const next = [...schemaFields]
                    next[i] = { ...f, name: e.target.value }
                    onSchemaChange(next)
                  }}
                  placeholder="field name"
                  className="flex-1 rounded-lg border border-edge bg-surface-2 px-2.5 py-1.5 text-xs text-fg outline-none focus:border-brand/50"
                />
                <select
                  value={f.type}
                  onChange={(e) => {
                    const next = [...schemaFields]
                    next[i] = { ...f, type: e.target.value as SchemaField['type'] }
                    onSchemaChange(next)
                  }}
                  className="rounded-lg border border-edge bg-surface-2 px-2 py-1.5 text-xs text-fg outline-none focus:border-brand/50"
                >
                  <option value="string">string</option>
                  <option value="number">number</option>
                  <option value="boolean">boolean</option>
                </select>
                <button onClick={() => onSchemaChange(schemaFields.filter((_, j) => j !== i))} className="px-2 text-muted hover:text-brand">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Button size="sm" variant="default" onClick={() => onSchemaChange([...schemaFields, { name: '', type: 'string' }])}>
              <Plus className="h-3.5 w-3.5" /> Add field
            </Button>
          </div>
        ) : (
          <textarea
            value={rawJson}
            onChange={(e) => setRawJson(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-edge bg-ink p-3 font-mono text-xs text-fg outline-none focus:border-brand/50"
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function EffortSelector({ effort, onEffortChange }: { effort: Effort; onEffortChange: (e: Effort) => void }) {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-muted hover:bg-surface-2 hover:text-fg">
          <Gauge className="h-3.5 w-3.5" />
          {effort}
        </button>
      </DropdownTrigger>
      <DropdownContent>
        {EFFORTS.map((e) => (
          <DropdownItem key={e} onClick={() => onEffortChange(e)} className={e === effort ? 'text-brand' : ''}>
            {e}
          </DropdownItem>
        ))}
      </DropdownContent>
    </Dropdown>
  )
}

function ProviderPill() {
  const [provider, setProvider] = useState('Alexandria')
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand hover:bg-brand/20">
          {provider}
        </button>
      </DropdownTrigger>
      <DropdownContent>
        {['Alexandria', 'Common Crawl', 'None'].map((p) => (
          <DropdownItem key={p} onClick={() => setProvider(p)} className={p === provider ? 'text-brand' : ''}>
            {p}
          </DropdownItem>
        ))}
      </DropdownContent>
    </Dropdown>
  )
}
