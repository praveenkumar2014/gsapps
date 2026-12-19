import { useCallback, useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { HistoryTrigger, IntegrationModal, IntegrationModalTrigger } from '@/components/layout/utility-modals'
import { HistoryDrawer } from '@/components/layout/history-drawer'
import { PromptBox } from '@/components/agent/prompt-box'
import { ExamplePrompts } from '@/components/agent/example-prompts'
import { StepTrace } from '@/components/agent/step-trace'
import { ResultsPanel } from '@/components/agent/results-panel'
import { RunCounter } from '@/components/agent/run-counter'
import { runAgent } from '@/lib/agent-api'
import type { AgentRequest, AgentResult, AgentStep, Effort, RunRecord, SchemaField } from '@/lib/agent-types'

const TOTAL_RUNS = 5

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [effort, setEffort] = useState<Effort>('Medium')
  const [sites, setSites] = useState<string[]>([])
  const [schemaFields, setSchemaFields] = useState<SchemaField[]>([])

  const [steps, setSteps] = useState<AgentStep[]>([])
  const [result, setResult] = useState<AgentResult | null>(null)
  const [running, setRunning] = useState(false)
  const [runsLeft, setRunsLeft] = useState(2)
  const [history, setHistory] = useState<RunRecord[]>([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [integrationOpen, setIntegrationOpen] = useState(false)

  const resultsRef = useRef<HTMLDivElement>(null)

  const submit = useCallback(async () => {
    if (!prompt.trim() || running || runsLeft <= 0) return

    const req: AgentRequest = { prompt, effort, sites, schema: { fields: schemaFields } }
    setRunning(true)
    setSteps([])
    setResult(null)
    setRunsLeft((n) => n - 1)

    try {
      for await (const ev of runAgent(req)) {
        if (ev.type === 'step') setSteps((s) => [...s, ev.step])
        if (ev.type === 'result') {
          setResult(ev.result)
          setHistory((h) => [
            {
              id: crypto.randomUUID(),
              prompt,
              effort,
              status: 'completed',
              rows: ev.result.rows.length,
              createdAt: Date.now(),
            },
            ...h,
          ])
        }
      }
    } finally {
      setRunning(false)
    }
  }, [prompt, effort, sites, schemaFields, running, runsLeft])

  useEffect(() => {
    if (result) resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [result])

  return (
    <div className="min-h-screen bg-ink text-fg">
      <Sidebar />
      <Header />

      <main className="pl-14 pt-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4">
          <div className="sticky top-12 z-10 flex w-full items-center justify-center gap-2 bg-ink/80 py-3 backdrop-blur">
            <RunCounter used={TOTAL_RUNS - runsLeft} total={TOTAL_RUNS} />
            <HistoryTrigger onClick={() => setHistoryOpen(true)} count={history.length} />
            <IntegrationModalTrigger onClick={() => setIntegrationOpen(true)} />
          </div>

          <div className="flex min-h-[calc(100vh-8rem)] w-full flex-col items-center justify-center py-8">
            <AnimatePresence mode="wait">
              {!running && !result && (
                <motion.div
                  key="hero"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center"
                >
                  <h1 className="mb-8 text-center text-4xl font-semibold tracking-tight">
                    Ask for <span className="text-brand">any data</span> on the web
                  </h1>
                  <PromptBox
                    value={prompt}
                    onChange={setPrompt}
                    onSubmit={submit}
                    effort={effort}
                    onEffortChange={setEffort}
                    sites={sites}
                    onSitesChange={setSites}
                    schemaFields={schemaFields}
                    onSchemaChange={setSchemaFields}
                    disabled={runsLeft <= 0}
                  />
                  <ExamplePrompts onPick={setPrompt} />
                </motion.div>
              )}

              {(running || result) && (
                <motion.div
                  key="run"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex w-full flex-col items-center gap-4"
                >
                  <h1 className="mb-2 text-center text-2xl font-semibold tracking-tight">
                    Ask for <span className="text-brand">any data</span> on the web
                  </h1>
                  <PromptBox
                    value={prompt}
                    onChange={setPrompt}
                    onSubmit={submit}
                    effort={effort}
                    onEffortChange={setEffort}
                    sites={sites}
                    onSitesChange={setSites}
                    schemaFields={schemaFields}
                    onSchemaChange={setSchemaFields}
                    disabled={running || runsLeft <= 0}
                  />
                  {steps.length > 0 && <StepTrace steps={steps} />}
                  {result && (
                    <div ref={resultsRef} className="flex w-full justify-center">
                      <ResultsPanel result={result} />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <button className="fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform hover:scale-105">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </button>

      <HistoryDrawer open={historyOpen} onClose={() => setHistoryOpen(false)} runs={history} />
      <IntegrationModal open={integrationOpen} onOpenChange={setIntegrationOpen} />
    </div>
  )
}
