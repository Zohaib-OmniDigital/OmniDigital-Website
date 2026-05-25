import React, { Suspense, lazy } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import Layout from "@/components/Layout"
import BallAnimation from "@/components/BallAnimation"

const PageLoading = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500"></div>
  </div>
)

const Home = lazy(() => import("@/pages/Home"))
const About = lazy(() => import("@/pages/About"))
const Services = lazy(() => import("@/pages/Services"))
const SmmServices = lazy(() => import("@/pages/SmmServices"))
const SmmPanel = lazy(() => import("@/pages/SmmPanel"))
const Contact = lazy(() => import("@/pages/Contact"))
const Portfolio = lazy(() => import("@/pages/Portfolio"))
const Team = lazy(() => import("@/pages/Team"))
const Pricing = lazy(() => import("@/pages/Pricing"))
const SpecialOffers = lazy(() => import("@/pages/SpecialOffers"))
const EnterpriseSolutions = lazy(() => import("@/pages/EnterpriseSolutions"))
const SuccessStories = lazy(() => import("@/pages/SuccessStories"))

function App() {
  const location = useLocation()
  return (
    <>
      <BallAnimation />
      <Suspense fallback={<PageLoading />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="smm-services" element={<SmmServices />} />
            <Route path="smm-panel" element={<SmmPanel />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="team" element={<Team />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="pricing/sales" element={<SpecialOffers />} />
            <Route path="pricing/enterprise" element={<EnterpriseSolutions />} />
            <Route path="contact" element={<Contact />} />
            <Route path="success-stories" element={<SuccessStories />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App