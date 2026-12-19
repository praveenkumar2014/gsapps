import {
  BarChart3,
  Bot,
  CircleDot,
  Code2,
  Compass,
  Flame,
  Globe,
  Home,
  KeyRound,
  Library,
  Search,
  Settings,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react'
import { Tooltip } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

const groups: { items: { icon: typeof Home; label: string; active?: boolean }[] }[] = [
  {
    items: [
      { icon: Home, label: 'Overview' },
      { icon: Compass, label: 'Playground' },
      { icon: Library, label: 'Data Library' },
    ],
  },
  {
    items: [
      { icon: Search, label: 'Search' },
      { icon: Globe, label: 'Scrape' },
      { icon: CircleDot, label: 'Crawl' },
      { icon: SlidersHorizontal, label: 'Map' },
      { icon: Code2, label: 'Extract' },
      { icon: Bot, label: 'Agent', active: true },
    ],
  },
  {
    items: [
      { icon: Terminal, label: 'Logs' },
      { icon: BarChart3, label: 'Usage' },
      { icon: KeyRound, label: 'API Keys' },
      { icon: Settings, label: 'Settings' },
    ],
  },
]

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-14 flex-col items-center border-r border-edge bg-ink py-4">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg">
        <Flame className="h-5 w-5 text-brand" fill="currentColor" strokeWidth={1.5} />
      </div>

      <div className="mt-5 flex flex-1 flex-col gap-5">
        {groups.map((group, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            {i > 0 && <div className="mb-1 h-px w-6 bg-edge" />}
            {group.items.map(({ icon: Icon, label, active }) => (
              <Tooltip key={label} content={label}>
                <button
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
                    active
                      ? 'bg-brand-soft text-brand'
                      : 'text-muted hover:bg-surface-2 hover:text-fg',
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={active ? 2.2 : 1.8} />
                </button>
              </Tooltip>
            ))}
          </div>
        ))}
      </div>

      <Tooltip content="Praveen K">
        <button className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
          PK
        </button>
      </Tooltip>
    </aside>
  )
}
