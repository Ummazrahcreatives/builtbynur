
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

import Home from './pages/Home'
import InterimStays from './pages/InterimStays'
import InterimStaysWebsite from './pages/InterimStaysWebsite'
import AIClientAcquisition from './pages/AIClientAcquisition'
import Lumiere from './pages/Lumiere'
import AICustomerJourney from './pages/AICustomerJourney'
import BusinessWorkflows from './pages/BusinessWorkflows'
import Intro from './pages/Intro'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Intro />} />
<Route path="/portfolio" element={<Home />} />

        <Route
          path="/projects/workforce-platform"
          element={<InterimStays />}
        />

        <Route
          path="/projects/workforce-website"
          element={<InterimStaysWebsite />}
        />

        <Route
          path="/projects/ai-client-acquisition"
          element={<AIClientAcquisition />}
        />

        <Route
          path="/projects/ai-customer-journey"
          element={<AICustomerJourney />}
        />

        <Route
          path="/projects/lumiere"
          element={<Lumiere />}
        />

        <Route
          path="/projects/business-workflows"
          element={<BusinessWorkflows />}
        />
      </Routes>

      <Footer />
      <BackToTop />
    </BrowserRouter>
  )
}

export default App
