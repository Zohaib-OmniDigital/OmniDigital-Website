import React, { useEffect } from "react"
import { motion } from "framer-motion"

function Particles({ count = 50 }) {
  useEffect(() => {
    const particles = document.querySelectorAll('.particle')
    particles.forEach(particle => {
      const x = Math.random() * window.innerWidth
      const y = Math.random() * window.innerHeight
      particle.style.left = `${x}px`
      particle.style.top = `${y}px`
      particle.style.animationDelay = `${Math.random() * 20}s`
    })
  }, [])

  return (
    <div className="particles">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        />
      ))}
    </div>
  )
}

export default Particles