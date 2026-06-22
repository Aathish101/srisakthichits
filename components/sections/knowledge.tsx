'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const posts = [
  {
    img: '/images/blog-saving.png',
    tag: 'Saving Habits',
    title: 'Small Habits That Build Big Savings',
    desc: 'How consistent monthly contributions compound into lasting financial security.',
  },
  {
    img: '/images/blog-planning.png',
    tag: 'Financial Planning',
    title: 'A Beginner’s Guide to Financial Planning',
    desc: 'Set goals, manage cash flow, and choose the right chit plan for your life stage.',
  },
  {
    img: '/images/blog-business.png',
    tag: 'Business Growth',
    title: 'Funding Your Business Through Chits',
    desc: 'Why entrepreneurs use chit funds as a flexible alternative to traditional loans.',
  },
  {
    img: '/images/blog-student.png',
    tag: 'Student Savings',
    title: 'Smart Money Moves for Students',
    desc: 'Start early — building a savings discipline before your first paycheck.',
  },
]

export function Knowledge() {
  return (
    <section id="knowledge" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Knowledge Center"
          title={<>Insights to grow <span className="text-gradient-gold">smarter</span></>}
          subtitle="Curated financial wisdom to help you make confident money decisions."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                className="glass group h-full overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.img || '/placeholder.svg'}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                    {p.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-base font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
