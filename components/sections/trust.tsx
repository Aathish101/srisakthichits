'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Eye, Users, SlidersHorizontal } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const features = [
  {
    icon: ShieldCheck,
    title: 'Secure Savings',
    desc: 'Government-compliant chit operations with insured, fully audited fund management.',
  },
  {
    icon: Eye,
    title: 'Transparent Process',
    desc: 'Every auction, payment, and statement is visible to you in real time — no surprises.',
  },
  {
    icon: Users,
    title: 'Trusted Community',
    desc: 'Join thousands of members building wealth together across two decades of trust.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Flexible Plans',
    desc: 'Choose contribution amounts and durations that fit your personal financial journey.',
  },
]

export function Trust() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Srisakthi"
          title={<>A foundation built on <span className="text-gradient-gold">trust</span></>}
          subtitle="We combine the discipline of a financial institution with the warmth of a community you can rely on."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="glass group h-full rounded-2xl p-6"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30 transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
