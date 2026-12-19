export type Effort = 'Fast' | 'Medium' | 'Deep'

export interface SchemaField {
  name: string
  type: 'string' | 'number' | 'boolean'
}

export interface AgentRequest {
  prompt: string
  effort: Effort
  sites: string[]
  schema: { fields: SchemaField[] }
}

export interface AgentStep {
  label: string
  detail: string
  status: 'in_progress' | 'done'
  startedAt?: number
  endedAt?: number
}

export interface AgentResult {
  rows: Record<string, string>[]
  markdown: string
}

export type AgentStreamEvent =
  | { type: 'step'; step: AgentStep }
  | { type: 'result'; result: AgentResult }
  | { type: 'error'; message: string }

export interface RunRecord {
  id: string
  prompt: string
  effort: Effort
  status: 'completed' | 'failed'
  rows: number
  createdAt: number
}
