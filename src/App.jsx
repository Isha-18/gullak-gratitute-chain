import { useState } from "react"
import { motion } from "framer-motion"
import GratitudeNetwork from "./components/GratitudeNetwork"
import Counter from "./components/Counter"
import ContinueChain from "./components/ContinueChain"

function App() {
  const [selectedPeople, setSelectedPeople] = useState([])
  const [showNextScreen, setShowNextScreen] = useState(false)

  const togglePerson = (person) => {
    setSelectedPeople((current) => {
      if (current.includes(person)) {
        return current.filter((item) => item !== person)
      }

      if (current.length >= 3) {
        return current
      }

      return [...current, person]
    })
  }

  const handleContinue = () => {
    if (selectedPeople.length === 3) {
      setShowNextScreen(true)
    }
  }

  if (showNextScreen) {
    return (
      <div className="min-h-screen bg-[#FBF8EF] text-[#292824]">
        <main className="relative mx-auto min-h-screen w-full max-w-[430px] px-5 pb-10 pt-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[80vh] flex-col justify-center text-center"
          >
            <div className="mb-5 text-4xl">
              ✨
            </div>

            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1883B]">
              Golden Thank You Week
            </div>

            <h1 className="mt-4 text-[32px] font-semibold leading-tight tracking-[-0.03em]">
              Who will you
              <br />
              thank next?
            </h1>

            <p className="mx-auto mt-4 max-w-[290px] text-sm leading-relaxed text-[#77736A]">
              Your gratitude can travel further.
              You've chosen 3 people to continue the chain.
            </p>

            <div className="relative mx-auto mt-10 h-[130px] w-[260px]">

              <div className="absolute left-1/2 top-1/2 h-px w-[150px] -translate-x-1/2 bg-[#D4AF37]/50" />

              <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#D4AF37] shadow-lg">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white">
                  You
                </span>
              </div>

              {selectedPeople.map((person, index) => {
                const positions = [
                  "left-0 top-1/2 -translate-y-1/2",
                  "right-0 top-1/2 -translate-y-1/2",
                  "left-1/2 bottom-0 -translate-x-1/2",
                ]

                return (
                  <motion.div
                    key={person}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`absolute ${positions[index]} flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#FFF9E8]`}
                  >
                    <span className="text-xl">✓</span>
                  </motion.div>
                )
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-[#EADCB5] bg-white/70 px-5 py-4">
              <div className="text-sm font-semibold text-[#3D3A33]">
                3 people selected ✓
              </div>

              <div className="mt-1 text-xs text-[#77736A]">
                You're ready to keep the gratitude moving.
              </div>
            </div>

            <button
              className="mt-5 w-full rounded-2xl bg-[#D4AF37] py-4 text-sm font-semibold text-white shadow-lg"
              onClick={() => {
                alert("Your thank-yous are ready to send!")
              }}
            >
              Send your thank-yous →
            </button>
          </motion.div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#FBF8EF] text-[#292824]">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[300px] w-[300px] rounded-full bg-[#F3D77A]/15 blur-[90px]" />

        <div className="absolute -bottom-32 -right-32 h-[350px] w-[350px] rounded-full bg-[#D4AF37]/10 blur-[100px]" />
      </div>

      <main className="relative mx-auto min-h-screen w-full max-w-[430px] px-5 pb-8 pt-8">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center">

            <div className="mb-3 inline-flex items-center rounded-full border border-[#E6D59E] bg-white/60 px-3 py-1.5">
              <span className="mr-1.5 text-sm">
                ✨
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A1883B]">
                Golden Thank You Week
              </span>
            </div>

            <h1 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#292824]">
              You are part of
              <br />
              something beautiful.
            </h1>

            <p className="mx-auto mt-3 max-w-[300px] text-sm leading-relaxed text-[#77736A]">
              Your thank-you is one small moment
              in a chain connecting people everywhere.
            </p>

          </div>
        </motion.header>

        {/* Counter */}
        <div className="mt-6">
          <Counter />
        </div>

        {/* Network */}
        <div className="relative mt-2 h-[440px]">
          <GratitudeNetwork />
        </div>

        {/* Continue */}
        <div className="mt-2">
          <ContinueChain
            selectedPeople={selectedPeople}
            onTogglePerson={togglePerson}
            onContinue={handleContinue}
          />
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-5 text-center"
        >
          <p className="text-[10px] text-[#9A958A]">
            You are one link in a chain that's still growing.
          </p>
        </motion.div>

      </main>
    </div>
  )
}

export default App