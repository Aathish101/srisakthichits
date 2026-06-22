'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal, SectionHeading } from '@/components/site/reveal'

const faqs = [
  {
    q: 'What exactly is a chit fund?',
    a: 'A chit fund is a community savings scheme where a fixed group of members contribute a set amount monthly. Each month one member receives the pooled prize amount through a transparent auction, ensuring everyone benefits over the cycle.',
  },
  {
    q: 'Is my money safe with Srisakthi?',
    a: 'Absolutely. We operate as a registered, government-compliant chit company with fully audited accounts, insured funds, and complete digital transparency on every transaction.',
  },
  {
    q: 'How is the auction conducted?',
    a: 'Each month, members can bid for the prize fund. The member willing to accept the lowest payout wins, and the discount is shared as a dividend among all members — keeping the process fair and transparent.',
  },
  {
    q: 'Can I track my payments online?',
    a: 'Yes. Our premium member portal lets you view due dates, payment history, auction updates, and download receipts and statements anytime, from any device.',
  },
  {
    q: 'What happens if I miss a payment?',
    a: 'We send timely reminders well before due dates. In case of a delay, a small grace period applies. Our team works with you personally to keep your chit on track.',
  },
]

export function FAQ() {
  return (
    <section className="gold-mesh relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions, <span className="text-gradient-gold">answered</span></>}
        />
        <Reveal className="mt-14">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass rounded-2xl border-none px-5"
              >
                <AccordionTrigger className="text-left font-heading text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
