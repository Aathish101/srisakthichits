'use client'

import {
  LayoutDashboard,
  Wallet,
  CalendarClock,
  Gavel,
  FileText,
  Receipt,
  Download,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { DashboardShell, StatCard } from '@/components/dashboard/shell'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const nav = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'My Chit', icon: Wallet },
  { label: 'Payments', icon: Receipt },
  { label: 'Due Dates', icon: CalendarClock },
  { label: 'Auctions', icon: Gavel },
  { label: 'Statements', icon: FileText },
]

const payChart = [
  { m: 'Jan', v: 21000 },
  { m: 'Feb', v: 21000 },
  { m: 'Mar', v: 21000 },
  { m: 'Apr', v: 21000 },
  { m: 'May', v: 21000 },
  { m: 'Jun', v: 21000 },
]

const history = [
  { date: '01 Jun 2026', amount: '₹21,000', status: 'Paid' },
  { date: '01 May 2026', amount: '₹21,000', status: 'Paid' },
  { date: '01 Apr 2026', amount: '₹21,000', status: 'Paid' },
  { date: '01 Mar 2026', amount: '₹21,000', status: 'Paid' },
]

export default function PortalPage() {
  return (
    <DashboardShell
      title="Welcome back, Karthik"
      subtitle="Here is an overview of your chit fund activity."
      nav={nav}
      user={{ name: 'Karthik S.', role: 'Member', initials: 'KS' }}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Chit Value" value="₹5,00,000" icon={Wallet} delta="₹5L Plan" delay={0} />
        <StatCard label="Total Paid" value="₹1,26,000" icon={Receipt} delta="6/24 paid" delay={0.05} />
        <StatCard label="Next Due" value="01 Jul 2026" icon={CalendarClock} delta="₹21,000" delay={0.1} />
        <StatCard label="Auction Status" value="Open" icon={Gavel} delta="Bid now" delay={0.15} />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* chart */}
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading text-lg font-semibold">Contribution History</h3>
              <p className="text-sm text-muted-foreground">Monthly payments over time</p>
            </div>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-gold-soft">
              <Download className="mr-1.5 h-4 w-4" /> Statement
            </Button>
          </div>
          <div className="mt-6">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={payChart} margin={{ left: -20, right: 8 }}>
                <defs>
                  <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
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
                  formatter={(v: number) => '₹' + v.toLocaleString('en-IN')}
                />
                <Area type="monotone" dataKey="v" stroke="#d4af37" strokeWidth={2} fill="url(#pv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* auction updates */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold">Auction Updates</h3>
          <div className="mt-5 space-y-4">
            {[
              { title: 'June Auction Open', time: 'Closes in 3 days', live: true },
              { title: 'May Auction Won', time: 'Member #14 · ₹4.6L', live: false },
              { title: 'April Auction Won', time: 'Member #08 · ₹4.7L', live: false },
            ].map((a) => (
              <div key={a.title} className="flex items-start gap-3 rounded-xl bg-input/20 p-3">
                <span
                  className={`mt-1 inline-flex h-7 w-7 items-center justify-center rounded-lg ${
                    a.live ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {a.live ? <Clock className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                </span>
                <div>
                  <div className="text-sm font-medium">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <Button className="mt-5 w-full border border-primary/40 bg-transparent text-foreground hover:bg-primary/10">
            <Gavel className="mr-1.5 h-4 w-4" /> Place a Bid
          </Button>
        </div>
      </div>

      {/* payment history table */}
      <div className="mt-6 glass rounded-2xl p-6">
        <h3 className="font-heading text-lg font-semibold">Payment History</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-primary/15 text-left text-muted-foreground">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.date} className="border-b border-primary/10 last:border-0">
                  <td className="py-3.5">{h.date}</td>
                  <td className="py-3.5 font-medium">{h.amount}</td>
                  <td className="py-3.5">
                    <Badge className="bg-primary/15 text-primary hover:bg-primary/15">
                      {h.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 text-right">
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                      <Download className="h-4 w-4" />
                    </Button>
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
