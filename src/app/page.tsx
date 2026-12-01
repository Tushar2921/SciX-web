import { Hero } from '@/components/home/hero'
import { Services } from '@/components/home/services'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}