"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const loginMessages = [
  "Transform Your Fitness Journey",
  "Unlock Your Potential", 
  "Build Your Best Self",
  "Join the Fitness Revolution",
  "Your Success Story Starts Here"
]

const signupMessages = [
  "Start Your Fitness Journey Today",
  "Begin Your Transformation",
  "Your Fitness Adventure Awaits", 
  "Join the Elite Fitness Community",
  "Create Your Success Story"
]

interface DynamicTitleProps {
  type: "login" | "signup"
}

export function DynamicTitle({ type }: DynamicTitleProps) {
  const [index, setIndex] = useState(0)
  const messages = type === "login" ? loginMessages : signupMessages

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(i => (i + 1) % messages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [messages.length])

  return (
    <AnimatePresence mode="wait">
      <motion.h1
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold leading-tight"
      >
        {messages[index]}
      </motion.h1>
    </AnimatePresence>
  )
}
