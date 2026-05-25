import React from "react"
import { motion } from "framer-motion"

export function AnimatedText({ text, type = "reveal", className = "" }) {
  const letters = Array.from(text)

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  }

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex" }}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          className={type === "wave" ? "text-wave" : type === "glitch" ? "text-glitch" : ""}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  )
}

export function AnimatedTitle({ children, className = "" }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.h1>
  )
}

export function GlowingButton({ children, className = "" }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`glow-button ${className}`}
    >
      {children}
    </motion.button>
  )
}

export function InteractiveCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateX: 10, rotateY: 10 }}
      whileTap={{ scale: 0.95 }}
      className={`interactive-card ${className}`}
    >
      {children}
    </motion.div>
  )
}