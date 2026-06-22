'use client'

import {
  LayoutDashboard,
  Users,
  Receipt,
  Gavel,
  FileBarChart,
  Bell,
  PenSquare,
  IndianRupee,
  UserCheck,
  AlertCircle,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { DashboardShell, StatCard } from '@/components/dashboard/shell'
import { Badge } from '@/components/ui/badge'

const nav = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Members', icon: Users },
  { label: 'Payments', icon: Receipt },
  { label: 'Auctions', icon: Gavel },
  { label: 'Reports', icon: FileBarChart },
  { label: 'Notifications', icon: Bell },
  { label: 'Blog', icon: PenSquare },
]

const collections = [
  { m: 'Jan', v: 42 },
  { m: 'Feb', v: 51 },
  { m: 'Mar', v: 48 },
  { m: 'Apr', v: 63 },
  { m: 'May', v: 58 },
  { m: 'Jun', v: 72 },
]

const members = [
  { name: 'Priya Raman', plan: '₹5L', status: 'Active', due: 'Paid' },
  { name: 'Arjun Mehta', plan: '₹10L', status: 'Active', due: 'Pending' },
  { name: 'Lakshmi Devi', plan: '₹2L', status: 'Active', due: 'Paid' },
  { name: 'Vikram Nair', plan: '₹20L', status: 'Review', due: 'Pending' },
]

export default function AdminPage() {
  return (
    <DashboardShell
      title="Admin Control Center"
      subtitle="Manage members, payments, auctions and content."
      nav={nav}
      user={{ name: 'Admin', role: 'Branch Manager', initials: 'AD' }}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Members" value="12,480" icon={Users} delta="+128" delay={0} />
        <StatCard label="Monthly Collections" value="₹7.2 Cr" icon={IndianRupee} delta="+12%" delay={0.05} />
        <StatCard label="Active Members" value="9,640" icon={UserCheck} delta="+3.4%" delay={0.1} />
        <StatCard label="Pending Payments" value="312" icon={AlertCircle} delta="-18" delay={0.15} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-heading text-lg font-semibold">Monthly Collections (₹ Lakh)</h3>
          <div className="mt-6">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={collections} margin={{ left: -20, right: 8 }}>
                <defs>
                  <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e7c869" />
                    <stop offset="100%" stopColor="#b8902a" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#a9b4d4" fontSize={12} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(212,175,55,0.08)' }}
                  contentStyle={{
                    background: 'rgba(8,21,60,0.95)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: 12,
                    color: '#f3f1ea',
                  }}
                />
                <Bar dataKey="v" fill="url(#bar)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold">Upcoming Auctions</h3>
          <div className="mt-5 space-y-4">
            {[
              { g: 'Group ₹5L · #12', t: 'Today, 4:00 PM' },
              { g: 'Group ₹10L · #07', t: 'Tomorrow, 11:00 AM' },
              { g: 'Group ₹2L · #21', t: '24 Jun, 3:00 PM' },
            ].map((a) => (
              <div key={a.g} className="flex items-center gap-3 rounded-xl bg-input/20 p-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Gavel className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-medium">{a.g}</div>
                  <div className="text-xs text-muted-foreground">{a.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 glass rounded-2xl p-6">
        <h3 className="font-heading text-lg font-semibold">Recent Members</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-primary/15 text-left text-muted-foreground">
                <th className="pb-3 font-medium">Member</th>
                <th className="pb-3 font-medium">Plan</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Payment</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.name} className="border-b border-primary/10 last:border-0">
                  <td className="py-3.5 font-medium">{m.name}</td>
                  <td className="py-3.5">{m.plan}</td>
                  <td className="py-3.5">
                    <Badge
                      className={
                        m.status === 'Active'
                          ? 'bg-primary/15 text-primary hover:bg-primary/15'
                          : 'bg-muted text-muted-foreground hover:bg-muted'
                      }
                    >
                      {m.status}
                    </Badge>
                  </td>
                  <td className="py-3.5">
                    <span className={m.due === 'Paid' ? 'text-primary' : 'text-muted-foreground'}>
                      {m.due}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  )
}
