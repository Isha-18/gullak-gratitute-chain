import { motion } from "framer-motion"
import { ArrowRight, Check } from "lucide-react"

export default function ContinueChain({
  selectedPeople,
  onTogglePerson,
  onContinue,
}) {
  const people = [1, 2, 3]
  const selectedCount = selectedPeople.length
  const isComplete = selectedCount === 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      className="rounded-[28px] border border-[#EADCB5] bg-white/75 p-5 shadow-[0_10px_40px_rgba(80,65,25,0.08)] backdrop-blur-md"
    >

      <div className="text-center">
        <div className="text-base font-semibold text-[#3D3A33]">
          Keep the gratitude moving.
        </div>

        <div className="mt-1 text-xs leading-relaxed text-[#77736A]">
          You received a thank-you.
          <br />
          Now pass that feeling forward.
        </div>
      </div>

      {/* Selection counter */}
      <div className="mt-4 text-center">
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
            isComplete
              ? "bg-[#E8F5E9] text-[#527A55]"
              : "bg-[#FFF7D9] text-[#A1883B]"
          }`}
        >
          {isComplete
            ? "3 people selected ✓"
            : `${selectedCount} of 3 selected`}
        </span>
      </div>

      {/* Three connected people */}
      <div className="relative mx-auto mt-5 h-[70px] max-w-[270px]">

        {/* Connection line */}
        <div className="absolute left-[38px] right-[38px] top-1/2 h-[1px] -translate-y-1/2 bg-[#D4AF37]/40" />

        <div className="relative flex items-center justify-between">

          {people.map((person) => {
            const selected = selectedPeople.includes(person)

            return (
              <motion.button
                key={person}
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onTogglePerson(person)}
                className={`relative z-10 flex h-[62px] w-[62px] items-center justify-center rounded-full border-2 transition-all duration-200 ${
                  selected
                    ? "border-[#D4AF37] bg-[#D4AF37] shadow-[0_8px_25px_rgba(190,150,35,0.3)]"
                    : "border-[#E4CA73] bg-[#FFF9E8] shadow-sm"
                }`}
              >
                {selected ? (
                  <Check
                    size={23}
                    strokeWidth={3}
                    className="text-white"
                  />
                ) : (
                  <span className="text-2xl font-light text-[#B18D26]">
                    +
                  </span>
                )}

                {selected && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow"
                  >
                    <span className="text-[10px] text-[#D4AF37]">
                      ✓
                    </span>
                  </motion.div>
                )}
              </motion.button>
            )
          })}

        </div>
      </div>

      {/* Helper text */}
      <div className="mt-3 text-center text-[10px] text-[#9A958A]">
        {isComplete
          ? "Your chain is ready to continue."
          : "Choose 3 people to continue the chain."}
      </div>

      {/* Continue */}
      <motion.button
        type="button"
        whileTap={isComplete ? { scale: 0.97 } : {}}
        whileHover={isComplete ? { scale: 1.01 } : {}}
        disabled={!isComplete}
        onClick={onContinue}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-all ${
          isComplete
            ? "bg-[#D4AF37] text-white shadow-[0_7px_20px_rgba(190,150,35,0.25)]"
            : "cursor-not-allowed bg-[#E8E3D5] text-[#AAA59A]"
        }`}
      >
        {isComplete ? "Continue the Chain" : "Select 3 people"}

        <ArrowRight size={16} />
      </motion.button>

    </motion.div>
  )
}