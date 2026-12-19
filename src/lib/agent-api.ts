import type { AgentRequest, AgentStreamEvent } from '@/lib/agent-types'

const stepTemplates: { label: string; detail: (req: AgentRequest) => string; duration: number }[] = [
  {
    label: 'Planning query',
    detail: (req) => `Breaking down: "${req.prompt.slice(0, 60)}${req.prompt.length > 60 ? '…' : ''}"`,
    duration: 900,
  },
  {
    label: 'Searching sources',
    detail: (req) => (req.sites.length ? `Querying ${req.sites.length} target ${req.sites.length === 1 ? 'site' : 'sites'}` : 'Scanning the open web'),
    duration: 1100,
  },
  {
    label: 'Scraping pages',
    detail: () => `Fetched ${3 + Math.floor(Math.random() * 5)} pages`,
    duration: 1400,
  },
  {
    label: 'Extracting structured schema',
    detail: (req) =>
      req.schema.fields.length
        ? `Mapping ${req.schema.fields.length} fields (${req.schema.fields.map((f) => f.name).join(', ')})`
        : 'Inferring output shape',
    duration: 1200,
  },
]

function mockRows(req: AgentRequest): Record<string, string>[] {
  const fieldNames = req.schema.fields.length
    ? req.schema.fields.map((f) => f.name)
    : ['name', 'description', 'url']
  const rowCount = req.effort === 'Deep' ? 8 : req.effort === 'Medium' ? 5 : 3
  return Array.from({ length: rowCount }, (_, i) => {
    const row: Record<string, string> = {}
    fieldNames.forEach((name, j) => {
      row[name] = `${name}-${String.fromCharCode(65 + (i + j) % 26)}${i + 1}`
    })
    return row
  })
}

export async function* runAgent(req: AgentRequest): AsyncGenerator<AgentStreamEvent> {
  for (const step of stepTemplates) {
    const started = Date.now()
    yield { type: 'step', step: { label: step.label, detail: step.detail(req), status: 'in_progress' } }
    await new Promise((r) => setTimeout(r, step.duration))
    yield {
      type: 'step',
      step: { label: step.label, detail: step.detail(req), status: 'done', startedAt: started, endedAt: Date.now() },
    }
  }

  const rows = mockRows(req)
  yield {
    type: 'result',
    result: {
      rows,
      markdown: [
        `| ${Object.keys(rows[0] ?? {}).join(' | ')} |`,
        `| ${Object.keys(rows[0] ?? {}).map(() => '---').join(' | ')} |`,
        ...rows.map((r) => `| ${Object.values(r).join(' | ')} |`),
      ].join('\n'),
    },
  }
}
