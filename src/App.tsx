import { Cta } from './components/Cta.tsx'
import { Faq } from './components/Faq.tsx'
import { Features } from './components/Features.tsx'
import { Footer } from './components/Footer.tsx'
import { Hero } from './components/Hero.tsx'
import { Pricing } from './components/Pricing.tsx'
import { Steps } from './components/Steps.tsx'
import { Ticker } from './components/Ticker.tsx'

export default function App() {
  return (
    <div className="min-h-svh bg-white text-ink">
      <Hero />
      <Ticker />
      <Features />
      <Steps />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </div>
  )
}
