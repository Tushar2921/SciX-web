import { Hero } from '@/components/home/hero'
import { CapabilityTicker } from '@/components/home/ticker'
import { Capabilities } from '@/components/home/capabilities'
import { Services } from '@/components/home/services'
import { Workflow } from '@/components/home/workflow'
import { Talents } from '@/components/home/talents'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityTicker />
      <Capabilities />
      <Services />
      <Workflow />
      <Talents />
      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}
