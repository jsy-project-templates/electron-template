import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { AppWindow, Cable, LayoutDashboard, Package, Settings } from 'lucide-react'

import { Button } from '#components/ui/button'

type DesktopShellProps = {
  children: ReactNode
}

const navItems: Array<{ href: string; label: string; icon: LucideIcon; active?: boolean }> = [
  { href: '#overview', label: 'Overview', icon: LayoutDashboard, active: true },
  { href: '#ipc', label: 'IPC', icon: Cable },
  { href: '#build', label: 'Build', icon: Package }
]

export function DesktopShell({ children }: DesktopShellProps) {
  return (
    <main className="min-h-screen bg-background text-foreground md:grid md:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="border-b border-sidebar-border bg-sidebar px-5 py-5 text-sidebar-foreground md:min-h-screen md:border-b-0 md:border-r">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground shadow-sm">
            <AppWindow className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-sm font-semibold">Electron Next</strong>
            <span className="block text-xs text-sidebar-foreground/70">Template</span>
          </div>
        </div>
        <nav className="grid gap-1" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={[
                'flex h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors',
                item.active
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground/75 hover:bg-sidebar-accent/80 hover:text-sidebar-accent-foreground'
              ].join(' ')}
            >
              <item.icon className="size-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 px-5 py-6 sm:px-8">
        <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-normal">Desktop App Template</h1>
            <p className="mt-1 text-sm text-muted-foreground">Electron shell, Next.js renderer, typed preload bridge.</p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="#ipc">
              <Settings className="size-4" aria-hidden="true" />
              IPC Example
            </a>
          </Button>
        </header>
        <section id="overview" className="max-w-3xl">
          {children}
        </section>
      </section>
    </main>
  )
}
