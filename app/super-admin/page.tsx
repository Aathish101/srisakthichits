'use client'

import {
  LayoutDashboard,
  IndianRupee,
  Users,
  AlertCircle,
  Gavel,
  Activity,
  TrendingUp,
  Building2,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { DashboardShell, StatCard } from '@/components/dashboard/shell'

const nav = [
  { label: 'Analytics', icon: LayoutDashboard, active: true },
  { label: 'Branches', icon: Building2 },
  { label: 'Revenue', icon: TrendingUp },
  { label: 'Members', icon: Users },
  { label: 'Auctions', icon: Gavel },
  { label: 'System', icon: Activity },
]

const revenue = [
  { m: 'Jan', v: 18 },
  { m: 'Feb', v: 22 },
  { m: 'Mar', v: 21 },
  { m: 'Apr', v: 28 },
  { m: 'May', v: 26 },
  { m: 'Jun', v: 34 },
  { m: 'Jul', v: 31 },
  { m: 'Aug', v: 39 },
]

const collections = [
  { m: 'Q1', v: 61 },
  { m: 'Q2', v: 88 },
  { m: 'Q3', v: 104 },
  { m: 'Q4', v: 121 },
]

const split = [
  { name: '₹2L', value: 32 },
  { name: '₹5L', value: 41 },
  { name: '₹10L', value: 18 },
  { name: '₹20L', value: 9 },
]

const COLORS = ['#d4af37', '#e7c869', '#4f7cff', '#8aa0e0']

export default function SuperAdminPage() {
  return (
    <DashboardShell
      title="Business Analytics"
      subtitle="Organisation-wide performance and system intelligence."
      nav={nav}
      user={{ name: 'S. Director', role: 'Super Admin', initials: 'SD' }}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Collections" value="₹374 Cr" icon={IndianRupee} delta="+19% YoY" delay={0} />
        <StatCard label="Active Members" value="9,640" icon={Users} delta="+3.4%" delay={0.05} />
        <StatCard label="Pending Payments" value="₹2.1 Cr" icon={AlertCircle} delta="-8%" delay={0.1} />
        <StatCard label="Auctions / Month" value="486" icon={Gavel} delta="+24" delay={0.15} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-heading text-lg font-semibold">Revenue Trend (₹ Cr)</h3>
          <p className="text-sm text-muted-foreground">Last 8 months</p>
          <div className="mt-6">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenue} margin={{ left: -20, right: 8 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="#a9b4d4" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(8,21,60,0.95)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: 12,
                    color: '#f3f1ea',
                  }}
                />
                <Area type="monotone" dataKey="v" stroke="#d4af37" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold">Plan Distribution</h3>
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={split}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {split.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgba(8,21,60,0.95)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: 12,
                    color: '#f3f1ea',
                  }}
                  //formatter={(v: number) => `${v}%`}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {split.map((s, i) => (
                <div key={s.name} className="flex items-center gap-2 text-sm">
                  <span className="h-3 w-3 rounded-full" style={{ background: COLORS[i] }} />
                  {s.name} · {s.value}%
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-heading text-lg font-semibold">Quarterly Collections (₹ Cr)</h3>
          <div className="mt-6">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={collections} margin={{ left: -20, right: 8 }}>
                <XAxis dataKey="m" stroke="#a9b4d4" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(8,21,60,0.95)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    borderRadius: 12,
                    color: '#f3f1ea',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="#d4af37"
                  strokeWidth={3}
                  dot={{ fill: '#d4af37', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold">System Activity</h3>
          <div className="mt-5 space-y-4">
            {[
              { t: 'New branch onboarded — Coimbatore', s: '2m ago' },
              { t: 'Auction settled — Group #142', s: '18m ago' },
              { t: '1,204 payments reconciled', s: '1h ago' },
              { t: 'Monthly report generated', s: '3h ago' },
            ].map((a) => (
              <div key={a.t} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <div className="text-sm">{a.t}</div>
                  <div className="text-xs text-muted-foreground">{a.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
