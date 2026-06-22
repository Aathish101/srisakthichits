import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/sections/hero'
import { Trust } from '@/components/sections/trust'
import { About } from '@/components/sections/about'
import { Plans } from '@/components/sections/plans'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Calculator } from '@/components/sections/calculator'
import { Testimonials } from '@/components/sections/testimonials'
import { Knowledge } from '@/components/sections/knowledge'
import { FAQ } from '@/components/sections/faq'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <Trust />
      <About />
      <Plans />
      <HowItWorks />
      <Calculator />
      <Testimonials />
      <Knowledge />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
