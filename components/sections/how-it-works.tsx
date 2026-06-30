'use client'

import { motion } from 'framer-motion'
import { UserPlus, CalendarClock, Gavel, Trophy, CheckCircle2 } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const steps = [
  { icon: UserPlus, title: 'Choose Your Chit', desc: 'Select a plan that fits your goals and financial rhythm.' },
  { icon: CalendarClock, title: 'Monthly Contribution', desc: 'Contribute a fixed amount each month with clear, predictable terms.' },
  { icon: Gavel, title: 'Transparent Chit Process', desc: 'A clear auction process ensures fairness and trust for all participants.' },
  { icon: Trophy, title: 'Fund Benefit', desc: 'The winning member receives the pooled prize while others share the savings.' },
  { icon: CheckCircle2, title: 'Completion', desc: 'At the end of the cycle, every participant has gained savings and access to capital.', },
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
