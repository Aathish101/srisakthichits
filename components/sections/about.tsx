'use client'

import { Target, Eye, Gem } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To make disciplined saving and accessible credit available to every family and business through transparent, technology-driven chit funds.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'To become South India’s most trusted financial community, where members grow their wealth with confidence and clarity.',
  },
  {
    icon: Gem,
    title: 'Our Values',
    desc: 'Integrity, transparency, and unwavering commitment to the financial wellbeing of every single member we serve.',
  },
]

export function About() {
  return (
    <section id="about" className="gold-mesh relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Story"
          title={
            <>
              Two decades of{' '}
              <span className="text-gradient-gold">
                financial trust
              </span>
            </>
          }
          subtitle="Srisakthi Chits & Finance was built on a simple belief — that everyone deserves a transparent, secure path to financial freedom."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="glass-strong h-full rounded-2xl p-7">
                <p.icon className="h-8 w-8 text-primary" />

                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {p.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}