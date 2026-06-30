'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SectionHeading } from '@/components/site/reveal'

export function Contact() {
  const [sent, setSent] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((current) => ({
      ...current,
      [e.target.id]: e.target.value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const text = `*New Enquiry - Srisakthi Chits & Finance*\n\n` +
      `Full Name: ${formData.name}\n\n` +
      `Phone: ${formData.phone}\n\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`

    window.open(`https://wa.me/918940341156?text=${encodeURIComponent(text)}`, '_blank')
    setSent(true)
    setFormData({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let’s build your{' '}
              <span className="text-gradient-gold">financial future</span>
            </>
          }
          subtitle="Reach out to our team — we’re here to guide you to the right plan."
        />

        <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 mt-16">
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-input/40"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91"
                  className="bg-input/40"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@email.com"
                className="bg-input/40"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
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
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Inquiry Sent
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Enquiry
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
