import type { Metadata } from 'next'
import Header from './components/Header'
import CTA from './components/CTA'
import Features from './components/Features'
import Footer from './components/Footer'

export const metadata: Metadata = { title: 'WasteDot' }

const LandingCustom = () => (
  <div id="landing-custom" className="bg-body-secondary">
    <Header />
    <CTA />
    <Features />
    <Footer />
  </div>
)
export default LandingCustom
