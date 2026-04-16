import { Route, Routes } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import PromoPopup from './components/ui/PromoPopup'
import Contact from './pages/Contact'
import Features from './pages/Features'
import Home from './pages/Home'
import Industries from './pages/Industries'
import Partners from './pages/Partners'
import Pricing from './pages/Pricing'

function App() {
  return (
    <div className="min-h-screen bg-surface-page text-ink-dark">
      <PromoPopup />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
