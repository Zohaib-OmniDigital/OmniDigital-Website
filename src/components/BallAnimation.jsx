import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"

function BallAnimation() {
  const [balls, setBalls] = useState([])

  useEffect(() => {
    const createBalls = () => {
      return Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 30 + 10,
        delay: Math.random() * 2,
        duration: Math.random() * 10 + 15,
      }))
    }

    setBalls(createBalls())

    const handleResize = () => {
      setBalls(createBalls())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {balls.map((ball) => (
        <motion.div
          key={ball.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-blue-500/20 backdrop-blur-sm"
          style={{
            width: ball.size,
            height: ball.size,
          }}
          initial={{
            x: ball.x,
            y: ball.y,
            opacity: 0,
          }}
          animate={{
            x: [ball.x, ball.x + 100, ball.x - 100, ball.x],
            y: [ball.y, ball.y - 100, ball.y + 100, ball.y],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: ball.duration,
            delay: ball.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

export default BallAnimation