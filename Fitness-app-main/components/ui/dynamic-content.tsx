"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface DynamicContentProps {
  type: "hero" | "features" | "stats"
  className?: string
}

const heroMessages = [
  {
    title: "Transform Your Fitness Journey",
    subtitle: "Join thousands of users who have achieved their fitness goals with our AI-powered workout plans and personalized coaching.",
    badge: "Premium Fitness Platform"
  },
  {
    title: "Unlock Your Potential",
    subtitle: "Discover personalized workout routines, track your progress, and connect with a community of fitness enthusiasts.",
    badge: "AI-Powered Coaching"
  },
  {
    title: "Build Your Best Self",
    subtitle: "From beginner to advanced, our platform adapts to your fitness level and helps you reach your goals faster.",
    badge: "Adaptive Training"
  },
  {
    title: "Join the Fitness Revolution",
    subtitle: "Experience the future of fitness with cutting-edge technology and proven methodologies.",
    badge: "Next-Gen Fitness"
  },
  {
    title: "Your Success Story Starts Here",
    subtitle: "Every champion started somewhere. Begin your transformation today with expert guidance and support.",
    badge: "Champion's Path"
  }
]

const signupMessages = [
  {
    title: "Start Your Fitness Journey Today",
    subtitle: "Join thousands of fitness enthusiasts who have transformed their lives with our comprehensive platform.",
    badge: "Join the Community"
  },
  {
    title: "Begin Your Transformation",
    subtitle: "Create your account and unlock access to personalized workouts, progress tracking, and expert guidance.",
    badge: "Start Free Today"
  },
  {
    title: "Your Fitness Adventure Awaits",
    subtitle: "Sign up now and discover a world of possibilities with our advanced fitness platform and community.",
    badge: "Adventure Awaits"
  },
  {
    title: "Join the Elite Fitness Community",
    subtitle: "Connect with like-minded individuals and access premium features designed for serious fitness enthusiasts.",
    badge: "Elite Community"
  },
  {
    title: "Create Your Success Story",
    subtitle: "Every achievement begins with a single step. Take yours today and start building the body you deserve.",
    badge: "Success Story"
  }
]

const featureUpdates = [
  {
    title: "Personalized Goals",
    description: "AI-driven workout plans tailored to your fitness level",
    icon: "🎯"
  },
  {
    title: "Progress Tracking",
    description: "Monitor your fitness journey with detailed analytics",
    icon: "📊"
  },
  {
    title: "Community Support",
    description: "Connect with like-minded fitness enthusiasts",
    icon: "👥"
  },
  {
    title: "Expert Guidance",
    description: "Get personalized coaching from certified trainers",
    icon: "🏆"
  },
  {
    title: "Smart Analytics",
    description: "Advanced insights to optimize your performance",
    icon: "🧠"
  },
  {
    title: "Flexible Scheduling",
    description: "Workouts that fit your lifestyle and schedule",
    icon: "⏰"
  }
]

const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "95%", label: "Success Rate" },
  { value: "24/7", label: "Support" },
  { value: "500+", label: "Workout Plans" }
]

export function DynamicContent({ type, className = "" }: DynamicContentProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        if (type === "hero") {
          setCurrentIndex((prev) => (prev + 1) % heroMessages.length)
        } else if (type === "features") {
          setCurrentIndex((prev) => (prev + 1) % featureUpdates.length)
        } else if (type === "stats") {
          setCurrentIndex((prev) => (prev + 1) % stats.length)
        }
        setIsVisible(true)
      }, 300)
    }, 5000) // Change every 5 seconds

    return () => clearInterval(interval)
  }, [type])

  if (type === "hero") {
    const currentMessage = heroMessages[currentIndex]
    return (
      <div className={`space-y-4 ${className}`}>
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <span className="text-yellow-300">✨</span>
                <span className="bg-white/20 text-white border border-white/30 px-3 py-1 rounded-full text-sm">
                  {currentMessage.badge}
                </span>
              </div>
              <h1 className="text-4xl font-bold leading-tight">
                {currentMessage.title}
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                {currentMessage.subtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  if (type === "signup") {
    const currentMessage = signupMessages[currentIndex]
    return (
      <div className={`space-y-4 ${className}`}>
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <span className="text-yellow-300">✨</span>
                <span className="bg-white/20 text-white border border-white/30 px-3 py-1 rounded-full text-sm">
                  {currentMessage.badge}
                </span>
              </div>
              <h1 className="text-4xl font-bold leading-tight">
                {currentMessage.title}
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                {currentMessage.subtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  if (type === "features") {
    const currentFeature = featureUpdates[currentIndex]
    return (
      <div className={`space-y-6 ${className}`}>
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-4"
            >
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl">
                  {currentFeature.icon}
                </div>
                <div>
                  <h3 className="font-semibold">{currentFeature.title}</h3>
                  <p className="text-sm text-blue-200">{currentFeature.description}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  if (type === "stats") {
    const currentStat = stats[currentIndex]
    return (
      <div className={`text-center ${className}`}>
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-3xl font-bold text-white">{currentStat.value}</div>
              <div className="text-sm text-blue-200">{currentStat.label}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return null
} 