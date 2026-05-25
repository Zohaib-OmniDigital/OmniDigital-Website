import React, { useState, useEffect } from "react"
import { Outlet, Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Menu, X, Phone, Mail, MapPin, ChevronDown, Linkedin, Youtube, Facebook, Instagram } from "lucide-react"

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isPricingOpen, setIsPricingOpen] = useState(false)
  const location = useLocation()
  
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    {
      path: "/services",
      label: "Services",
      submenu: [
        { path: "/services", label: "App Development" },
        { path: "/smm-services", label: "SMM Services" },
        { path: "/smm-panel", label: "SMM Panel" }
      ]
    },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/team", label: "Team" },
    {
      path: "/pricing",
      label: "Pricing",
      submenu: [
        { path: "/pricing", label: "Pricing Plans" },
        { path: "/pricing/sales", label: "Special Offers" },
        { path: "/pricing/enterprise", label: "Enterprise Solutions" }
      ]
    },
    { path: "/contact", label: "Contact" }
  ]

  useEffect(() => {
    setIsMenuOpen(false)
    setIsPricingOpen(false)
    setIsServicesOpen(false)
  }, [location.pathname])

  const handleSubmenuToggle = (submenu) => {
    if (submenu === 'services') {
      setIsServicesOpen(!isServicesOpen)
      setIsPricingOpen(false)
    } else if (submenu === 'pricing') {
      setIsPricingOpen(!isPricingOpen)
      setIsServicesOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 border-b">
        <div className="container mx-auto px-4 h-24 md:h-32 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 z-50">
            <motion.img
              initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ 
                duration: 1.2,
                type: "spring",
                stiffness: 100
              }}
              src="https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/aed1afaf03650715f21c67f4d0f71749.png"
              alt="Omni Digital Solutions"
              className="h-20 md:h-32 w-auto logo-animation hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.path} className="relative group">
                {item.label === 'Services' ? (
                  <button
                    onClick={() => handleSubmenuToggle('services')}
                    className={`text-sm font-medium transition-colors hover:text-blue-500 flex items-center gap-1 ${
                      location.pathname.includes(item.path) ? "text-blue-500" : "text-gray-600"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
                  </button>
                ) : item.label === 'Pricing' ? (
                   <button
                    onClick={() => handleSubmenuToggle('pricing')}
                    className={`text-sm font-medium transition-colors hover:text-blue-500 flex items-center gap-1 ${
                      location.pathname.includes(item.path) ? "text-blue-500" : "text-gray-600"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${isPricingOpen ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                      location.pathname === item.path ? "text-blue-500" : "text-gray-600"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
                 {item.label === 'Services' && isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border"
                  >
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-500"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
                {item.label === 'Pricing' && isPricingOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border"
                  >
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-500"
                        onClick={() => setIsPricingOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
            <motion.a
              href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="glow-button text-white">
                Apply to Work With Me!
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-50 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-blue-500" />
            ) : (
              <Menu className="w-6 h-6 text-blue-500" />
            )}
          </button>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "100%" }}
                transition={{ type: "spring", damping: 25 }}
                className="fixed inset-0 bg-white z-40 pt-24"
              >
                <nav className="flex flex-col items-center gap-6 p-8">
                  {navItems.map((item) => (
                    <div key={item.path} className="w-full text-center">
                      {item.submenu ? (
                        <>
                          <button
                            onClick={() => handleSubmenuToggle(item.label.toLowerCase())}
                            className={`text-lg font-medium transition-colors hover:text-blue-500 flex items-center justify-center gap-1 w-full ${
                              location.pathname.includes(item.path) ? "text-blue-500" : "text-gray-600"
                            }`}
                          >
                            {item.label}
                            <ChevronDown className={`w-4 h-4 transition-transform ${(item.label === 'Services' && isServicesOpen) || (item.label === 'Pricing' && isPricingOpen) ? "rotate-180" : ""}`} />
                          </button>
                          {((item.label === 'Services' && isServicesOpen) || (item.label === 'Pricing' && isPricingOpen)) && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="mt-2 space-y-2"
                            >
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.path}
                                  to={subItem.path}
                                  className="block py-2 text-sm text-gray-600 hover:text-blue-500"
                                  onClick={() => {
                                    setIsServicesOpen(false);
                                    setIsPricingOpen(false);
                                    setIsMenuOpen(false);
                                  }}
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </>
                      ) : (
                        <Link
                          to={item.path}
                          className={`text-lg font-medium transition-colors hover:text-blue-500 ${
                            location.pathname === item.path ? "text-blue-500" : "text-gray-600"
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}
                  <motion.a
                    href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 w-full"
                  >
                    <Button className="glow-button text-white w-full">
                      Apply to Work With Me!
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </motion.a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main className="pt-24 md:pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t bg-gray-50 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                src="https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/aed1afaf03650715f21c67f4d0f71749.png"
                alt="Omni Digital Solutions"
                className="h-28 w-auto mb-6 hover:scale-105 transition-transform"
              />
              <p className="text-muted-foreground text-lg">
                Transform your ideas into powerful mobile applications.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-blue-500" />
                Contact
              </h3>
              <div className="space-y-3 text-muted-foreground text-lg">
                <p>9275 Cartersville Road</p>
                <p>Columbia, MD, 21046</p>
                <p>United States</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                <Phone className="w-6 h-6 text-blue-500" />
                Connect
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <p className="text-lg">USA: +1 (770) 877-2330</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <a href="mailto:kushmir@gmail.com" className="hover:text-blue-500 transition-colors text-lg">
                        kushmir@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <Phone className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <p className="text-lg">Pakistan: +923470747761</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <a href="mailto:Zohaib@omnidigitalapps.com" className="hover:text-blue-500 transition-colors text-lg">
                        Zohaib@omnidigitalapps.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <Linkedin className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <a href="https://www.linkedin.com/company/omni-digital-apps/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors text-lg">
                      Follow us on LinkedIn
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <Youtube className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <a href="https://www.youtube.com/@omnidigitalapps" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors text-lg">
                      Follow us on YouTube
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <Facebook className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <a href="https://www.facebook.com/share/19pQku7sX8/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors text-lg">
                      Follow us on Facebook
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-6">
                  <Instagram className="w-5 h-5 mt-1 text-blue-500" />
                  <div>
                    <a href="https://www.instagram.com/omnidigitalapps/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors text-lg">
                      Follow us on Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-muted-foreground">
            <p className="text-lg">© 2025 Omni Digital Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout