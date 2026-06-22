'use client'

import { motion } from 'framer-motion'
import { UserPlus, CalendarClock, Gavel, Trophy, CheckCircle2 } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const steps = [
  { icon: UserPlus, title: 'Join Group', desc: 'Choose a chit value and become part of a verified member group.' },
  { icon: CalendarClock, title: 'Monthly Contribution', desc: 'Contribute a fixed amount every month through the secure portal.' },
  { icon: Gavel, title: 'Auction Process', desc: 'Members bid transparently each month for the prize fund.' },
  { icon: Trophy, title: 'Prize Money', desc: 'The winning member receives the lump sum when they need it most.' },
  { icon: CheckCircle2, title: 'Completion', desc: 'Every member benefits by the end of the chit cycle. Wealth, shared.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Your financial journey, <span className="text-gradient-gold">step by step</span></>}
          subtitle="A simple, transparent process that turns disciplined saving into accessible capital."
        />

        <div className="relative mt-16">
          <div className="absolute left-0 top-7 hidden h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12}>
                <div className="relative flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl glass-strong text-primary ring-1 ring-primary/30 gold-glow"
                  >
                    <s.icon className="h-6 w-6" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                  </motion.div>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
