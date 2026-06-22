'use client'

import Image from 'next/image'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FinanceScene = dynamic(() => import('@/components/3d/finance-scene'), {
  ssr: false,
})

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const [glow, setGlow] = useState({ x: 50, y: 40 })

  function onMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="radial-navy relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
    >
      {/* mouse-follow glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-[background] duration-300"
        style={{
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(212,175,55,0.16), transparent 70%)`,
        }}
      />

      {/* 3D scene */}
      <div className="absolute inset-0 z-0">
        <FinanceScene />
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.div
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.15, duration: 0.8 }}
  className="mb-6"
>
  <p
    className="text-center text-2xl italic text-gradient-gold md:text-4xl"
    style={{
      fontFamily: "'Brush Script MT', cursive",
    }}
  >
    Your Dreams In Our Hands 🌱
  </p>
</motion.div>

<motion.span
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.6 }}
  className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs tracking-[0.25em] text-primary uppercase"
>
  <Sparkles className="h-3.5 w-3.5" />
  Building Financial Security Together
</motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-heading text-4xl font-bold leading-[1.05] text-balance sm:text-6xl md:text-7xl"
        >
          Secure Your Future.
          <br />
          <span className="text-gradient-gold">Grow With Confidence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-6 max-w-xl text-pretty text-base text-muted-foreground md:text-lg"
        >
          Trusted chit fund solutions designed for modern financial growth —
          transparent, flexible, and built around your goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-gold-soft gold-glow group"
          >
            <Link href="#plans">
              Explore Plans
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary/40 bg-transparent text-foreground hover:bg-primary/10"
          >
            <Link href="/portal">Join Now</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="text-foreground hover:bg-primary/10 hover:text-primary"
          >
            <Link href="#contact">
              <Phone className="mr-1 h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-14 grid grid-cols-3 gap-6 border-t border-primary/15 pt-8"
        >
         
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  )
}
