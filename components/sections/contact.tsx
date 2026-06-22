'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const contacts = [
  { icon: Phone, label: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: 'https://wa.me/919876543210' },
  { icon: Mail, label: 'Email', value: 'care@srisakthichits.in', href: 'mailto:care@srisakthichits.in' },
  { icon: MapPin, label: 'Office', value: '24 Gold Tower, Anna Salai, Chennai', href: '#' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title={<>Let’s build your <span className="text-gradient-gold">financial future</span></>}
          subtitle="Reach out to our team — we’re here to guide you to the right plan."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {contacts.map((c) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  whileHover={{ y: -6 }}
                  className="glass flex flex-col gap-3 rounded-2xl p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs tracking-wide text-muted-foreground uppercase">
                      {c.label}
                    </div>
                    <div className="mt-1 text-sm font-medium">{c.value}</div>
                  </div>
                </motion.a>
              ))}
              <div className="glass relative col-span-full h-48 overflow-hidden rounded-2xl">
                <iframe
                  title="Srisakthi office location"
                  src="https://www.google.com/maps?q=Anna+Salai+Chennai&output=embed"
                  className="h-full w-full grayscale-[40%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="glass-strong rounded-2xl p-8"
            >
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" required placeholder="Your name" className="bg-input/40" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" required placeholder="+91" className="bg-input/40" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="you@email.com" className="bg-input/40" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="msg">Message</Label>
                  <textarea
                    id="msg"
                    rows={4}
                    placeholder="Tell us which plan you're interested in..."
                    className="w-full rounded-md border border-input bg-input/40 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-gold-soft"
                >
                  {sent ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" /> Inquiry Sent
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" /> Send Inquiry
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
