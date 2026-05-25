import React from "react"
import { motion } from "framer-motion"

const brands = [
  { name: "Derma E", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/1133bde21a369f5d8856953ad4d75337.webp", alt: "Derma E logo" },
  { name: "Circle", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/7fe48b62b156e76f232a295f5cdb47a5.webp", alt: "Circle logo" },
  { name: "Orangetheory", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/7585d433406cbc01b1d4bbbea0454b46.webp", alt: "Orangetheory Fitness logo" },
  { name: "Nature's Way", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/6ea16d505bf82ba11d8a0b5cc03c95d8.webp", alt: "Nature's Way logo" },
  { name: "Imperfect Foods", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/de3f92345d0529931c54a2d7e790c5df.webp", alt: "Imperfect Foods logo" },
  { name: "Rhone", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/78985842829afe698e4a49bbed54d17c.webp", alt: "Rhone logo" },
  { name: "AICPA SOC", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/7207f4b72bebc164e054930701c63b19.webp", alt: "AICPA SOC logo" },
  { name: "Shutterfly", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/6dabfa80d27b1a60dc345bf2e80f0561.webp", alt: "Shutterfly logo" },
  { name: "Black Logo", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/68d89b9d6477cbea8c606914d4cf10f4.webp", alt: "Black abstract logo" },
  { name: "Honeywell", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/c173d1b31294661546d4f5cee443788f.webp", alt: "Honeywell logo" },
  { name: "Meta Business Partner", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/c06cf99d930662cc24bf2c705892762f.webp", alt: "Meta Business Partner logo" },
  { name: "Samsonite", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/aa9a964a33eeb0489e0f1eb6366b0397.webp", alt: "Samsonite logo" },
  { name: "Herschel Supply Co", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/cf5bde32b56090b98b20e2c59b97b14e.webp", alt: "The Herschel Supply Co. Brand logo" },
  { name: "Black Logo Square", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/a99b9c73e2a8e132c12e0027eba690bb.webp", alt: "Black square logo" },
  { name: "Campbell's", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/072b362f0efdc96d1ed006d6d1155dd8.webp", alt: "Campbell's logo" },
  { name: "Omni Digital Solutions", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/8d2d5a6f353d259d70ce522dbb3f091a.webp", alt: "Omni Digital Solutions logo" },
  { name: "ASMS Medical", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/6732c0bfa976b458b72d9ab6fbda843e.png", alt: "ASMS Medical logo" },
  { name: "Passport Bros Dating Show", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/3782fdaa989e9f2dfa67dd45f47ddde5.jpg", alt: "Passport Bros Dating Show logo" },
  { name: "Client Showcase", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/fd1e7a4f7ee150d8155736c1683461c2.png", alt: "Client Showcase Banner" },
  { name: "Evergreen", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/e41ac0279d84a48b5359d8a10835f043.jpg", alt: "Evergreen logo" },
  { name: "Econommunity", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/1b8a6ed4e4c26db7a4ea4664c383de20.jpg", alt: "Econommunity logo" },
  { name: "Safari Eats Final", src: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/ef1674eb2126eef4a7518f96e2627a97.jpg", alt: "Safari Eats Food Delivery logo" }
]

const duplicatedBrands = [...brands, ...brands, ...brands] 

const BrandSlider = ({ className }) => {
  const totalBrands = brands.length
  const animationDuration = totalBrands * 2 

  const marqueeVariants = {
    animate: {
      x: [0, -100 * totalBrands], 
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: animationDuration,
          ease: "linear",
        },
      },
    },
  }

  return (
    <div className={`relative w-full overflow-hidden py-8 ${className} bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50`}>
      <motion.div
        className="flex whitespace-nowrap"
        variants={marqueeVariants}
        animate="animate"
      >
        {duplicatedBrands.map((brand, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-auto h-16 md:h-20 mx-6 md:mx-10 flex items-center justify-center"
            title={brand.name}
          >
            <img
              src={brand.src}
              alt={brand.alt}
              className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
              style={{ opacity: 0.7 }}
            />
          </div>
        ))}
      </motion.div>
      <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-blue-50 to-transparent pointer-events-none z-10"></div>
      <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-indigo-50 to-transparent pointer-events-none z-10"></div>
    </div>
  )
}

export default BrandSlider