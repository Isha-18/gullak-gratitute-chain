import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function Counter({ target = 120465 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1800
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Smooth easing
      const eased = 1 - Math.pow(1 - progress, 3)

      setCount(Math.floor(eased * target))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [target])

  const formatted = count.toLocaleString("en-IN")

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="text-center"
    >
      <div className="text-4xl font-semibold tracking-tight text-[#2D2D2D]">
        {formatted}
      </div>

      <div className="mt-1 text-sm text-[#777]">
        people connected by gratitude
      </div>
    </motion.div>
  )
}