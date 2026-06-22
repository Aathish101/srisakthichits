'use client'

import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { TrendingUp, Wallet, PiggyBank } from 'lucide-react'
import { Slider } from '@/components/ui/slider'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const fmt = (n: number) =>
  '₹' + Math.round(n).toLocaleString('en-IN')

export function Calculator() {
  const [amount, setAmount] = useState(500000)
  const [duration, setDuration] = useState(24)
  const [members, setMembers] = useState(24)

  const { monthly, benefit, totalSavings, data } = useMemo(() => {
    const monthly = amount / duration
    // estimated dividend benefit ~ 5% of chit value spread over term
    const benefit = amount * 0.06
    const totalSavings = monthly * duration
    const data = Array.from({ length: duration }, (_, i) => {
      const m = i + 1
      return {
        month: `M${m}`,
        saved: Math.round(monthly * m),
        benefit: Math.round((benefit / duration) * m),
      }
    })
    return { monthly, benefit, totalSavings, data }
  }, [amount, duration, members])

  return (
    <section id="calculator" className="gold-mesh relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Smart Calculator"
          title={<>Plan your <span className="text-gradient-gold">contributions</span></>}
          subtitle="Adjust the sliders to instantly visualize your monthly commitment, savings, and estimated benefits."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* inputs */}
          <Reveal>
            <div className="glass-strong rounded-2xl p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-muted-foreground">Chit Amount</label>
                    <span className="font-heading text-lg font-semibold text-gradient-gold">
                      {fmt(amount)}
                    </span>
                  </div>
                  <Slider
                    value={[amount]}
                    min={100000}
                    max={2000000}
                    step={100000}
                    onValueChange={(v) => setAmount(v[0])}
                    className="mt-4"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-muted-foreground">Duration</label>
                    <span className="font-heading text-lg font-semibold text-gradient-gold">
                      {duration} months
                    </span>
                  </div>
                  <Slider
                    value={[duration]}
                    min={12}
                    max={48}
                    step={6}
                    onValueChange={(v) => setDuration(v[0])}
                    className="mt-4"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-muted-foreground">Members</label>
                    <span className="font-heading text-lg font-semibold text-gradient-gold">
                      {members}
                    </span>
                  </div>
                  <Slider
                    value={[members]}
                    min={10}
                    max={50}
                    step={1}
                    onValueChange={(v) => setMembers(v[0])}
                    className="mt-4"
                  />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { icon: Wallet, label: 'Monthly', value: fmt(monthly) },
                  { icon: PiggyBank, label: 'Total Saved', value: fmt(totalSavings) },
                  { icon: TrendingUp, label: 'Est. Benefit', value: fmt(benefit) },
                ].map((o) => (
                  <div key={o.label} className="glass rounded-xl p-4 text-center">
                    <o.icon className="mx-auto h-5 w-5 text-primary" />
                    <div className="mt-2 text-sm font-semibold">{o.value}</div>
                    <div className="text-[11px] text-muted-foreground">{o.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* chart */}
          <Reveal delay={0.1}>
            <div className="glass-strong flex h-full flex-col rounded-2xl p-8">
              <h3 className="font-heading text-lg font-semibold">
                Growth Projection
              </h3>
              <p className="text-sm text-muted-foreground">
                Cumulative savings &amp; estimated benefits over the term.
              </p>
              <div className="mt-6 flex-1">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data} margin={{ left: -10, right: 8 }}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d4af37" stopOpacity={0.7} />
                        <stop offset="100%" stopColor="#d4af37" stopOpacity={0.05} />
                      </linearGradient>
                      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f7cff" stopOpacity={0.6} />
                        <stop offset="100%" stopColor="#4f7cff" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      stroke="#a9b4d4"
                      fontSize={11}
                      tickLine={false}
                      interval={Math.floor(duration / 6)}
                    />
                    <YAxis
                      stroke="#a9b4d4"
                      fontSize={11}
                      tickLine={false}
                      tickFormatter={(v) => `${v / 1000}k`}
                      width={40}
                    />
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(8,21,60,0.95)',
                        border: '1px solid rgba(212,175,55,0.3)',
                        borderRadius: 12,
                        color: '#f3f1ea',
                      }}
                      formatter={(v: number) => fmt(v)}
                    />
                    <Area
                      type="monotone"
                      dataKey="saved"
                      name="Saved"
                      stroke="#d4af37"
                      strokeWidth={2}
                      fill="url(#g1)"
                    />
                    <Area
                      type="monotone"
                      dataKey="benefit"
                      name="Benefit"
                      stroke="#4f7cff"
                      strokeWidth={2}
                      fill="url(#g2)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
