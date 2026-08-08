import { motion } from "framer-motion"
import { useMemo, useState } from "react"
import FloatingMessage from "./FloatingMessage"
import { gratitudeMessages } from "../data/messages"

function createNodes(count) {
  return Array.from({ length: count }, (_, index) => {
    const angle = Math.random() * Math.PI * 2
    const radius = 65 + Math.random() * 145

    return {
      id: index,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      size: Math.random() * 3 + 2,
    }
  })
}

export default function GratitudeNetwork() {
  const nodes = useMemo(() => createNodes(65), [])
  const [selectedMessage, setSelectedMessage] = useState(null)

  return (
    <div className="relative h-full w-full overflow-hidden">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7C75F]/20 blur-[70px]" />

      {/* Connection lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 390 440"
        preserveAspectRatio="none"
      >
        {nodes.slice(0, 35).map((node, index) => {
          const centerX = 195
          const centerY = 220

          const x = centerX + node.x
          const y = centerY + node.y

          return (
            <motion.line
              key={node.id}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke="#D4AF37"
              strokeWidth="0.7"
              opacity="0.22"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 1.5,
                delay: index * 0.025,
              }}
            />
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => {
        const centerX = 195
        const centerY = 220

        return (
          <motion.div
            key={node.id}
            className="pointer-events-none absolute rounded-full bg-[#D4AF37]"
            style={{
              width: node.size,
              height: node.size,
              left: `calc(50% + ${node.x}px)`,
              top: `calc(50% + ${node.y}px)`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.25, 0.8, 0.25],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 3 + (index % 4),
              repeat: Infinity,
              delay: index * 0.03,
            }}
          />
        )
      })}

      {/* Scale indicator */}
      <motion.div
        className="absolute left-1/2 top-[5%] z-10 -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
      >
        <div className="text-xs font-medium text-[#B49538]">
          +120,464
        </div>

        <div className="text-[9px] text-[#9B978D]">
          people beyond your circle
        </div>
      </motion.div>

      {/* You */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="absolute -inset-5 rounded-full bg-[#D4AF37]/20 blur-xl" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#D4AF37] shadow-[0_8px_35px_rgba(180,145,40,0.35)]">
          <div className="text-center">
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
              You
            </div>

            <div className="mt-1 text-xl">
              ✨
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating messages */}
      {gratitudeMessages.slice(0, 8).map((message, index) => (
        <FloatingMessage
          key={index}
          message={message}
          index={index}
          onClick={() => setSelectedMessage(message)}
        />
      ))}

      {/* Selected message */}
      {selectedMessage && (
        <motion.div
          className="absolute bottom-3 left-1/2 z-40 w-[250px] -translate-x-1/2 rounded-2xl border border-[#E7D7A2] bg-white px-4 py-3 text-center shadow-lg"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-sm font-medium text-[#3D3A33]">
            "{selectedMessage.text}"
          </div>

          <div className="mt-1 text-[10px] text-[#A08C55]">
            {selectedMessage.author} → {selectedMessage.target}
          </div>

          <button
            type="button"
            className="mt-2 text-[10px] font-medium text-[#B18D26]"
            onClick={() => setSelectedMessage(null)}
          >
            Close
          </button>
        </motion.div>
      )}

    </div>
  )
}