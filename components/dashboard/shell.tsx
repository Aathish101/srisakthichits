'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type ReactNode, type ComponentType } from 'react'
import { motion } from 'framer-motion'
import { Bell, Search, Menu, X, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'

export type NavItem = { label: string; icon: ComponentType<{ className?: string }>; active?: boolean }

export function DashboardShell({
  title,
  subtitle,
  nav,
  user,
  children,
}: {
  title: string
  subtitle: string
  nav: NavItem[]
  user: { name: string; role: string; initials: string }
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen radial-navy">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 transform border-r border-primary/15 bg-sidebar/80 backdrop-blur-xl transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-primary/15 px-5">
          <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-primary/40">
            <Image src="/images/srisakthi-logo.jpeg" alt="Srisakthi" fill className="object-cover" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-sm font-bold">SRISAKTHI</span>
            <span className="text-[9px] tracking-[0.25em] text-primary">CHITS &amp; FINANCE</span>
          </span>
        </div>

        <nav className="space-y-1 p-3">
          {nav.map((n) => (
            <button
              key={n.label}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                n.active
                  ? 'bg-primary/15 text-primary ring-1 ring-primary/30'
                  : 'text-muted-foreground hover:bg-primary/10 hover:text-foreground',
              )}
            >
              <n.icon className="h-4.5 w-4.5" />
              {n.label}
            </button>
          ))}
        </nav>

        <div className="absolute inset-x-0 bottom-0 border-t border-primary/15 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-primary/10 hover:text-foreground"
          >
            <LogOut className="h-4.5 w-4.5" /> Exit to Website
          </Link>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-primary/15 bg-background/70 px-4 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle sidebar">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="hidden items-center gap-2 rounded-xl border border-primary/15 bg-input/30 px-3 py-2 md:flex">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search..."
                className="w-48 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative" aria-label="Notifications">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary" />
            </button>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary ring-1 ring-primary/40">
                {user.initials}
              </span>
              <div className="hidden text-right sm:block">
                <div className="text-sm font-medium leading-none">{user.name}</div>
                <div className="text-xs text-muted-foreground">{user.role}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-heading text-2xl font-bold md:text-3xl">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  delay = 0,
}: {
  label: string
  value: string
  delta?: string
  icon: ComponentType<{ className?: string }>
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass rounded-2xl p-5"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
          <Icon className="h-5 w-5" />
        </span>
        {delta && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {delta}
          </span>
        )}
      </div>
      <div className="mt-4 font-heading text-2xl font-bold">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}
