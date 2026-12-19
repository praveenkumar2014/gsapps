import { Bell, ChevronDown, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from '@/components/ui/dropdown'

export function Header() {
  return (
    <header className="fixed inset-x-0 left-14 top-0 z-20 flex h-12 items-center justify-between border-b border-edge bg-ink/80 px-4 backdrop-blur">
      <Dropdown>
        <DropdownTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-fg hover:bg-surface-2">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-brand" />
            Personal Team
            <ChevronDown className="h-3.5 w-3.5 text-muted" />
          </button>
        </DropdownTrigger>
        <DropdownContent align="start">
          <DropdownItem>Personal Team</DropdownItem>
          <DropdownItem>New Workspace</DropdownItem>
        </DropdownContent>
      </Dropdown>

      <div className="flex items-center gap-1">
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold leading-none text-white">
            3
          </span>
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg">
          <Moon className="h-4 w-4" />
        </button>
        <button className="rounded-lg px-2.5 py-1.5 text-sm text-muted hover:text-fg">Help</button>
        <button className="rounded-lg px-2.5 py-1.5 text-sm text-muted hover:text-fg">Docs</button>
        <Button variant="brand" size="sm" className="ml-2 h-7 rounded-md px-3">
          Upgrade
        </Button>
      </div>
    </header>
  )
}
