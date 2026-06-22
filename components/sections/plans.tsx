'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Check, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const plans = [
  {
    amount: '₹1Lakh',
    monthly: '₹5000',
    duration: '21 months',
    popular: false,
    perks: ['Low entry contribution', 'Ideal for first-time savers', 'Flexible auctions'],
  },
  {
    amount: '₹2 Lakh',
    monthly: '₹10,000',
    duration: '21 months',
    popular: true,
    perks: ['Most chosen plan', 'Balanced returns', 'Priority support'],
  },
  {
    amount: '₹3 Lakh',
    monthly: '₹15,000',
    duration: '21 months',
    popular: false,
    perks: ['Higher prize money', 'Great for businesses', 'Dedicated manager'],
  },
  {
    amount: '₹4 Lakh',
    monthly: '₹20,000',
    duration: '21 months',
    popular: false,
    perks: ['Premium tier', 'Maximum capital access', 'Concierge service'],
  },
]

function TiltCard({ plan, index }: { plan: (typeof plans)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  function onMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  function onLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <Reveal delay={index * 0.07}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className={`relative h-full rounded-2xl p-7 ${
          plan.popular ? 'glass-strong gold-glow gold-border' : 'glass'
        }`}
      >
        {plan.popular && (
          <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Crown className="h-3.5 w-3.5" /> Most Popular
          </span>
        )}
        <p className="text-sm tracking-wide text-muted-foreground">Chit Value</p>
        <div className="mt-1 font-heading text-4xl font-bold text-gradient-gold">
          {plan.amount}
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-2xl font-semibold">{plan.monthly}</span>
          <span className="text-sm text-muted-foreground">/ month</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {plan.duration} · {plan.members}
        </p>

        <ul className="mt-6 space-y-3">
          {plan.perks.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-primary" />
              {p}
            </li>
          ))}
        </ul>

        <Button
          asChild
          className={`mt-7 w-full ${
            plan.popular
              ? 'bg-primary text-primary-foreground hover:bg-gold-soft'
              : 'border border-primary/40 bg-transparent text-foreground hover:bg-primary/10'
          }`}
        >
          <Link href="/portal">Join Now</Link>
        </Button>
      </motion.div>
    </Reveal>
  )
}

export function Plans() {
  return (
    <section id="plans" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Chit Fund Plans"
          title={<>Plans crafted for <span className="text-gradient-gold">every goal</span></>}
          subtitle="Pick the chit value that matches your ambitions. Every plan is transparent, insured, and managed end-to-end."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <TiltCard key={p.amount} plan={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
