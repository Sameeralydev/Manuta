import Seo from '../components/Seo'
import CtaBanner from '../components/sections/CtaBanner'
import FaqSection from '../components/sections/FaqSection'
import FeatureGrid from '../components/sections/FeatureGrid'
import Hero from '../components/sections/Hero'
import HowItWorks from '../components/sections/HowItWorks'
import IndustriesGrid from '../components/sections/IndustriesGrid'
import PricingPreview from '../components/sections/PricingPreview'
import ProductPreview from '../components/sections/ProductPreview'
import Solutions from '../components/sections/Solutions'
import Testimonials from '../components/sections/Testimonials'
import TrustMetrics from '../components/sections/TrustMetrics'
import WhyManuta from '../components/sections/WhyManuta'

function Home() {
  return (
    <>
      <Seo title="Manuta | Business Software for Billing, Inventory, and Growth" />
      <Hero />
      <TrustMetrics />
      <Solutions />
      <WhyManuta />
      <FeatureGrid />
      <ProductPreview />
      <IndustriesGrid />
      <HowItWorks />
      <Testimonials />
      <PricingPreview />
      <FaqSection />
      <CtaBanner />
    </>
  )
}

export default Home
