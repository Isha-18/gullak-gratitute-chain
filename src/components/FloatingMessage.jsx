import { motion } from "framer-motion"

export default function FloatingMessage({
  message,
  index,
  onClick,
}) {
  const positions = [
    { left: "2%", top: "12%" },
    { right: "2%", top: "20%" },
    { left: "0%", top: "40%" },
    { right: "-2%", top: "48%" },
    { left: "5%", top: "68%" },
    { right: "3%", top: "73%" },
    { left: "23%", top: "3%" },
    { right: "18%", top: "8%" },
  ]

  const position = positions[index % positions.length]

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.04 }}
      className="absolute z-20 max-w-[155px] cursor-pointer rounded-2xl border border-[#E7D7A2] bg-white/80 px-3 py-2 text-left shadow-sm backdrop-blur-md"
      style={position}
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.9,
      }}
      animate={{
        opacity: [0.45, 0.9, 0.45],
        y: [15, -8, -25],
        scale: [0.96, 1, 0.96],
      }}
      transition={{
        duration: 5 + (index % 3),
        repeat: Infinity,
        delay: index * 0.7,
        ease: "easeInOut",
      }}
    >
      <div className="text-[11px] font-medium leading-snug text-[#3D3A33]">
        "{message.text}"
      </div>

      <div className="mt-1 text-[9px] text-[#A08C55]">
        {message.author} → {message.target}
      </div>
    </motion.button>
  )
}