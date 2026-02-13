import { motion } from "framer-motion"
import { Heart, MoveRight } from "lucide-react"
import { useState, useEffect } from "react"

const compliments = [
  "You look adorable",
  "You have the sweetest vibe",
  "You make things feel lighter",
  "You are naturally charming",
  "You make everything feel more special to me",
]

function Card({ text, index, onHeartClick, showTooltip }) {
  const [isRevealed, setIsRevealed] = useState(false)

  const handleClick = () => {
    setIsRevealed(!isRevealed)
    onHeartClick() // Hide tooltip when any heart is clicked
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, }}
      transition={{ delay: .5 + index * 0.1 }}
      className="relative px-4 py-3 rounded-2xl bg-white/5 border border-pink-500/15 text-foreground text-sm md:text-base shadow-[0_0_20px_rgba(0,0,0,0.25)] backdrop-blur-md overflow-hidden flex items-center gap-3"
    >
      {/* Tooltip bubble - positioned near the heart */}
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: -10 }}
          transition={{ delay: 1.5, duration: 0.4 }}
          className="absolute left-12 top-1/2 transform -translate-y-1/2 z-20"
        >
          <div className="bg-pink-500/90 text-white px-3 py-2 rounded-lg text-xs font-medium shadow-lg backdrop-blur-sm whitespace-nowrap">
            Click on heart to reveal
            {/* Arrow pointing left to the heart */}
            <div className="absolute left-0 top-1/2 transform -translate-x-full -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-pink-500/90"></div>
          </div>
        </motion.div>
      )}

      {/* Heart icon */}
      <motion.button
        onClick={handleClick}
        className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-500/20 border border-pink-400/30 flex items-center justify-center hover:bg-pink-500/30 transition-colors relative z-10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Heart 
          className={`w-4 h-4 transition-colors ${
            isRevealed ? 'text-pink-400 fill-pink-400' : 'text-pink-300'
          }`} 
        />
      </motion.button>

      {/* text */}
      <motion.p
        transition={{ duration: 0.35 }}
        className="h-5 md:h-6 text-nowrap overflow-x-scroll flex-1"
      >
        {isRevealed ? text : '• • • • • • • • • • • • • • • •'}
      </motion.p>
    </motion.div>
  )
}


export default function ComplimentsScreen({ onNext }) {
  const [showTooltip, setShowTooltip] = useState(true)

  // Hide tooltip after 3 seconds or when any heart is clicked
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleHeartClick = () => {
    setShowTooltip(false)
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full text-center"
    >
      <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-8">
        {/* Center heart */}
        <motion.div
          className="w-28 h-28 rounded-full bg-linear-to-br from-pink-500/15 to-rose-500/15 border border-pink-400/30 flex items-center justify-center backdrop-blur-md"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Heart className="w-14 h-14 text-pink-400 fill-pink-400" />
        </motion.div>

        {/* Heading & Subtext */}
        <div>
          <motion.h2
            className="text-4xl md:text-5xl font-dancing-script text-zinc-50 font-semibold leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            Just for you
          </motion.h2>

        </div>

        {/* Compliments */}
        <motion.div
          className="grid grid-cols-1 gap-4 w-full px-4"
        >
          {compliments.map((line, index) => (
            <Card
              key={index}
              text={line}
              index={index}
              onHeartClick={handleHeartClick}
              showTooltip={showTooltip && index === 0} // Only show on first card
            />
          ))}
        </motion.div>

        {/* Next button */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <motion.button
            className="bg-linear-to-r from-pink-500 via-rose-500 to-pink-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-pink-500/25 transition-all flex items-center gap-2 will-change-transform"
            onClick={onNext}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>See more</span>
            <MoveRight size={20} className="fill-current" />
          </motion.button>
        </motion.div>

      </div>
    </motion.div>
  )
}