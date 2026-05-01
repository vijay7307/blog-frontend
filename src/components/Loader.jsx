import { motion } from 'framer-motion'

function Loader({ label = 'Loading stories...', fullScreen = false }) {
  const MotionSpan = motion.span

  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? 'min-h-[60vh]' : 'py-16'
      }`}
    >
      <div className="glass-panel flex flex-col items-center gap-5 px-8 py-8 text-center">
        <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center">
          {[0, 1, 2].map((item) => (
            <MotionSpan
              key={item}
              className="absolute h-full w-full rounded-full border border-[#c25a3c]/20"
              animate={{
                scale: [0.75, 1.18, 0.75],
                opacity: [0.18, 0.45, 0.18],
              }}
              transition={{
                duration: 2.4,
                ease: 'easeInOut',
                repeat: Infinity,
                delay: item * 0.28,
              }}
            />
          ))}
          <MotionSpan
            className="h-4 w-4 rounded-full bg-[#c25a3c]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.75, 1, 0.75],
            }}
            transition={{
              duration: 1.5,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
          />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-[#17120e]">{label}</p>
          <p className="text-sm text-[#6b6058]">
            Pulling fresh content into the editorial canvas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Loader
