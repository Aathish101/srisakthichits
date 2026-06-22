'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from '@/components/site/reveal'

const reviews = [
  {
    name: 'Priya Raman',
    role: 'Small Business Owner',
    rating: 5,
    text: 'Srisakthi helped me raise capital for my boutique without the stress of a bank loan. The process was transparent and the team felt like family.',
    initials: 'PR',
  },
  {
    name: 'Karthik Subramanian',
    role: 'Software Engineer',
    rating: 5,
    text: 'I love the digital portal — I can track every payment and auction in real time. Genuinely the most modern chit experience in the city.',
    initials: 'KS',
  },
  {
    name: 'Lakshmi Devi',
    role: 'Homemaker',
    rating: 5,
    text: 'After 18 years of saving with them, I trust Srisakthi completely. They turned my small monthly savings into my daughter’s wedding fund.',
    initials: 'LD',
  },
  {
    name: 'Arjun Mehta',
    role: 'Restaurant Owner',
    rating: 5,
    text: 'The flexibility of the auction process let me access funds exactly when I needed them to expand. Professional and trustworthy throughout.',
    initials: 'AM',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 5500)
    return () => clearInterval(t)
  }, [])

  const r = reviews[index]

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Loved by our <span className="text-gradient-gold">community</span></>}
        />

        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="glass-strong relative rounded-3xl p-8 md:p-12"
            >
              <Quote className="h-10 w-10 text-primary/40" />
              <div className="mt-2 flex gap-1">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-5 text-pretty text-lg leading-relaxed md:text-xl">
                “{r.text}”
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 font-heading font-bold text-primary ring-1 ring-primary/40">
                  {r.initials}
                </span>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-primary hover:bg-primary/15"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-primary' : 'w-2 bg-primary/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % reviews.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-primary hover:bg-primary/15"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
