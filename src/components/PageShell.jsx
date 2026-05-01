import { motion } from 'framer-motion'

const pageVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -18,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
}

function PageShell({ children, className = '' }) {
  const MotionSection = motion.section

  return (
    <MotionSection
      className={className}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {children}
    </MotionSection>
  )
}

export default PageShell
